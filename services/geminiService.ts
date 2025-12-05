
import { GoogleGenAI } from "@google/genai";
import { RatioResult } from "../types";

const apiKey = process.env.API_KEY || '';
// Initialize safe AI client
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const getRatioInterpretation = async (ratio: RatioResult): Promise<string> => {
  if (!ai) return "API Key ontbreekt. Configureer process.env.API_KEY.";

  try {
    const prompt = `
      Je bent een financiële assistent. Geef een interpretatie van deze ratio voor een commentaar-thread:
      Ratio: ${ratio.name}
      Waarde: ${ratio.value.toFixed(2)} ${ratio.unit}
      Betekenis: ${ratio.description}
      Categorie: ${ratio.category}
      
      Richtlijnen:
      - Wees strikt zakelijk en feitelijk.
      - Gebruik maximaal 2 zinnen.
      - Maximaal 20 woorden.
      - Geef aan of dit gezond, gemiddeld of zorgelijk is.
      - Antwoord in het Nederlands.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text?.trim() || "Geen analyse beschikbaar.";
  } catch (error) {
    console.error("Fout bij AI analyse:", error);
    return "Fout bij ophalen analyse.";
  }
};
