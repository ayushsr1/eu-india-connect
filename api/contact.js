// api/contact.js
import { BrevoClient } from '@getbrevo/brevo';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, organisation, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required' });
  }

  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    console.error('Missing BREVO_API_KEY');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  try {
    const brevo = new BrevoClient({ apiKey });

    // 1. Add contact to Brevo list (same as subscribe)
    await brevo.contacts.createContact({
      email: email,
      attributes: {
        FIRSTNAME: name,
        ORGANISATION: organisation || 'Not specified',
        SOURCE: 'Contact Form',
      },
      emailBlacklisted: false,
      listIds: [parseInt(process.env.BREVO_LIST_ID, 10)],
      updateEnabled: true,
    });

    // 2. Send email notification to YOU
    await brevo.transactionalEmails.sendTransacEmail({
      subject: `New Contact Form Message from ${name}`,
      htmlContent: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Organisation:</strong> ${organisation || 'Not provided'}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
      sender: { name: 'EU-India Connect', email: 'info@euindiaconnect.com' },
      to: [{ email: process.env.ADMIN_EMAIL || 'info@euindiaconnect.com' }],
      replyTo: { email: email, name: name },
    });

    res.status(200).json({ success: true, message: 'Message sent successfully!' });
  } catch (error) {
    console.error('Brevo API Error:', error);
    const isUnauthorized = error.statusCode === 401 || (error.body && error.body.code === 'unauthorized');
    
    // In development mode, mock success so developers aren't blocked by IP restrictions
    if (isUnauthorized && (process.env.NODE_ENV === 'development' || process.env.VITE_USER_NODE_ENV === 'development')) {
      console.warn('\n⚠️ [Brevo Warning] Local IP address is not authorized in Brevo. Falling back to mock success in development mode.');
      console.warn('To fix this permanently, authorize your IP at: https://app.brevo.com/security/authorised_ips\n');
      return res.status(200).json({ 
        success: true, 
        message: 'Message mock-sent successfully (Local IP unauthorized in Brevo).' 
      });
    }

    if (isUnauthorized) {
      return res.status(401).json({
        error: `Brevo Unauthorized IP: Please authorize your server/local IP in Brevo settings: https://app.brevo.com/security/authorised_ips`
      });
    }
    res.status(500).json({ error: error.message || 'Failed to send message. Please try again.' });
  }
}