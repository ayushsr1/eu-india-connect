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

    // eTranslation success callback fields
    const externalReference =
      payload.externalReference;

    const targetLanguage = String(
      payload.targetLanguage || ''
    ).toUpperCase();

    const translatedText =
      payload.translatedText || payload.result;

    // Handle EU failure callback
    if (
      payload.errorCode ||
      payload.errorMessage
    ) {
      console.error(
        '❌ eTranslation callback failure:',
        {
          requestId: payload.requestId,
          externalReference,
          errorCode: payload.errorCode,
          errorMessage: payload.errorMessage,
        }
      );

      if (externalReference) {
        const sql = await getTranslationDb();

        await sql`
          UPDATE translation_jobs
          SET
            status = 'FAILED',
            error = ${JSON.stringify({
              errorCode: payload.errorCode || null,
              errorMessage: payload.errorMessage || null,
            })}::jsonb,
            updated_at = NOW()
          WHERE external_reference = ${externalReference}
        `;
      }

      // EU expects successful HTTP acknowledgement
      return res.status(200).send('OK');
    }

    // Validate successful callback
    if (
      !externalReference ||
      !targetLanguage ||
      !translatedText
    ) {
      console.error(
        '❌ Invalid eTranslation callback payload:',
        payload
      );

      return res.status(400).json({
        error: 'Missing externalReference, targetLanguage or translatedText',
      });
    }

    const sql = await getTranslationDb();

    // Append this language's translation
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
        updated_at = NOW()
      WHERE external_reference = ${externalReference}
    `;

    console.log('📥 Callback DB update:', {
      externalReference,
      targetLanguage,
      rowsUpdated: result.count,
    });

    if (result.count === 0) {
      console.error(
        '❌ No DB row matched external_reference:',
        externalReference
      );

      return res.status(404).json({
        error: 'Translation job not found',
      });
    }

    return res.status(200).json({
      success: true,
    });

  } catch (err) {
    console.error(
      '❌ CALLBACK DB UPDATE FAILED:',
      err
    );

    return res.status(500).json({
      error: err.message || 'Internal server error',
    });
  }
}