// api/subscribe.js
import { BrevoClient } from '@getbrevo/brevo';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    console.error('Missing BREVO_API_KEY');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  try {
    const brevo = new BrevoClient({ apiKey });

    // Add contact to Brevo list
    await brevo.contacts.createContact({
      email: email,
      attributes: {
        SOURCE: 'Footer Newsletter Form',
      },
      emailBlacklisted: false,
      listIds: [parseInt(process.env.BREVO_LIST_ID, 10)],
      updateEnabled: true,
    });

    res.status(200).json({ success: true, message: 'Subscribed successfully!' });
  } catch (error) {
    console.error('Brevo API Error:', error);
    res.status(500).json({ error: 'Failed to subscribe. Please try again.' });
  }
}
