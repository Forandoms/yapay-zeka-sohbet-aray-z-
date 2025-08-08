import { GeminiResponse } from '../types/chat';

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

export async function sendMessageToGemini(message: string, apiKey: string): Promise<string> {
  if (!apiKey) {
    throw new Error('API anahtarı gereklidir');
  }

  const response = await fetch(GEMINI_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-goog-api-key': apiKey,
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: message
            }
          ]
        }
      ]
    })
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`API Hatası: ${response.status} - ${error}`);
  }

  const data: GeminiResponse = await response.json();
  
  if (!data.candidates || data.candidates.length === 0) {
    throw new Error('Geçersiz API yanıtı');
  }

  return data.candidates[0].content.parts[0].text;
}