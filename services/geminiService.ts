
import { GoogleGenAI, Type } from "@google/genai";
import { DayEntry, AIInsight } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getMoodInsights = async (entries: DayEntry[]): Promise<AIInsight> => {
  if (entries.length === 0) {
    return {
      summary: "Start tracking your days to get AI insights!",
      suggestion: "Try logging your first mood today.",
      trend: "Neutral"
    };
  }

  const moodContext = entries
    .slice(-7) // Last 7 entries
    .map(e => `Date: ${e.date}, Mood: ${e.mood}, Activities: ${e.activities.join(', ')}, Note: ${e.note}`)
    .join('\n');

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the following daily entries for a user's mood and activities tracker. Provide a summary of their week, suggestions for improvement or maintenance of well-being, and a general trend description. Context:\n${moodContext}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: "A concise summary of the user's emotional state and activities." },
            suggestion: { type: Type.STRING, description: "Actionable advice based on the entries." },
            trend: { type: Type.STRING, description: "Overall trend: Improving, Declining, or Stable." },
          },
          required: ["summary", "suggestion", "trend"],
        },
      },
    });

    return JSON.parse(response.text || '{}') as AIInsight;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      summary: "Unable to process insights at this time.",
      suggestion: "Keep tracking your daily routine!",
      trend: "Unknown"
    };
  }
};
