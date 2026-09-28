import {
  getTranslationDb,
  toPublicJob,
} from './_lib/etranslation.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);

    return res.status(405).json({
      error: `Method ${req.method} not allowed`,
    });
  }

  const { reference, lang } = req.query;

  // --------------------------------------------
  // GET /api/translation?lang=FR
  // --------------------------------------------

  if (lang) {
    try {
      const targetLang = String(lang).trim().toUpperCase();

      if (!/^[A-Z]{2}$/.test(targetLang)) {
        return res.status(400).json({
          error: 'Invalid language code',
          dictionary: {},
        });
      }

      const sql = await getTranslationDb();

      const rows = await sql`
        SELECT original_text, translations
        FROM translation_jobs
        WHERE translations IS NOT NULL
          AND jsonb_array_length(translations) > 0
      `;

      const dictionary = {};

      for (const row of rows) {
        const translations = Array.isArray(row.translations)
          ? row.translations
          : [];

        const match = translations.find(
          (translation) =>
            translation?.language?.toUpperCase() === targetLang
        );

        if (match?.text) {
          dictionary[row.original_text] = match.text;
        }
      }

      return res.status(200).json({
        lang: targetLang,
        dictionary,
      });

    } catch (err) {
      console.error(
        '❌ Translation DB query error:',
        err
      );

      return res.status(500).json({
        error: err.message || 'Translation DB query failed',
        dictionary: {},
      });
    }
  }

  // --------------------------------------------
  // GET /api/translation?reference=...
  // --------------------------------------------

  if (reference) {
    try {
      const sql = await getTranslationDb();

      const rows = await sql`
        SELECT *
        FROM translation_jobs
        WHERE external_reference = ${reference}
        LIMIT 1
      `;

      if (rows.length === 0) {
        return res.status(404).json({
          error: 'Job not found',
        });
      }

      return res.status(200).json(
        toPublicJob(rows[0])
      );

    } catch (err) {
      console.error(
        '❌ Translation GET error:',
        err
      );

      return res.status(500).json({
        error:
          err.message ||
          'Internal server error',
      });
    }
  }

  // --------------------------------------------
  // Missing parameters
  // --------------------------------------------

  return res.status(400).json({
    error:
      'Missing reference or lang parameter',
  });
}w