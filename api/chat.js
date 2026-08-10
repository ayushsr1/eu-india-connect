import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

for (const filePath of [path.join(rootDir, '.env.local'), path.join(rootDir, '.env')]) {
  if (!fs.existsSync(filePath)) continue;

  for (const line of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    const separatorIndex = trimmed.indexOf('=');
    if (separatorIndex === -1) continue;

    const key = trimmed.slice(0, separatorIndex).trim();
    const value = trimmed.slice(separatorIndex + 1).trim().replace(/^['"]|['"]$/g, '');

    if (!process.env[key]) process.env[key] = value;
  }
}

export function getGeminiApiKey(env = process.env) {
  return env.GEMINI_API_KEY?.trim() || env.GOOGLE_API_KEY?.trim() || null;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { message, history } = req.body;
  if (!message) return res.status(400).json({ error: 'Message is required' });

  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    console.error('Missing Gemini API key. Set GEMINI_API_KEY or GOOGLE_API_KEY.');
    return res.status(500).json({ error: 'Server configuration error: missing Gemini API key' });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const systemInstruction = `You are a helpful, friendly assistant for the EU-India Connect forum.\nYou answer questions concisely and politely.\nIf you don't know the answer, just say you don't know but encourage them to contact the team.`;
    const messages = [];

    if (history && Array.isArray(history)) {
      history.forEach((msg) => {
        messages.push({ role: msg.role === 'user' ? 'user' : 'model', parts: [{ text: msg.text }] });
      });
    }

    messages.push({ role: 'user', parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: messages,
      config: { systemInstruction, temperature: 0.7 }
    });

    res.status(200).json({ success: true, reply: response.text });
  } catch (error) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ error: error.message || 'Failed to generate response.' });
  }
}
