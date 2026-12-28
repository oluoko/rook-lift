export const THEME_GROUPS = {
  Checkmates: {
    mateIn1: "Mate in 1",
    mateIn2: "Mate in 2",
    mateIn3: "Mate in 3",
    mateIn4: "Mate in 4",
    backRankMate: "Back-rank mates",
    smotheredMate: "Smothered mates",
    arabianMate: "Arabian mate",
    anastasiaMate: "Anastasia's mate",
    bodenMate: "Boden's mate",
    hookMate: "Hook mate",
  },
  Tactics: {
    fork: "Forks",
    pin: "Pins",
    skewer: "Skewers",
    discoveredAttack: "Discovered attacks",
    doubleCheck: "Double checks",
    hangingPiece: "Hanging pieces",
    trappedPiece: "Trapped pieces",
    deflection: "Deflections",
    attraction: "Attractions",
    sacrifice: "Sacrifices",
    clearance: "Clearance",
    interference: "Interference",
    intermezzo: "Intermezzo",
    xRayAttack: "X-ray attacks",
    capturingDefender: "Capture the defender",
  },
  Strategy: {
    opening: "Openings",
    middlegame: "Middlegames",
    kingsideAttack: "Kingside attacks",
    queensideAttack: "Queenside attacks",
    exposedKing: "Exposed king",
    quietMove: "Quiet moves",
    defensiveMove: "Defence",
    zugzwang: "Zugzwang",
  },
  "Special moves": {
    advancedPawn: "Advanced pawns",
    promotion: "Promotions",
    underPromotion: "Underpromotions",
    enPassant: "En passant",
    castling: "Castling",
  },
  Endgames: {
    endgame: "All endgames",
    pawnEndgame: "Pawn endgames",
    knightEndgame: "Knight endgames",
    bishopEndgame: "Bishop endgames",
    rookEndgame: "Rook endgames",
    queenEndgame: "Queen endgames",
    queenRookEndgame: "Queen and rook",
  },
};

export const DIFFICULTIES = {
  easy: { label: "Easy", rating: { lt: 1200 } },
  medium: { label: "Medium", rating: { gte: 1200, lt: 1800 } },
  hard: { label: "Hard", rating: { gte: 1800 } },
};

export type Filters = { theme?: string; level?: string };

export const toQuery = (filters: Filters) =>
  new URLSearchParams(
    Object.entries(filters).filter(([, value]) => value) as [string, string][],
  ).toString();
