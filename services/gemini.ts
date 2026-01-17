
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { AnimalType } from "../types";

// Always initialize GoogleGenAI with a named parameter for the API key from process.env.API_KEY.
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const analyzeInjury = async (imageB64: string): Promise<{
  animalType: AnimalType;
  severity: string;
  summary: string;
}> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: {
      parts: [
        { inlineData: { data: imageB64.split(',')[1], mimeType: 'image/jpeg' } },
        { text: 'Analyze this injured street animal. Identify the animal type (DOG, CAT, COW, or OTHER), the likely severity of injury (Low, Medium, High, Critical), and a 2-sentence summary of visible distress or wounds. Respond in valid JSON.' }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          animalType: { 
            type: Type.STRING, 
            description: 'The type of animal: DOG, CAT, COW, or OTHER.'
          },
          severity: { 
            type: Type.STRING,
            description: 'Urgency level: Low, Medium, High, or Critical.'
          },
          summary: { type: Type.STRING }
        },
        required: ['animalType', 'severity', 'summary']
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const getFirstAidAdvice = async (query: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: query,
    config: {
      systemInstruction: 'You are an emergency veterinary assistant. Provide immediate, safe first-aid advice for street animals while professional help arrives. Always prioritize safety for both the human and the animal.',
      thinkingConfig: { thinkingBudget: 32768 }
    }
  });
  return response.text;
};

export const getLocalResources = async (lat: number, lng: number) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Find 3 nearest veterinary clinics or animal NGOs near coordinates ${lat}, ${lng}. Provide names and why they are recommended.`,
    config: {
      tools: [{ googleSearch: {} }]
    }
  });
  
  return {
    text: response.text,
    sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => chunk.web).filter(Boolean) || []
  };
};

export const getAreaDescription = async (lat: number, lng: number) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `What is this area known for or any landmarks near ${lat}, ${lng}?`,
    config: {
      tools: [{ googleMaps: {} }],
      toolConfig: {
        retrievalConfig: {
          latLng: { latitude: lat, longitude: lng }
        }
      }
    }
  });
  return response.text;
};
