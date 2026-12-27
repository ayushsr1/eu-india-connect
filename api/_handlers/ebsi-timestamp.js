// GET /api/ebsi/timestamp?hash=<sha-256 hex>  Whether a document's fingerprint was recorded on EBSI's
// Timestamp ledger, and when: proof the document existed, unchanged, on that date. The browser
// computes the fingerprint, so the document itself never leaves the user's machine.
// EBSI keys a timestamp by the multihash of the recorded hash: "u" + base64url(0x12 0x20 ‖ sha256(hash)).

import crypto from 'node:crypto';
import { getMem, setMem } from '../_lib/cache.js';

const TIMESTAMPS = 'https://api-pilot.ebsi.eu/timestamp/v4/timestamps';
const TIMEOUT_MS = 8000;
const SHA256_HEX = /^[0-9a-f]{64}$/;

export function timestampId(hex) {
  const digest = crypto.createHash('sha256').update(Buffer.from(hex, 'hex')).digest();
  return `u${Buffer.concat([Buffer.from([0x12, 0x20]), digest]).toString('base64url')}`;
}

// The optional note recorded with a timestamp, when it is readable text.
function noteOf(data) {
  if (typeof data !== 'string' || !/^0x([0-9a-f]{2})+$/i.test(data)) return null;
  const text = Buffer.from(data.slice(2), 'hex').toString('utf8');
  const unreadable = [...text].some((ch) => ch === '\ufffd' || (ch < ' ' && !'\n\r\t'.includes(ch)));
  if (!text || unreadable) return null;
  return text.length > 280 ? `${text.slice(0, 280)}…` : text;
}

const defaultFetch = (url) => fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS), headers: { Accept: 'application/json' } });

export async function findTimestamp(input, { fetchJson = defaultFetch } = {}) {
  const hash = String(input ?? '').trim().toLowerCase().replace(/^0x/, '');
  if (!SHA256_HEX.test(hash)) return null;
  const id = timestampId(hash);
  const response = await fetchJson(`${TIMESTAMPS}/${id}`);
  if (response.status === 404) return { hash, id, found: false };
  if (!response.ok) throw new Error(`EBSI answered ${response.status}`);
  const record = await response.json();
  return {
    hash,
    id,
    found: true,
    timestamp: record.timestamp ?? null,
    blockNumber: record.blockNumber ?? null,
    transactionHash: record.transactionHash ?? null,
    recordedBy: record.timestampedBy ?? null,
    note: noteOf(record.data),
    source: `${TIMESTAMPS}/${id}`,
  };
}

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Use GET.' });
  const input = String(req.query?.hash ?? '');
  const key = `ebsi-timestamp:${input.trim().toLowerCase()}`;
  const cached = getMem(key);
  if (cached) return res.json(cached);
  try {
    const result = await findTimestamp(input);
    if (!result) return res.status(400).json({ error: 'Enter a SHA-256 fingerprint: 64 characters, 0–9 and a–f.' });
    // A record, once on the ledger, does not change; "not found" may change as soon as someone stamps it.
    if (result.found) setMem(key, result);
    res.setHeader('Cache-Control', result.found ? 'public, max-age=86400' : 'no-store');
    return res.json(result);
  } catch (error) {
    console.error('EBSI timestamp lookup failed:', error.message);
    return res.status(502).json({ error: 'EBSI could not be reached. Try again in a minute.' });
  }
}
