import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const LOCALES_DIR = path.join(__dirname, "../public/locales");
const TARGET_LANGS = [
  "BG", // Bulgarian
  "HR", // Croatian
  "CS", // Czech
  "DA", // Danish
  "NL", // Dutch
  "EN", // English
  "ET", // Estonian
  "FI", // Finnish
  "FR", // French
  "DE", // German
  "EL", // Greek
  "HU", // Hungarian
  "GA", // Irish
  "IT", // Italian
  "LV", // Latvian
  "LT", // Lithuanian
  "MT", // Maltese
  "PL", // Polish
  "PT", // Portuguese
  "RO", // Romanian
  "SK", // Slovak
  "SL", // Slovenian
  "ES", // Spanish
  "SV"  // Swedish
];

const CALLBACK_URL = process.env.EU_DGT_CALLBACK_URL || "https://euindiaconnect.com/api/translation-callback";

// 🌟 AUTOMATIC CREDENTIAL PACKAGING
// This reads your raw strings and creates the 'Basic YXBwbGljYXRpb25f...' header automatically
const USERNAME = process.env.EU_DGT_USERNAME ;
const PASSWORD = process.env.EU_DGT_PASSWORD ;
const AUTH_TOKEN = "Basic " + Buffer.from(`${USERNAME}:${PASSWORD}`).toString("base64");

export async function dispatchLocalesToEU() {
  const sourceFilePath = path.join(LOCALES_DIR, "en.json");

  if (!fs.existsSync(sourceFilePath)) {
    console.error(`❌ en.json file not found at: ${sourceFilePath}`);
    return;
  }

  const englishDictionary = JSON.parse(fs.readFileSync(sourceFilePath, 'utf8'));
  const uniqueSentences = Object.keys(englishDictionary);

  console.log(`🚀 Dispatching ${uniqueSentences.length} sentences to EU from Production...`);

  for (const textSnippet of uniqueSentences) {
    try {
      const trackingReference = Buffer.from(textSnippet).toString('base64');

      const ETRANSLATION_URL = process.env.EU_DGT_API_URL || 'https://language-tools.ec.europa.eu/etranslation/api/askTranslate';

      await fetch(ETRANSLATION_URL, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': AUTH_TOKEN // 🌟 Uses the dynamically generated token string
        },
        body: JSON.stringify({
          callerInformation: { externalReference: trackingReference },
          textToTranslate: textSnippet,
          sourceLanguage: "EN",
          targetLanguages: TARGET_LANGS,
          domain: "GEN",
          notifications: {
            success: { http: CALLBACK_URL },
            failure: { http: CALLBACK_URL },
          }
        }),
      });
      console.log(`📡 Sent: "${textSnippet.substring(0, 30)}..."`);
    } catch (error) {
      console.error(`❌ Dispatch failed:`, error.message);
    }
  }
}
