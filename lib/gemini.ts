import "server-only";
import { GoogleGenAI } from "@google/genai";
import { env } from "@/env";

export const MODEL = process.env.GEMINI_MODEL ?? "gemini-3.8-flash";

const COACH = `You are a friendly chess coach for club players.
Use only the facts provided. Never invent moves, variations, evaluations or statistics.
Before mentioning a piece, check that the facts place it on that square.
Explain the idea in plain English: plans, threats, development, king safety.
If the facts do not show why something is true, say so briefly instead of guessing.
Answer in at most 100 words, with no headings or lists.`;

export async function askCoach(facts: string) {
  const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });

  const interaction = await ai.interactions.create({
    model: MODEL,
    system_instruction: COACH,
    input: facts,
    generation_config: { thinking_level: "low" },
    store: false,
  });

  return interaction.output_text?.trim();
}
