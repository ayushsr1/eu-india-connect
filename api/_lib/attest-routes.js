// Routes for issuing, reading, verifying and revoking attestations.
//   Public:  GET /.well-known/did.json, GET /api/attest/:id
//   Site:    POST /api/attest/verify
//   Members: POST /api/attest/company, POST /api/attest/member-credential,
//            GET /api/attest/mine, POST /api/attest/:id/revoke
//   Admins:  POST /api/attest/adviser

import cors from 'cors';
import { verifyCredentialJwt } from '@europeum-ebsi/verifiable-credential/vcdm11.js';
import { verifyPresentationJwt } from '@europeum-ebsi/verifiable-presentation/vcdm11.js';
import { ebsiConfig } from './ebsi-config.js';
import {
  ISSUER_DID, KEY_ID, AttestConfigError, didDocument, newAttestationId, sha256Hex,
  signAttestation, verifyAttestation, idFromJti,
} from './attest.js';
import {
  saveAttestation, getAttestation, listAttestationsBy, countRecentBy, revokeAttestation,
} from './attest-store.js';
import { parseCompanyQuery, lookupCompany } from '../_handlers/company-check.js';
import { isActive } from './membership.js';
import { syncApprovedIdentity } from './identity-verification.js';

const DAILY_LIMIT = 50;
const ID_RE = /^[A-Za-z0-9_-]{6,32}$/;

export function isAdmin(user) {
  const admins = (process.env.ATTEST_ADMIN_EMAILS || '')
    .split(',').map((e) => e.trim().toLowerCase()).filter(Boolean);
  return Boolean(user?.email) && admins.includes(String(user.email).toLowerCase());
}

// Drops null/undefined/empty values so the signed record only states what is known.
function compact(value) {
  if (Array.isArray(value)) return value.map(compact).filter((v) => v != null);
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      const c = compact(v);
      if (c != null && c !== '' && !(Array.isArray(c) && c.length === 0)) out[k] = c;
    }
    return out;
  }
  return value ?? null;
}

function statusOf(record, signature) {
  if (signature === 'invalid') return 'invalid';
  if (record?.revokedAt) return 'revoked';
  if (signature === 'expired') return 'expired';
  return 'valid';
}

function publicView(record, verification) {
  const vc = verification.payload?.vc ?? null;
  return {
    id: record?.id ?? idFromJti(verification.payload?.jti),
    status: statusOf(record, verification.signature),
    signature: verification.signature,
    error: verification.error,
    revocationChecked: Boolean(record),
    revokedAt: record?.revokedAt ?? null,
    revocationReason: record?.revocationReason ?? null,
    issuer: ISSUER_DID,
    keyId: KEY_ID,
    credential: vc,
    jwt: record?.jwt ?? null,
  };
}

function summarise(record) {
  const s = record.subject ?? {};
  if (record.type === 'company_register') {
    const named = s.registers?.find((r) => r.name || r.legalName);
    return named?.name || named?.legalName || s.query?.vatNumber || s.query?.lei || 'Company record';
  }
  if (record.type === 'adviser_verified') return s.name || 'Adviser';
  if (record.type === 'member_credential') {
    const types = s.credential?.types?.filter((t) => t !== 'VerifiableCredential' && t !== 'VerifiableAttestation');
    return types?.join(', ') || 'EBSI credential';
  }
  return record.type;
}

function fail(res, err, fallback) {
  if (err instanceof AttestConfigError) {
    console.error('Attestation config:', err.message);
    return res.status(503).json({ error: 'Signing is not configured on this server.' });
  }
  console.error(fallback, err);
  return res.status(500).json({ error: fallback });
}

async function issue(res, { type, subject, expiresAt = null, userId }, afterSave) {
  const id = newAttestationId();
  const { jwt, issuedAt, url } = await signAttestation({ id, type, subject, expiresAt });
  await saveAttestation({ id, type, subject, jwt, issuedBy: userId, issuedAt, expiresAt });
  const extra = afterSave ? await afterSave({ id }) : {};
  return res.status(201).json({ id, url, path: `/verify/${id}`, jwt, ...extra });
}

async function withinLimit(req, res) {
  if (isAdmin(req.user)) return true;
  if ((await countRecentBy(req.user.userId)) < DAILY_LIMIT) return true;
  res.status(429).json({ error: `Limit of ${DAILY_LIMIT} attestations per day reached.` });
  return false;
}

// Must be registered before the site-wide CORS policy: outside verifiers need these.
export function registerPublicAttestationRoutes(app) {
  const open = cors({ origin: '*', methods: ['GET'] });

  app.get('/.well-known/did.json', open, async (req, res) => {
    try {
      res.setHeader('Cache-Control', 'public, max-age=300');
      return res.json(await didDocument());
    } catch (err) {
      return fail(res, err, 'DID document unavailable');
    }
  });

  app.get('/api/attest/:id', open, async (req, res, next) => {
    if (req.params.id === 'mine') return next();
    if (!ID_RE.test(req.params.id)) return res.status(404).json({ error: 'No attestation with this reference.' });
    try {
      const record = await getAttestation(req.params.id);
      if (!record) return res.status(404).json({ error: 'No attestation with this reference.' });
      res.setHeader('Cache-Control', 'no-store');
      return res.json(publicView(record, await verifyAttestation(record.jwt)));
    } catch (err) {
      return fail(res, err, 'Could not read the attestation.');
    }
  });
}

export function registerAttestationRoutes(app, { authenticateToken }) {
  const adminOnly = (req, res, next) => (isAdmin(req.user)
    ? next()
    : res.status(403).json({ error: 'Only EU–India Connect staff can issue adviser verifications.' }));

  app.post('/api/attest/verify', async (req, res) => {
    const token = String(req.body?.jwt ?? '').trim();
    if (!token) return res.status(400).json({ error: 'Paste a signed attestation.' });
    try {
      const verification = await verifyAttestation(token);
      const id = idFromJti(verification.payload?.jti);
      const record = id ? await getAttestation(id).catch(() => null) : null;
      return res.json(publicView(record, verification));
    } catch (err) {
      return fail(res, err, 'Could not verify the attestation.');
    }
  });

  app.get('/api/attest/mine', authenticateToken, async (req, res) => {
    try {
      const records = await listAttestationsBy(req.user.userId);
      return res.json({
        isAdmin: isAdmin(req.user),
        attestations: records.map((r) => ({
          id: r.id, type: r.type, path: `/verify/${r.id}`, summary: summarise(r),
          issuedAt: r.issuedAt, expiresAt: r.expiresAt, revokedAt: r.revokedAt,
        })),
      });
    } catch (err) {
      return fail(res, err, 'Could not list attestations.');
    }
  });

  app.post('/api/attest/company', authenticateToken, async (req, res) => {
    if (!isActive(req.user.memberUntil) && !isAdmin(req.user)) {
      return res.status(402).json({ error: 'Signed company records are part of membership.' });
    }
    const parsed = parseCompanyQuery(req.body ?? {});
    if (parsed.error) return res.status(400).json({ error: parsed.error });
    // Indian register answers are shown live but not stored, so signed records cover EU registers only.
    if (!parsed.vat && !parsed.lei) return res.status(400).json({ error: 'Signed records cover EU registers: enter a VAT number or an LEI.' });
    try {
      if (!(await withinLimit(req, res))) return undefined;

      // Look the company up again here; never sign results sent by the browser.
      const { vies, gleif } = await lookupCompany({ country: parsed.country, vat: parsed.vat, lei: parsed.lei });
      if ([vies, gleif].some((r) => r?.status === 'unavailable')) {
        return res.status(503).json({ error: 'A register did not answer, so nothing was signed. Try again shortly.' });
      }

      const subject = compact({
        type: 'CompanyRegisterRecord',
        statement: 'Answers returned by public company registers at the time shown. A registration shows that a company exists; it does not vouch for its conduct or finances.',
        query: { country: parsed.country, vatNumber: parsed.vat, lei: parsed.lei },
        registers: [
          vies && {
            register: 'EU VIES (VAT Information Exchange System)',
            source: 'https://ec.europa.eu/taxation_customs/vies/',
            result: vies.status,
            name: vies.name,
            address: vies.address,
            registerResponseDate: vies.checkedAt,
          },
          gleif && {
            register: 'GLEIF (Global Legal Entity Identifier Foundation)',
            source: `https://search.gleif.org/#/record/${parsed.lei}`,
            result: gleif.status,
            legalName: gleif.legalName,
            jurisdiction: gleif.jurisdiction,
            registrationStatus: gleif.registrationStatus,
            lastUpdate: gleif.lastUpdate,
          },
        ],
        checkedAt: new Date().toISOString(),
      });
      return await issue(res, { type: 'company_register', subject, userId: req.user.userId });
    } catch (err) {
      return fail(res, err, 'Could not create the company record.');
    }
  });

  app.post('/api/attest/member-credential', authenticateToken, async (req, res) => {
    const vpJwt = typeof req.body?.vpJwt === 'string' ? req.body.vpJwt.trim() : '';
    let vcJwt = typeof req.body?.vcJwt === 'string' ? req.body.vcJwt.trim() : '';
    if (!vpJwt && !vcJwt) return res.status(400).json({ error: 'Provide a credential (vcJwt) or a presentation (vpJwt).' });

    try {
      if (!(await withinLimit(req, res))) return undefined;

      let holder = null;
      if (vpJwt) {
        holder = typeof req.body?.holderDid === 'string' && req.body.holderDid.trim()
          ? req.body.holderDid.trim()
          : (() => {
            try {
              const p = JSON.parse(Buffer.from(vpJwt.split('.')[1], 'base64url').toString('utf8'));
              return p.iss || p.sub || null;
            } catch {
              return null;
            }
          })();
        if (!holder) return res.status(400).json({ error: 'The presentation does not name its holder.' });
        try {
          const presentation = await verifyPresentationJwt(vpJwt, holder, ebsiConfig, { proofPurpose: 'authentication' });
          vcJwt = presentation?.verifiablePresentation?.verifiableCredential?.[0];
        } catch (err) {
          return res.status(422).json({ error: `The presentation did not verify: ${err.message}` });
        }
        if (typeof vcJwt !== 'string') return res.status(422).json({ error: 'The presentation contains no credential.' });
      }

      let credential;
      try {
        credential = await verifyCredentialJwt(vcJwt, ebsiConfig);
      } catch (err) {
        return res.status(422).json({ error: `The credential did not verify against EBSI: ${err.message}` });
      }

      const subjectDid = credential?.credentialSubject?.id ?? null;
      const bound = Boolean(holder && subjectDid && holder === subjectDid);
      const validUntil = credential?.expirationDate || credential?.validUntil || null;
      const expiresAt = validUntil && !Number.isNaN(Date.parse(validUntil)) ? new Date(validUntil) : null;
      const schema = credential?.credentialSchema;

      // Personal data inside the credential is deliberately not copied into the public record.
      const subject = compact({
        id: bound ? holder : undefined,
        type: 'VerifiedEbsiCredential',
        statement: 'The credential described below was checked against the EBSI pilot network at the time shown. Personal data in the credential is not reproduced here.',
        credential: {
          issuer: typeof credential?.issuer === 'string' ? credential.issuer : credential?.issuer?.id,
          types: Array.isArray(credential?.type) ? credential.type : [credential?.type],
          schema: Array.isArray(schema) ? schema.map((s) => s.id) : schema?.id,
          subjectDid,
          validFrom: credential?.validFrom || credential?.issuanceDate,
          validUntil,
          sha256: sha256Hex(vcJwt),
        },
        holderBinding: bound
          ? 'The holder signed a presentation with the key of the credential subject.'
          : 'Not established: the credential was submitted without a matching signed presentation.',
        network: 'EBSI pilot',
        verifiedAt: new Date().toISOString(),
      });
      return await issue(
        res,
        { type: 'member_credential', subject, expiresAt, userId: req.user.userId },
        async () => {
          try {
            const identitySync = await syncApprovedIdentity({
              userId: req.user.userId,
              credential,
              holderDid: bound ? holder : null,
              subjectDid,
            });
            return { identitySync };
          } catch (err) {
            console.error('Automatic identity verification failed:', err.message);
            return { identitySync: { status: 'failed' } };
          }
        }
      );
    } catch (err) {
      return fail(res, err, 'Could not create the credential attestation.');
    }
  });

  app.post('/api/attest/adviser', authenticateToken, adminOnly, async (req, res) => {
    const { name, profileUrl, checks, validMonths } = req.body ?? {};
    const str = (v, max) => typeof v === 'string' && v.trim().length > 0 && v.trim().length <= max;

    if (!str(name, 120)) return res.status(400).json({ error: 'Adviser name is required (up to 120 characters).' });
    if (profileUrl && !(str(profileUrl, 300) && /^https:\/\//.test(profileUrl.trim()))) {
      return res.status(400).json({ error: 'Profile link must be an https:// address.' });
    }
    if (!Array.isArray(checks) || checks.length === 0 || checks.length > 12) {
      return res.status(400).json({ error: 'List between 1 and 12 checks.' });
    }
    for (const c of checks) {
      if (!str(c?.item, 120) || !str(c?.method, 160) || !['confirmed', 'not_confirmed'].includes(c?.result)) {
        return res.status(400).json({ error: 'Each check needs an item, a method and a result (confirmed or not_confirmed).' });
      }
      if (c.note != null && c.note !== '' && !str(c.note, 300)) return res.status(400).json({ error: 'Notes are limited to 300 characters.' });
    }
    const months = Math.min(24, Math.max(1, Number.parseInt(validMonths, 10) || 12));
    const expiresAt = new Date();
    expiresAt.setMonth(expiresAt.getMonth() + months);

    try {
      const subject = compact({
        type: 'AdviserVerification',
        statement: 'EU–India Connect staff reviewed the items listed below on the date shown. It confirms those items only; it is not an endorsement of the adviser\'s services.',
        name: name.trim(),
        profileUrl: profileUrl?.trim(),
        checks: checks.map((c) => ({ item: c.item.trim(), method: c.method.trim(), result: c.result, note: c.note?.trim() })),
        reviewedAt: new Date().toISOString(),
      });
      return await issue(res, { type: 'adviser_verified', subject, expiresAt, userId: req.user.userId });
    } catch (err) {
      return fail(res, err, 'Could not create the adviser verification.');
    }
  });

  app.post('/api/attest/:id/revoke', authenticateToken, async (req, res) => {
    const reason = String(req.body?.reason ?? '').trim();
    if (reason.length < 3 || reason.length > 300) return res.status(400).json({ error: 'Give a reason (3 to 300 characters).' });
    if (!ID_RE.test(req.params.id)) return res.status(404).json({ error: 'No attestation with this reference.' });
    try {
      const record = await getAttestation(req.params.id);
      if (!record) return res.status(404).json({ error: 'No attestation with this reference.' });
      if (record.issuedBy !== String(req.user.userId) && !isAdmin(req.user)) {
        return res.status(403).json({ error: 'Only the member who created it, or staff, can revoke this.' });
      }
      const updated = await revokeAttestation(record.id, req.user.userId, reason);
      return res.json(publicView(updated, await verifyAttestation(updated.jwt)));
    } catch (err) {
      return fail(res, err, 'Could not revoke the attestation.');
    }
  });
}
