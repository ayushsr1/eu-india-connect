// debug-brevo.js
import { BrevoClient } from '@getbrevo/brevo';

const apiKey = process.env.BREVO_API_KEY;
const listId = process.env.BREVO_LIST_ID;

console.log('API Key exists:', !!apiKey);
console.log('List ID:', listId);

if (!apiKey) {
  console.error('No API key found!');
  process.exit(1);
}

const brevo = new BrevoClient({ apiKey });

try {
  const result = await brevo.contacts.createContact({
    email: 'test_debug@example.com',
    attributes: {
      SOURCE: 'Footer Newsletter Form',
    },
    emailBlacklisted: false,
    listIds: [parseInt(listId, 10)],
    updateEnabled: true,
  });
  console.log('Success!', result);
} catch (error) {
  console.error('Failed to create contact:');
  console.error('Message:', error.message);
  if (error.response) {
    console.error('Status:', error.response.status);
    console.error('Body:', error.response.body || error.response.data);
  } else {
    console.error(error);
  }
}
