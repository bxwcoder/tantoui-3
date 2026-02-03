import { GoogleGenAI, Type } from "@google/genai";
import { DoctorInfo } from "../types";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY


export const fetchOnDutyDoctors = async (prefecture: string): Promise<DoctorInfo[]> => {
  const prompt = `
    ${prefecture}における本日の休日当番医情報を調査し、以下のJSON形式で返してください。
    情報は正確である必要がありますが、不明な場合は一般的な情報を元に構成してください。
    日付: ${new Date().toLocaleDateString()}
  `;

  try {
    const result = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              specialty: { type: Type.STRING },
              address: { type: Type.STRING },
              phone: { type: Type.STRING },
              hours: { type: Type.STRING },
            },
            required: ["name", "specialty", "address", "phone", "hours"],
          },
        },
      }
    });
    
    const text = result.text || "[]";
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return [];
  }
};