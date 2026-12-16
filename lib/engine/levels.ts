export const LEVELS = {
  novice: { label: "Novice", skill: 0, go: "depth 1" },
  beginner: { label: "Beginner", skill: 2, go: "depth 2" },
  recreational: { label: "Recreational", skill: 4, go: "depth 4" },
  casual: { label: "Casual", skill: 6, go: "depth 6" },
  club: { label: "Club", skill: 9, go: "depth 8" },
  intermediate: { label: "Intermediate", skill: 11, go: "depth 10" },
  advanced: { label: "Advanced", skill: 13, go: "depth 12" },
  strong: { label: "Strong", skill: 15, go: "depth 14" },
  expert: { label: "Expert", skill: 17, go: "depth 16" },
  master: { label: "Master", skill: 19, go: "depth 18" },
  maximum: { label: "Maximum", skill: 20, go: "movetime 1500" },
} as const;

export type Level = keyof typeof LEVELS;
