import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import {
  callEtranslation,
  getTranslationDb,
} from '../api/_lib/etranslation.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const LOCALES_DIR = path.join(__dirname, '../public/locales');

const TARGET_LANGS = [
  'BG',
  'HR',
  'CS',
  'DA',
  'NL',
  'ET',
  'FI',
  'FR',
  'DE',
  'EL',
  'HU',
  'GA',
  'IT',
  'LV',
  'LT',
  'MT',
  'PL',
  'PT',
  'RO',
  'SK',
  'SL',
  'ES',
  'SV',
];

const CALLBACK_URL =
  process.env.EU_DGT_CALLBACK_URL ||
  'https://euindiaconnect.com/api/translation-callback';


export async function dispatchLocalesToEU() {
  const sourceFilePath = path.join(
    LOCALES_DIR,
    'en.json'
  );

  if (!fs.existsSync(sourceFilePath)) {
    throw new Error(
      `en.json not found at ${sourceFilePath}`
    );
  }

  const englishDictionary = JSON.parse(
    fs.readFileSync(sourceFilePath, 'utf8')
  );

  const uniqueSentences =
    Object.keys(englishDictionary);

  console.log(
    `🚀 Dispatching ${uniqueSentences.length} sentences to EU`
  );

  const sql = await getTranslationDb();

  for (const textSnippet of uniqueSentences) {
    try {
      /*
       * externalReference must identify this exact
       * translation job so the EU callback can update it.
       */
      const externalReference =
        Buffer.from(textSnippet, 'utf8').toString('base64');

      /*
       * Prevent duplicate jobs for the same source text.
       */
      const existing = await sql`
        SELECT external_reference
        FROM translation_jobs
        WHERE external_reference = ${externalReference}
      `;

      if (existing.length > 0) {
        console.log(
          `⏭️ Already exists: "${textSnippet.substring(0, 40)}..."`
        );
        continue;
      }

      /*
       * Create the DB row BEFORE sending to EU.
       */
      await sql`
        INSERT INTO translation_jobs (
          external_reference,
          status,
          source_language,
          target_languages,
          original_text,
          translations
        )
        VALUES (
          ${externalReference},
          'SUBMITTED',
          'EN',
          ${JSON.stringify(TARGET_LANGS)}::jsonb,
          ${textSnippet},
          '[]'::jsonb
        )
      `;

      /*
       * Submit to EU eTranslation.
       */
      const response = await callEtranslation(
        'askTranslate',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            callerInformation: {
              externalReference,
            },

            textToTranslate: textSnippet,

            sourceLanguage: 'EN',

            targetLanguages: TARGET_LANGS,

            domain: 'GEN',

            notifications: {
              success: {
                http: CALLBACK_URL,
              },
              failure: {
                http: CALLBACK_URL,
              },
            },
          }),
        }
      );

      /*
       * Save EU request ID.
       */
      const requestId =
        response?.requestId ||
        response?.requestID ||
        response?.id ||
        null;

      await sql`
        UPDATE translation_jobs
        SET
          request_id = ${requestId},
          status = 'SUBMITTED',
          updated_at = NOW()
        WHERE external_reference = ${externalReference}
      `;

      console.log(
        `📡 Sent: "${textSnippet.substring(0, 40)}..."`,
        {
          requestId,
          externalReference,
        }
      );

    } catch (error) {
      console.error(
        `❌ Dispatch failed for "${textSnippet.substring(0, 40)}..."`,
        error.message
      );

      /*
       * If the EU submission failed, record it.
       */
      try {
        const externalReference =
          Buffer.from(textSnippet, 'utf8').toString('base64');

        await sql`
          UPDATE translation_jobs
          SET
            status = 'FAILED',
            error = ${JSON.stringify({
              message: error.message,
              status: error.status || null,
              data: error.data || null,
            })}::jsonb,
            updated_at = NOW()
          WHERE external_reference = ${externalReference}
        `;
      } catch (dbError) {
        console.error(
          '❌ Failed to update failed translation job:',
          dbError.message
        );
      }
    }
  }

  console.log('✅ All translation jobs dispatched.');
}