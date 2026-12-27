const OPENINGS: [moves: string, name: string][] = [
  ["e4", "King's Pawn Opening"],
  ["e4 e5", "King's Pawn Game"],
  ["e4 e5 Nf3 Nc6 Bb5", "Ruy Lopez"],
  ["e4 e5 Nf3 Nc6 Bc4", "Italian Game"],
  ["e4 e5 Nf3 Nc6 d4", "Scotch Game"],
  ["e4 e5 Nf3 Nf6", "Petrov's Defence"],
  ["e4 e5 Nf3 d6", "Philidor Defence"],
  ["e4 e5 Bc4", "Bishop's Opening"],
  ["e4 e5 Nc3", "Vienna Game"],
  ["e4 e5 f4", "King's Gambit"],
  ["e4 c5", "Sicilian Defence"],
  ["e4 c5 c3", "Alapin Sicilian"],
  ["e4 c5 Nc3", "Closed Sicilian"],
  ["e4 e6", "French Defence"],
  ["e4 c6", "Caro-Kann Defence"],
  ["e4 d5", "Scandinavian Defence"],
  ["e4 Nf6", "Alekhine's Defence"],
  ["e4 d6", "Pirc Defence"],
  ["e4 g6", "Modern Defence"],
  ["d4", "Queen's Pawn Opening"],
  ["d4 d5", "Queen's Pawn Game"],
  ["d4 d5 c4", "Queen's Gambit"],
  ["d4 d5 c4 e6", "Queen's Gambit Declined"],
  ["d4 d5 c4 dxc4", "Queen's Gambit Accepted"],
  ["d4 d5 c4 c6", "Slav Defence"],
  ["d4 d5 Bf4", "London System"],
  ["d4 Nf6", "Indian Game"],
  ["d4 Nf6 Bf4", "London System"],
  ["d4 Nf6 c4 g6", "King's Indian Defence"],
  ["d4 Nf6 c4 g6 Nc3 d5", "Grünfeld Defence"],
  ["d4 Nf6 c4 e6 Nc3 Bb4", "Nimzo-Indian Defence"],
  ["d4 f5", "Dutch Defence"],
  ["c4", "English Opening"],
  ["Nf3", "Réti Opening"],
  ["f4", "Bird's Opening"],
  ["b3", "Nimzo-Larsen Attack"],
];

export function getOpeningName(history: string[]) {
  if (history.length === 0) return "Starting position";

  const played = `${history.join(" ")} `;
  const matches = OPENINGS.filter(([moves]) => played.startsWith(`${moves} `));
  const best = matches.sort(([a], [b]) => b.length - a.length)[0];

  return best?.[1] ?? "Uncommon opening";
}
