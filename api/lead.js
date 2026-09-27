import { BrevoClient } from '@getbrevo/brevo';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isUnauthorized(error) {
  return error.statusCode === 401 || error.body?.code === 'unauthorized';
}

function isDevelopment() {
  return process.env.NODE_ENV === 'development'
    || process.env.VITE_USER_NODE_ENV === 'development';
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = req.body || {};
  const type = String(body.type || '').trim().toLowerCase();
  const email = typeof body.email === 'string' ? body.email.trim() : '';

  if (!['contact', 'subscribe'].includes(type)) {
    return res.status(400).json({ error: 'A valid request type is required' });
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'A valid email address is required' });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const organisation = typeof body.organisation === 'string' ? body.organisation.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (type === 'contact' && (!name || !message)) {
    return res.status(400).json({ error: 'Name, email, and message are required' });
  }

  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    console.error('Missing BREVO_API_KEY');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  try {
    const brevo = new BrevoClient({ apiKey });
    const isContact = type === 'contact';

    await brevo.contacts.createContact({
      email,
      attributes: isContact
        ? {
          FIRSTNAME: name,
          ORGANISATION: organisation || 'Not specified',
          SOURCE: 'Contact Form',
        }
        : { SOURCE: 'Footer Newsletter Form' },
      emailBlacklisted: false,
      listIds: [parseInt(process.env.BREVO_LIST_ID, 10)],
      updateEnabled: true,
    });

    if (isContact) {
      const safeName = escapeHtml(name);
      const safeEmail = escapeHtml(email);
      const safeOrganisation = escapeHtml(organisation || 'Not provided');
      const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br>');

      await brevo.transactionalEmails.sendTransacEmail({
        subject: `New Contact Form Message from ${name.replace(/[\r\n]/g, ' ')}`,
        htmlContent: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Organisation:</strong> ${safeOrganisation}</p>
          <p><strong>Message:</strong></p>
          <p>${safeMessage}</p>
        `,
        sender: { name: 'EU-India Connect', email: 'info@euindiaconnect.com' },
        to: [{ email: process.env.ADMIN_EMAIL || 'info@euindiaconnect.com' }],
        replyTo: { email, name },
      });
    }

    return res.status(200).json({
      success: true,
      message: isContact ? 'Message sent successfully!' : 'Subscribed successfully!',
    });
  } catch (error) {
    console.error('Brevo API Error:', error);

    if (isUnauthorized(error) && isDevelopment()) {
      console.warn('Brevo IP authorization failed locally; returning mock success in development.');
      return res.status(200).json({
        success: true,
        message: type === 'contact'
          ? 'Message mock-sent successfully (Local IP unauthorized in Brevo).'
          : 'Subscribed (Mock Mode - local IP unauthorized in Brevo).',
      });
    }

    if (isUnauthorized(error)) {
      return res.status(401).json({
        error: 'Brevo Unauthorized IP: Please authorize your server/local IP in Brevo settings: https://app.brevo.com/security/authorised_ips',
      });
    }

    return res.status(500).json({
      error: error.message || (type === 'contact'
        ? 'Failed to send message. Please try again.'
        : 'Failed to subscribe. Please try again.'),
    });
  }
}