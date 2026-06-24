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
    const isUnauthorized = error.statusCode === 401 || (error.body && error.body.code === 'unauthorized');
    
    // In development mode, mock success so developers aren't blocked by IP restrictions
    if (isUnauthorized && (process.env.NODE_ENV === 'development' || process.env.VITE_USER_NODE_ENV === 'development')) {
      console.warn('\n⚠️ [Brevo Warning] Local IP address is not authorized in Brevo. Falling back to mock success in development mode.');
      console.warn('To fix this permanently, authorize your IP at: https://app.brevo.com/security/authorised_ips\n');
      return res.status(200).json({ 
        success: true, 
        message: 'Subscribed (Mock Mode - local IP unauthorized in Brevo).' 
      });
    }

    if (isUnauthorized) {
      return res.status(401).json({
        error: `Brevo Unauthorized IP: Please authorize your server/local IP in Brevo settings: https://app.brevo.com/security/authorised_ips`
      });
    }
    res.status(500).json({ error: error.message || 'Failed to subscribe. Please try again.' });
  }
}
