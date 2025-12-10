import { GoogleGenAI, Type } from "@google/genai";
import { TranslationResponse } from "../types";

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("API_KEY is not defined in the environment.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || 'DUMMY_KEY_FOR_BUILD' });

export const translateJapaneseText = async (text: string): Promise<TranslationResponse> => {
  if (!text.trim()) {
    throw new Error("Input text is empty");
  }

  const prompt = `
    You are a world-class expert translator specializing in translating formal, academic, and business Japanese (Written Japanese/Bungo-style nuances) into Simplified Chinese.
    
    Your task is to:
    1. Analyze the provided Japanese text.
    2. Break it down into logical clauses or sentences (segments).
    3. Translate each segment accurately into Simplified Chinese.
    4. Provide a detailed 'explanation' for the translation, specifically explaining grammar points, sentence structure, or why specific words were chosen.
    5. Highlight the 'nuance' of the original Japanese text (e.g., degree of politeness, passiveness, causative forms, or specific legal/formal implications) and how it is preserved (or why it changed) in Chinese.

    Input Text:
    """
    ${text}
    """
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            segments: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  original: {
                    type: Type.STRING,
                    description: "The original Japanese segment (sentence or clause)."
                  },
                  translation: {
                    type: Type.STRING,
                    description: "The Simplified Chinese translation."
                  },
                  explanation: {
                    type: Type.STRING,
                    description: "Detailed linguistic explanation of the translation choice."
                  },
                  nuance: {
                    type: Type.STRING,
                    description: "Notes on formal tone, implied meaning, or specific written-style context."
                  }
                },
                required: ["original", "translation", "explanation", "nuance"]
              }
            }
          },
          required: ["segments"]
        }
      }
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("No response received from Gemini.");
    }

    const data = JSON.parse(responseText) as TranslationResponse;
    return data;

  } catch (error) {
    console.error("Translation error:", error);
    throw error;
  }
};