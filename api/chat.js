import { GoogleGenAI } from '@google/genai';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('Missing GEMINI_API_KEY');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    // System instruction to guide the AI's behavior
    const systemInstruction = `You are a helpful, friendly assistant for the EU-India Connect forum. 
You answer questions concisely and politely. 
If you don't know the answer, just say you don't know but encourage them to contact the team.`;

    // Construct the messages array for the chat session
    const messages = [];
    
    // Add history if it exists
    if (history && Array.isArray(history)) {
      history.forEach(msg => {
        messages.push({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        });
      });
    }

    // Add the current user message
    messages.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: messages,
        config: {
            systemInstruction: systemInstruction,
            temperature: 0.7
        }
    });

    res.status(200).json({ 
        success: true, 
        reply: response.text
    });

  } catch (error) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ error: error.message || 'Failed to generate response.' });
  }
}
