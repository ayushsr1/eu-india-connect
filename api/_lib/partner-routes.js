// Free partner registration.
//   GET  /api/partners/registration   status of the signed-in user's registration
//   POST /api/partners/register       submit a registration
// Strapi stores each registration as an unpublished draft, linked to the account that sent it.
// Nothing appears on the site until an editor publishes it in Strapi.

import { BrevoClient } from '@getbrevo/brevo';
import { serviceLabel, validatePartnerRegistration } from './partner-registration.js';
import { SITE_EMAIL } from './site-email.js';

const TIMEOUT_MS = 20000;

const escapeHtml = (value) => String(value ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

function strapiConfig(env) {
  const baseUrl = env.STRAPI_URL?.replace(/\/+$/, '');
  const token = env.STRAPI_IDENTITY_TOKEN;
  return baseUrl && token ? { baseUrl, token } : null;
}

export async function notifyEditors({ profile, documentId, env = process.env }) {
  if (!env.BREVO_API_KEY) {
    console.warn('New partner registration: BREVO_API_KEY is missing, so no email was sent.');
    return false;
  }
  const baseUrl = env.STRAPI_URL?.replace(/\/+$/, '');
  const reviewUrl = `${baseUrl}/admin/content-manager/collection-types/api::profile.profile/${encodeURIComponent(documentId)}`;
  const brevo = new BrevoClient({ apiKey: env.BREVO_API_KEY });
  await brevo.transactionalEmails.sendTransacEmail({
    subject: `New partner registration: ${profile.name.replace(/[\r\n]/g, ' ')}`,
    htmlContent: `
      <h2>New partner registration</h2>
      <p>It is saved in Strapi as a draft. Nothing is public until you publish it.</p>
      <p><strong>Name:</strong> ${escapeHtml(profile.name)}</p>
      <p><strong>Headline:</strong> ${escapeHtml(profile.headline)}</p>
      <p><strong>Based in:</strong> ${escapeHtml(`${profile.city}, ${profile.countryName}`)}</p>
      <p><strong>Services:</strong> ${escapeHtml(profile.services.map((s) => serviceLabel(s.service)).join(', '))}</p>
      <p><strong>Email:</strong> ${escapeHtml(profile.contactEmail)}</p>
      ${profile.contactPhone ? `<p><strong>Phone:</strong> ${escapeHtml(profile.contactPhone)}</p>` : ''}
      ${profile.linkedin ? `<p><strong>LinkedIn:</strong> ${escapeHtml(profile.linkedin)}</p>` : ''}
      ${profile.website ? `<p><strong>Website:</strong> ${escapeHtml(profile.website)}</p>` : ''}
      <p><a href="${escapeHtml(reviewUrl)}">Review the draft in Strapi</a></p>
    `,
    sender: { name: 'EU-India Connect', email: SITE_EMAIL },
    to: [{ email: env.ADMIN_EMAIL || SITE_EMAIL }],
    replyTo: { email: profile.contactEmail, name: profile.name },
  });
  return true;
}

export function registerPartnerRoutes(app, {
  authenticateToken,
  env = process.env,
  fetchImpl = (...args) => fetch(...args),
  notify = notifyEditors,
}) {
  const strapi = async (path, init = {}) => {
    const config = strapiConfig(env);
    if (!config) return null;
    const res = await fetchImpl(`${config.baseUrl}/api/${path}`, {
      ...init,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${config.token}`, ...init.headers },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const data = await res.json().catch(() => ({}));
    return { status: res.status, data };
  };

  app.get('/api/partners/registration', authenticateToken, async (req, res) => {
    try {
      const result = await strapi(`partner-registrations/status?websiteUserId=${encodeURIComponent(String(req.user.userId))}`);
      if (!result) return res.status(503).json({ error: 'Partner registration is not available yet.' });
      if (result.status !== 200) throw new Error(`Strapi responded ${result.status}`);
      return res.json(result.data);
    } catch (err) {
      console.error('Partner registration status failed:', err.message);
      return res.status(502).json({ error: 'Could not check your registration. Try again shortly.' });
    }
  });

  app.post('/api/partners/register', authenticateToken, async (req, res) => {
    const { errors, profile } = validatePartnerRegistration(req.body ?? {});
    if (errors) return res.status(400).json({ error: 'Some details are missing or need correcting.', fields: errors });

    try {
      const result = await strapi('partner-registrations', {
        method: 'POST',
        // The account comes from the signed-in session, never from the form.
        body: JSON.stringify({ websiteUserId: String(req.user.userId), profile }),
      });
      if (!result) return res.status(503).json({ error: 'Partner registration is not available yet.' });
      if (result.status === 409) {
        return res.status(409).json({ status: 'already_registered', error: 'This account has already sent a partner registration.' });
      }
      if (result.status === 400) {
        console.error('Strapi rejected a partner registration:', JSON.stringify(result.data));
        return res.status(400).json({ error: 'Some details were not accepted. Check the form and try again.' });
      }
      if (result.status !== 201) throw new Error(`Strapi responded ${result.status}`);

      try {
        await notify({ profile, documentId: result.data.documentId, env });
      } catch (err) {
        console.error('Partner registration email failed:', err.message);
      }
      return res.status(201).json({ status: 'in_review' });
    } catch (err) {
      console.error('Partner registration failed:', err.message);
      return res.status(502).json({ error: 'Could not send your registration. Try again shortly.' });
    }
  });
}
