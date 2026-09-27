import { getTranslationDb } from './_lib/etranslation.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: `Method ${req.method} not allowed` });
  }

  const payload = req.body || {};
  const externalReference = payload.callerInformation?.externalReference || payload.externalReference;
  const targetLanguage = payload.targetLanguage;
  const translatedText = payload.translatedText || payload.result;

  if (externalReference && targetLanguage && translatedText) {
    try {
      const sql = await getTranslationDb();
      await sql`
        UPDATE translation_jobs
        SET translations = translations || ${JSON.stringify([{ language: targetLanguage, text: translatedText }])}::jsonb,
            status = 'COMPLETED',
            updated_at = NOW()
        WHERE external_reference = ${externalReference}
      `;
    } catch (dbErr) {
      console.warn('Translation callback DB update skipped:', dbErr.message);
    }
  }

  return res.status(200).send('OK');
}
