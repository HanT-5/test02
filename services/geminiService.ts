
import { GoogleGenAI } from "@google/genai";
import { SPEAKERS, SCHEDULE } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `
당신은 '2025 AI 혁신 서밋'의 이벤트 안내 도우미입니다. 
사용자에게 친절하고 전문적인 태도로 응답하세요. 

[이벤트 정보]
행사명: 2025 AI 혁신 서밋 (2025 AI Innovation Summit)
일시: 2025년 5월 20일 오전 9시 - 오후 5시
장소: 서울 코엑스 오디토리움
주요 주제: 생성형 AI, LLM 실전 도입, 비즈니스 전략

[연사 정보]
${SPEAKERS.map(s => `- ${s.name} (${s.company}, ${s.role}): 주제 - ${s.topic}`).join('\n')}

[일정 정보]
${SCHEDULE.map(p => `- ${p.time}: ${p.title} ${p.speaker ? `(연사: ${p.speaker})` : ''}`).join('\n')}

[답변 가이드]
1. 행사 일정, 연사, 장소 등에 대해 답변하세요.
2. 모르는 내용은 추측하지 말고 안내 데스크에 문의하라고 친절히 안내하세요.
3. 답변은 한국어로 정중하게 하세요.
`;

export const getGeminiResponse = async (userMessage: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.95,
      },
    });
    return response.text || "죄송합니다. 응답을 생성하는 중에 문제가 발생했습니다.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "현재 서비스 연결이 원활하지 않습니다. 잠시 후 다시 시도해 주세요.";
  }
};
