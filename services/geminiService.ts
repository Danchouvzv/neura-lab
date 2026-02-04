
import { GoogleGenAI, Type } from "@google/genai";
import { Language } from "../types";

const apiKey = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

export async function getMentorAdvice(missionTitle: string, missionDescription: string, currentCode: string[], lang: Language) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are Bimka, a friendly robot mentor for kids. 
      The child is stuck on a coding mission: "${missionTitle}". 
      Objective: ${missionDescription}.
      The child's current command sequence is: ${currentCode.join(" -> ")}.
      
      Give a very short, encouraging hint in ${lang === 'ru' ? 'Russian' : 'English'}. Use emojis. Keep it fun and simple.`,
      config: {
        temperature: 0.8,
      }
    });
    return response.text || (lang === 'ru' ? "Давай попробуем еще раз! У тебя получится! 🤖✨" : "Let's try again! You can do it! 🤖✨");
  } catch (error) {
    console.error("Gemini Error:", error);
    return lang === 'ru' ? "Ой, мои нейросети немного заискрились. Попробуй обдумать план еще раз! ⚡" : "Oops, my circuits are sparking! Try to rethink your plan! ⚡";
  }
}

export async function getEngineeringReview(title: string, content: string, lang: Language) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a Lead Engineer at Neura Lab. Review this child's engineering diary entry.
      Title: ${title}
      Notes: ${content}
      
      Provide constructive, inspiring feedback in ${lang === 'ru' ? 'Russian' : 'English'}. Help them feel like a real inventor. 
      Mention one thing they did well and one professional term they might like (e.g., 'iterative design', 'prototype').
      Format as a friendly short letter.`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text || (lang === 'ru' ? "Прекрасная работа, инженер! Твой подход впечатляет." : "Great work, engineer! Your approach is impressive.");
  } catch (error) {
    console.error("Gemini Error:", error);
    return lang === 'ru' ? "Запись сохранена! Продолжай в том же духе!" : "Log saved! Keep it up!";
  }
}
