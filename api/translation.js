import express from 'express';
import { getDb } from './_lib/db.js'; // Imports your actual dynamic db initialization function

const app = express();
app.use(express.json());

/**
 * 1. Submit translation request to EU
 */
app.post('/api/translate/submit', async (req, res) => {
  try {
    const { text, sourceLang, targetLangs } = req.body;
    
    const APP_NAME = process.env.EU_DGT_USERNAME;
    const APP_PASSWORD = process.env.EU_DGT_PASSWORD;
    // Exactly matches the server URL + path defined in the YAML file
    const ACCURATE_ENDPOINT = 'https://europa.eu';

    const token = Buffer.from(`${APP_NAME}:${APP_PASSWORD}`).toString('base64');
    const liveDomain = "https://euindaiconnect.com";

    const payload = {
      textToTranslate: text,
      sourceLanguage: sourceLang,
      targetLanguages: targetLangs,
      domain: "GEN",
      outputFormat: "text",
      notifications: {
        success: { http: `${liveDomain}/api/translate/callback-success` },
        failure: { http: `${liveDomain}/api/translate/callback-failure` }
      }
    };

    const response = await fetch(ACCURATE_ENDPOINT, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: data });
    }

    // Connects securely using your internal database driver helper
    const sql = await getDb();
    
    // Setup tracking rows inside Neon DB for every target language requested
    for (const lang of targetLangs) {
      await sql`
        INSERT INTO translations (request_id, source_lang, target_lang, status)
        VALUES (${data.requestId}, ${sourceLang}, ${lang}, 'PENDING')
        ON CONFLICT (request_id) DO NOTHING;
      `;
    }

    return res.status(200).json({ requestId: data.requestId });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

/**
 * 2. Webhook called by the European Commission on Success
 */
app.post('/api/translate/callback-success', async (req, res) => {
  const { requestId, sourceLanguage, targetLanguage, translatedText } = req.body;

  try {
    const sql = await getDb();
    await sql`
      INSERT INTO translations (request_id, source_lang, target_lang, translated_text, status)
      VALUES (${requestId}, ${sourceLanguage}, ${targetLanguage}, ${translatedText}, 'SUCCESS')
      ON CONFLICT (request_id) 
      DO UPDATE SET translated_text = ${translatedText}, status = 'SUCCESS';
    `;
    
    return res.status(200).send();
  } catch (dbError) {
    console.error("Neon DB Write Error:", dbError);
    return res.status(500).send(); 
  }
});

/**
 * 3. Webhook called by the European Commission on Failure
 */
app.post('/api/translate/callback-failure', async (req, res) => {
  const { requestId, errorCode, errorMessage } = req.body;
  
  try {
    const sql = await getDb();
    await sql`
      UPDATE translations 
      SET status = 'FAILED', error_log = ${errorMessage} 
      WHERE request_id = ${requestId};
    `;
    return res.status(200).send();
  } catch (dbError) {
    return res.status(500).send();
  }
});

export default app;
