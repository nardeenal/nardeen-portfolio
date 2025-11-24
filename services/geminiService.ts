import { GoogleGenAI } from "@google/genai";
import { BIO } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateArtisticInsight = async (category: string, projectTitle?: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      You are the "Neural Core" of an immersive portfolio for ${BIO.name}.
      The artist is described as: "${BIO.fullDescription}".
      
      The user is looking at the "${category}" section${projectTitle ? `, specifically the project "${projectTitle}"` : ''}.
      
      Generate a short, cryptic, yet inspiring "system log" or "artistic analysis" (max 2 sentences).
      It should sound like a futuristic AI analyzing art, blending technical jargon with deep emotional insight.
      Do not be generic. Be "ether/matrix" themed.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "System Offline. Neural link unstable.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Connection to Neural Core interrupted. Data fragment lost.";
  }
};
