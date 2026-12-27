// Checks a presentation a wallet posted against EBSI: the holder's signature, that it was made for
// us (aud), and every credential inside it (issuer signature, dates, issuer on EBSI's trusted list).
// The outcome is one of:
//   verified  everything checks out
//   failed    the presentation is the holder's own, but a credential inside did not pass
//   refused   the presentation itself is not valid (unsigned, wrong audience, holder mismatch…)
//   unchecked EBSI could not be reached; the answer can be checked again later

import { verifyPresentationJwt } from '@europeum-ebsi/verifiable-presentation/vcdm11.js';
import { ebsiConfig } from './ebsi-config.js';

const CREDENTIAL_FAILED = 'VC JWT validation failed.';
const INVALID = new Set(['ValidationError', 'JsonSchemaValidationError']);

function issuerOf(vcJwt) {
  try {
    const payload = JSON.parse(Buffer.from(String(vcJwt).split('.')[1], 'base64url').toString('utf8'));
    return payload.iss || payload.vc?.issuer?.id || payload.vc?.issuer || null;
  } catch {
    return null;
  }
}

export function classify(error) {
  const message = error instanceof Error ? error.message : String(error ?? '');
  if (message.startsWith(CREDENTIAL_FAILED)) {
    return { outcome: 'failed', reason: message.slice(CREDENTIAL_FAILED.length).trim() || 'A credential did not pass.' };
  }
  if (INVALID.has(error?.name)) return { outcome: 'refused', reason: message };
  return { outcome: 'unchecked', reason: 'EBSI could not be reached to check it.' };
}

export async function checkPresentation(vpJwt, audience) {
  try {
    const vp = await verifyPresentationJwt(vpJwt, audience, ebsiConfig, { proofPurpose: 'authentication' });
    const issuers = [...new Set((vp.verifiableCredential ?? []).map(issuerOf).filter(Boolean))];
    return { outcome: 'verified', issuers };
  } catch (error) {
    return classify(error);
  }
}
