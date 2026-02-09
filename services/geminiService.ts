
import { GoogleGenAI, Type } from "@google/genai";
import { RoomAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeRoomImage = async (base64Image: string): Promise<RoomAnalysis> => {
  const model = 'gemini-3-pro-preview';
  
  const prompt = `請分析這張房間照片，尋找收納和斷捨離的機會。
  請辨別房間類型，估計混亂程度分數（1-10，10 分為最混亂），提供簡短摘要，
  並列出具體且可執行的建議，分類為「斷捨離」(declutter)、「收納整理」(organize) 或「美學佈置」(aesthetic)。
  同時請辨別哪些物品可能適合捐贈。
  重要：請務必使用繁體中文 (Traditional Chinese) 進行回覆。`;

  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image,
          },
        },
        { text: prompt },
      ],
    },
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          roomType: { type: Type.STRING },
          clutterScore: { type: Type.NUMBER },
          summary: { type: Type.STRING },
          suggestions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                category: { type: Type.STRING, enum: ['declutter', 'organize', 'aesthetic'] },
              },
              required: ['title', 'description', 'category'],
            },
          },
          donations: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: ['roomType', 'clutterScore', 'summary', 'suggestions', 'donations'],
      },
    },
  });

  const text = response.text || '{}';
  return JSON.parse(text) as RoomAnalysis;
};

export const startChat = (systemInstruction: string) => {
  return ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: systemInstruction + " 請務必全程使用繁體中文回覆。",
    },
  });
};
