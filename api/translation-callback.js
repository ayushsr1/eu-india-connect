import { getTranslationDb } from './_lib/etranslation.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({
      error: `Method ${req.method} not allowed`,
    });
  }

  try {
    const payload = req.body || {};

    const externalReference =
      payload.callerInformation?.externalReference ||
      payload.externalReference;

    const targetLanguage = payload.targetLanguage;

    const translatedText =
      payload.translatedText ||
      payload.result;

    if (!externalReference || !targetLanguage || !translatedText) {
      console.error('Invalid translation callback:', payload);

      return res.status(400).json({
        error: 'Missing callback translation data',
      });
    }

    const sql = await getTranslationDb();

    await sql`
      UPDATE translation_jobs
      SET
        translations =
          translations ||
          ${JSON.stringify([
            {
              language: targetLanguage,
              text: translatedText,
            },
          ])}::jsonb,
        status = 'COMPLETED',
        updated_at = NOW()
      WHERE external_reference = ${externalReference}
    `;

    return res.status(200).send('OK');

  } catch (err) {
    console.error('Translation callback DB update FAILED:', err);

    return res.status(500).json({
      error: err.message || 'Callback database update failed',
    });
  }
}