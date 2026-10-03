import express from 'express';
import { getDb } from './_lib/db.js';

const app = express();
app.use(express.json());

const ensureTranslationResultsTable = async (sql) => {
  await sql`
    CREATE TABLE IF NOT EXISTS translation_results (
      request_id TEXT NOT NULL,
      source_lang TEXT NOT NULL,
      target_lang TEXT NOT NULL,
      translated_text TEXT,
      status TEXT NOT NULL DEFAULT 'PENDING',
      error_log TEXT,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (request_id, target_lang)
    )
  `;
};

const saveTranslationResult = async ({
  requestId,
  sourceLanguage,
  targetLanguage,
  translatedText,
  status,
  errorLog = null,
}) => {
  const sql = await getDb();
  if (!sql) throw new Error('Translation database is not configured.');
  await ensureTranslationResultsTable(sql);

  await sql`
    INSERT INTO translation_results (request_id, source_lang, target_lang, translated_text, status, error_log)
    VALUES (${String(requestId)}, ${sourceLanguage || ''}, ${targetLanguage}, ${translatedText || null}, ${status}, ${errorLog})
    ON CONFLICT (request_id, target_lang)
    DO UPDATE SET
      translated_text = COALESCE(EXCLUDED.translated_text, translation_results.translated_text),
      status = EXCLUDED.status,
      error_log = EXCLUDED.error_log,
      updated_at = NOW()
  `;
};

app.post('/api/translation', async (req, res) => {
  try {
    const { text, sourceLang, targetLangs } = req.body;

    if (
      typeof text !== 'string' ||
      !text.trim() ||
      text.length > 5000 ||
      !/^[A-Z]{2}$/.test(sourceLang || '') ||
      !Array.isArray(targetLangs) ||
      targetLangs.length === 0 ||
      targetLangs.some((language) => !/^[A-Z]{2}$/.test(language))
    ) {
      return res.status(400).json({ error: 'Invalid translation request.' });
    }

    const username = process.env.ETRANSLATION_USERNAME || process.env.EU_DGT_USERNAME;
    const password = process.env.ETRANSLATION_PASSWORD || process.env.EU_DGT_PASSWORD;
    if (!username || !password) {
      return res.status(503).json({ error: 'eTranslation credentials are not configured.' });
    }

    const apiBase = (process.env.ETRANSLATION_API_BASE ||
      'https://language-tools.ec.europa.eu/etranslation/api').replace(/\/+$/, '');
    const configuredCallbackBase = process.env.ETRANSLATION_CALLBACK_BASE_URL || 'https://euindiaconnect.com/api/translation';
    if (!configuredCallbackBase) {
      return res.status(503).json({
        error: 'ETRANSLATION_CALLBACK_BASE_URL must point to the public translation API for this environment.',
      });
    }
w
    let callbackBase;
    try {
      const callbackUrl = new URL(configuredCallbackBase);
      if (
        !['https:', 'http:'].includes(callbackUrl.protocol) ||
        callbackUrl.pathname.replace(/\/+$/, '') !== '/api/translation' ||
        callbackUrl.search ||
        callbackUrl.hash ||
        ['localhost', '127.0.0.1', '::1'].includes(callbackUrl.hostname)
      ) {
        throw new Error('Unsupported callback URL protocol.');
      }
      callbackBase = callbackUrl.toString().replace(/\/+$/, '');
    } catch {
      return res.status(503).json({
        error: 'ETRANSLATION_CALLBACK_BASE_URL must be a valid public HTTP(S) URL ending in /api/translation.',
      });
    }

    const sql = await getDb();
    if (!sql) throw new Error('Translation database is not configured.');
    await ensureTranslationResultsTable(sql);

    const token = Buffer.from(`${username}:${password}`).toString('base64');

    const payload = {
      textToTranslate: text.trim(),
      sourceLanguage: sourceLang,
      targetLanguages: targetLangs,
      domain: 'GEN',
      notifications: {
        success: { http: `${callbackBase}/callback-success` },
        failure: { http: `${callbackBase}/callback-failure` },
      },
    };

    const response = await fetch(`${apiBase}/askTranslate`, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const responseText = await response.text();
    let data = {};
    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch {
      data = { error: responseText };
    }

    if (!response.ok) {
      console.error('eTranslation request failed:', response.status, data);
      return res.status(502).json({ error: data.errorMessage || data.error || 'eTranslation rejected the request.' });
    }

    if (!data?.requestId) {
      return res.status(502).json({ error: 'eTranslation returned no request ID.' });
    }

    for (const lang of targetLangs) {
      await sql`
        INSERT INTO translation_results (request_id, source_lang, target_lang, status)
        VALUES (${String(data.requestId)}, ${sourceLang}, ${lang}, 'PENDING')
        ON CONFLICT (request_id, target_lang) DO NOTHING
      `;
    }

    return res.status(200).json({ requestId: data.requestId });
  } catch (error) {
    console.error('Translation submission failed:', error);
    return res.status(500).json({ error: error.message });
  }
});

app.post('/api/translation/callback-success', async (req, res) => {
  try {
    const { requestId, sourceLanguage, targetLanguage, translatedText } = req.body;
    if (!requestId || !targetLanguage) return res.status(400).send();
    console.info('eTranslation success callback received', { requestId, targetLanguage });
    await saveTranslationResult({
      requestId,
      sourceLanguage,
      targetLanguage,
      translatedText,
      status: 'SUCCESS',
    });
    return res.status(200).send();
  } catch (error) {
    console.error('Translation success callback failed:', error);
    return res.status(500).send();
  }
});

app.post('/api/translation/callback-failure', async (req, res) => {
  try {
    const { requestId, targetLanguages = [], errorCode, errorMessage } = req.body;
    if (!requestId) return res.status(400).send();
    const sql = await getDb();
    if (!sql) throw new Error('Translation database is not configured.');
    await ensureTranslationResultsTable(sql);

    if (targetLanguages.length) {
      for (const targetLanguage of targetLanguages) {
        await saveTranslationResult({
          requestId,
          targetLanguage,
          status: 'FAILED',
          errorLog: errorMessage || errorCode || 'Translation failed',
        });
      }
    } else {
      await sql`
        UPDATE translation_results
        SET status = 'FAILED', error_log = ${errorMessage || errorCode || 'Translation failed'}, updated_at = NOW()
        WHERE request_id = ${String(requestId)} AND status = 'PENDING'
      `;
    }
    return res.status(200).send();
  } catch (error) {
    console.error('Translation failure callback failed:', error);
    return res.status(500).send();
  }
});

app.get('/api/translation/status/:id', async (req, res) => {
  try {
    const sql = await getDb();
    if (!sql) throw new Error('Translation database is not configured.');
    await ensureTranslationResultsTable(sql);
    const results = await sql`
      SELECT target_lang, status, translated_text, error_log
      FROM translation_results
      WHERE request_id = ${req.params.id}
      ORDER BY target_lang
    `;
    return res.status(200).json({ results });
  } catch (error) {
    console.error('Translation status lookup failed:', error);
    return res.status(500).json({ error: 'Unable to retrieve translation status.' });
  }
});

export default app;
