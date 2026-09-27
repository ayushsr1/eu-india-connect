import { callEtranslation, getTranslationDb, toPublicJob } from './_lib/etranslation.js';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const { reference, lang } = req.query;

    if (lang) {
      try {
        const sql = await getTranslationDb();
        const targetLang = lang.toUpperCase();
        
        // Fetch all jobs with completed translations
        const rows = await sql`
          SELECT original_text, translations 
          FROM translation_jobs 
          WHERE status = 'COMPLETED' OR translations IS NOT NULL
        `;

        const dictionary = {};
        for (const row of rows) {
          const translations = Array.isArray(row.translations) ? row.translations : [];
          const match = translations.find(t => t.language?.toUpperCase() === targetLang);
          if (match && match.text) {
            dictionary[row.original_text] = match.text;
          }
        }

        return res.json({ lang: targetLang, dictionary });
      } catch (err) {
        console.error('Translation DB query error:', err.message);
        return res.json({ lang, dictionary: {} });
      }
    }

    if (reference) {
      try {
        const sql = await getTranslationDb();
        const rows = await sql`SELECT * FROM translation_jobs WHERE external_reference = ${reference}`;
        if (rows.length === 0) {
          return res.status(404).json({ error: 'Job not found' });
        }
        return res.json(toPublicJob(rows[0]));
      } catch (err) {
        console.error('Translation GET error:', err);
        return res.status(500).json({ error: err.message || 'Internal server error' });
      }
    }

    return res.status(400).json({ error: 'Missing reference or lang parameter' });
  }

  if (req.method === 'POST') {
    const { text, sourceLanguage = 'EN', targetLanguages = ['FR', 'DE', 'ES'] } = req.body || {};
    if (!text) {
      return res.status(400).json({ error: 'Missing text parameter' });
    }

    try {
      const externalReference = `ref_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      let data = null;

      try {
        data = await callEtranslation('askTranslate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            callerInformation: { externalReference },
            textToTranslate: text,
            sourceLanguage,
            targetLanguages,
            domain: 'GEN',
          }),
        });
      } catch (eTrErr) {
        console.warn('eTranslation API call fallback:', eTrErr.message);
      }

      try {
        const sql = await getTranslationDb();
        await sql`
          INSERT INTO translation_jobs (external_reference, request_id, status, source_language, target_languages, original_text)
          VALUES (${externalReference}, ${data?.requestId || externalReference}, 'SUBMITTED', ${sourceLanguage}, ${JSON.stringify(targetLanguages)}, ${text})
        `;
      } catch (dbErr) {
        console.warn('Database save skipped for translation job:', dbErr.message);
      }

      return res.json({
        success: true,
        externalReference,
        requestId: data?.requestId || externalReference,
        status: 'SUBMITTED',
      });
    } catch (err) {
      console.error('Translation POST error:', err);
      return res.status(500).json({ error: err.message || 'Failed to submit translation job' });
    }
  }

  res.setHeader('Allow', ['GET', 'POST']);
  return res.status(405).json({ error: `Method ${req.method} not allowed` });
}
