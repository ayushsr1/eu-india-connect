import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOCALES_DIR = path.join(__dirname, "../public/locales");

const app = express();
app.use(express.json());

console.log("📡 Local callback receiver server started...");

// This endpoint catches the EU API responses right on your computer hard drive
app.post('/api/translation-callback', (req, res) => {
  const payload = req.body || {};
  
  if (payload.errorCode || payload.errorMessage) {
    console.error(`❌ Translation failed for Request ID: ${payload.requestId}`);
    return res.status(200).send('OK');
  }

  const targetLanguage = String(payload.targetLanguage || '').toLowerCase();
  const rawTranslatedText = payload.translatedText || payload.result;
  const base64Key = payload.externalReference;

  if (targetLanguage && rawTranslatedText && base64Key) {
    const originalEnglishPhrase = Buffer.from(base64Key, 'base64').toString('utf8');
    const targetFilePath = path.join(LOCALES_DIR, `${targetLanguage}.json`);
    
    let localeDictionary = {};
    if (fs.existsSync(targetFilePath)) {
      localeDictionary = JSON.parse(fs.readFileSync(targetFilePath, 'utf8'));
    }

    // 🌟 Write the data directly to your local file system for free!
    localeDictionary[originalEnglishPhrase] = rawTranslatedText;
    fs.writeFileSync(targetFilePath, JSON.stringify(localeDictionary, null, 2), 'utf8');
    
    console.log(`✅ Saved [${targetLanguage.toUpperCase()}] map for phrase: "${originalEnglishPhrase.substring(0, 20)}..."`);
  }

  res.status(200).send('OK'); 
});

// Port 8080 can be exposed using any free temporary reverse proxy tool when processing
app.listen(8080, () => console.log(`💻 Local receiver listening on port 8080`));
