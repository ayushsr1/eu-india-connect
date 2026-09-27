import { getTranslationDb } from './_lib/etranslation.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({
      error: `Method ${req.method} not allowed`,
    });
  }

  try {
  const sql = await getTranslationDb();

  const result = await sql`
    UPDATE translation_jobs
    SET
      translations = translations ||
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

  console.log('Callback DB update:', {
    externalReference,
    targetLanguage,
    rowsUpdated: result.count,
  });

  if (result.count === 0) {
    console.error(
      'NO DB ROW MATCHED external_reference:',
      externalReference
    );
  }
} catch (dbErr) {
  console.error('CALLBACK DB UPDATE FAILED:', dbErr);
  return res.status(500).json({
    error: dbErr.message,
  });
}
}
