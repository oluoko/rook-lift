export const LEVELS = {
  starter: { label: "First steps", hint: "Mostly random moves", skill: 0, go: "depth 1", randomness: 0.7 },
  novice: { label: "Novice", hint: "Blunders often", skill: 0, go: "depth 1", randomness: 0.4 },
  beginner: { label: "Beginner", hint: "Misses simple threats", skill: 1, go: "depth 2", randomness: 0.25 },
  recreational: { label: "Recreational", hint: "Some free pieces", skill: 3, go: "depth 3", randomness: 0.15 },
  casual: { label: "Casual", hint: "Occasional slips", skill: 5, go: "depth 5", randomness: 0.08 },
  club: { label: "Club", hint: "Punishes blunders", skill: 8, go: "depth 7", randomness: 0.03 },
  intermediate: { label: "Intermediate", hint: "Solid tactics", skill: 11, go: "depth 9", randomness: 0 },
  advanced: { label: "Advanced", hint: "Plans ahead", skill: 13, go: "depth 11", randomness: 0 },
  strong: { label: "Strong", hint: "Few mistakes", skill: 15, go: "depth 13", randomness: 0 },
  expert: { label: "Expert", hint: "Very demanding", skill: 17, go: "depth 15", randomness: 0 },
  master: { label: "Master", hint: "Near full strength", skill: 19, go: "depth 18", randomness: 0 },
  maximum: { label: "Maximum", hint: "Full strength", skill: 20, go: "movetime 2000", randomness: 0 },
} as const;

export type Level = keyof typeof LEVELS;
