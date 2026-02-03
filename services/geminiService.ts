import { GoogleGenAI, Type } from "@google/genai";
import { DoctorInfo } from "../types";

// Initialize the API client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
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
};

export const fetchOnDutyDoctors = async (prefecture: string): Promise<DoctorInfo[]> => {
  const prompt = `
    ${prefecture}における本日の休日当番医情報を調査し、JSON形式で返してください。
    
    リアルタイムな検索ツールは使用せず、デモンストレーションとして、
    ${prefecture}内に存在しそうな架空、または一般的な当番医のリストを3〜5件生成してください。
    
    各項目は以下の情報を含めてください：
    - クリニック名 (name)
    - 診療科目 (specialty): 内科, 小児科, 外科など
    - 住所 (address): ${prefecture}内のそれらしい住所
    - 電話番号 (phone): 市外局番を含む電話番号
    - 診療時間 (hours): 例: "9:00-17:00"
  `;

  try {
    const result = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const text = result.text;
    if (!text) return [];
    
    return JSON.parse(text) as DoctorInfo[];
  } catch (error) {
    console.error("Gemini API Error:", error);
    return [];
  }
};
