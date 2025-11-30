import { GoogleGenAI, Type } from "@google/genai";
import { MarketingHookResponse } from '../types';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateMarketingHook = async (
  businessName: string,
  industry: string,
  tone: string
): Promise<MarketingHookResponse | null> => {
  if (!apiKey) {
    console.error("API Key is missing");
    return null;
  }

  const prompt = `
    Generate a catchy digital marketing hook for a business named "${businessName}" in the "${industry}" industry.
    The tone should be ${tone}.
    Return the result as a JSON object with:
    1. A punchy headline.
    2. A compelling subheadline (1-2 sentences).
    3. Three short Call-To-Action (CTA) phrases.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            subheadline: { type: Type.STRING },
            ctas: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text) as MarketingHookResponse;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
};
