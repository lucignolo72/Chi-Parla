
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getDeepDive = async (quoteText: string, author: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Spiega brevemente il significato e l'importanza stilistica di questa citazione di ${author}: "${quoteText}". Rivolgiti a uno studente di scuola superiore italiana. Sii conciso ma profondo.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Spiacente, non è stato possibile generare l'approfondimento al momento.";
  }
};
