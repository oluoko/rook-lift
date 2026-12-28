import "server-only";
import { GoogleGenAI } from "@google/genai";

export const MODEL = process.env.GEMINI_MODEL ?? "gemini-3.8-flash";

const COACH = `You are a friendly chess coach for club players.
Use only the facts provided. Never invent moves, variations, evaluations or statistics.
Before mentioning a piece, check that the facts place it on that square.
Explain the idea in plain English: plans, threats, development, king safety.
If the facts do not show why something is true, say so briefly instead of guessing.
Keep to the length asked for, with no headings or lists.`;

export async function askCoach(facts: string, schema?: object) {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const interaction = await ai.interactions.create({
    model: MODEL,
    system_instruction: COACH,
    input: facts,
    generation_config: { thinking_level: "low" },
    store: false,
    ...(schema && {
      response_format: {
        type: "text" as const,
        mime_type: "application/json" as const,
        schema,
      },
    }),
  });

  return interaction.output_text?.trim();
}
