export type Sound =
  | "game-start"
  | "game-end"
  | "move"
  | "capture"
  | "castle"
  | "check"
  | "promote"
  | "wrong"
  | "solved";

const cache: Partial<Record<Sound, HTMLAudioElement>> = {};

export function playSound(sound: Sound) {
  const audio = (cache[sound] ??= new Audio(`/sounds/${sound}.mp3`));
  audio.currentTime = 0;
  audio.play().catch(() => {});
}

export function getMoveSound(san: string): Sound {
  if (san.includes("+") || san.includes("#")) return "check";
  if (san.includes("=")) return "promote";
  if (san.startsWith("O-O")) return "castle";
  if (san.includes("x")) return "capture";
  return "move";
}
