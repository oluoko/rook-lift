export const STARTER_LINES: [color: "w" | "b", name: string, moves: string][] =
  [
    // =========================================================================
    // WHITE REPERTOIRE: 1. e4 OPEN GAMES (1. e4 e5)
    // =========================================================================
    [
      "w",
      "Italian: Giuoco Piano Main Line",
      "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6",
    ],
    [
      "w",
      "Italian: Giuoco Pianissimo (a4)",
      "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 a6 a4 d6 O-O Ba7",
    ],
    [
      "w",
      "Italian: Evans Gambit",
      "e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O",
    ],
    [
      "w",
      "Italian: Two Knights Modern (d3)",
      "e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O O-O Re1 d6 c3",
    ],
    [
      "w",
      "Italian: Two Knights (Ng5)",
      "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6",
    ],
    [
      "w",
      "Italian: Fried Liver Attack",
      "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+",
    ],
    [
      "w",
      "Italian: Hungarian Defense",
      "e4 e5 Nf3 Nc6 Bc4 Be7 d4 d6 dxe5 dxe5 Qxd8+ Bxd8",
    ],
    [
      "w",
      "Ruy Lopez: Morphy Defense (Closed)",
      "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3",
    ],
    [
      "w",
      "Ruy Lopez: Exchange Variation",
      "e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O f6 d4 exd4 Nxd4",
    ],
    [
      "w",
      "Ruy Lopez: Open Variation",
      "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 b5 Bb3 d5 dxe5 Be6",
    ],
    [
      "w",
      "Ruy Lopez: Berlin Defense (Anti-Berlin d3)",
      "e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O",
    ],
    [
      "w",
      "Ruy Lopez: Schliemann / Jaenisch Gambit",
      "e4 e5 Nf3 Nc6 Bb5 f5 Nc3 fxe4 Nxe4 d5 Nxe5 dxe4 Nxc6 Qd5",
    ],
    [
      "w",
      "Ruy Lopez: Steinitz Deferred",
      "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 c3 Bd7 d4 Nf6 O-O Be7 Re1",
    ],
    [
      "w",
      "Scotch Game: Classical (4...Bc5)",
      "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4",
    ],
    [
      "w",
      "Scotch Game: Schmidt (4...Nf6)",
      "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5",
    ],
    [
      "w",
      "Scotch Gambit",
      "e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5 c3 Nf6 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2",
    ],
    [
      "w",
      "Four Knights: Spanish",
      "e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3 bxc3",
    ],
    [
      "w",
      "Four Knights: Scotch",
      "e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5 exd5 cxd5 O-O O-O",
    ],
    [
      "w",
      "Vienna Game: Falkbeer / Max Lange",
      "e4 e5 Nc3 Nf6 Bc4 Nc6 d3 Bb4 Nge2 d5 exd5 Nxd5 O-O",
    ],
    [
      "w",
      "Vienna Gambit",
      "e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Bg4 Qe2 Nxc3 bxc3",
    ],
    [
      "w",
      "King's Gambit Accepted: Kieseritzky",
      "e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6 d4 d6 Nd3 Nxe4 Bxf4",
    ],
    [
      "w",
      "King's Gambit Declined: Falkbeer Countergambit",
      "e4 e5 f4 d5 exd5 e4 d3 Nf6 dxe4 Nxe4 Nf3 Bc5 Qe2 Bf5",
    ],
    [
      "w",
      "Bishop's Opening: Urusov Gambit",
      "e4 e5 Bc4 Nf6 d4 exd4 Nf3 Nxe4 Qxd4 Nf6 Bg5 Be7 Nc3 Nc6 Qh4",
    ],
    [
      "w",
      "Petroff's Defense: Classical",
      "e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O O-O c4",
    ],
    [
      "w",
      "Petroff's Defense: Modern (3. d4)",
      "e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Nd7 Nxd7 Bxd7 O-O Bd6 c4",
    ],
    [
      "w",
      "Philidor Defense: Hanham Variation",
      "e4 e5 Nf3 d6 d4 Nd7 Bc4 c6 O-O Be7 a4 Ngf6 Nc3 O-O",
    ],
    [
      "w",
      "Philidor Defense: Exchange",
      "e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 Bf4 O-O Qd2",
    ],

    // =========================================================================
    // WHITE REPERTOIRE: 1. e4 SEMI-OPEN GAMES
    // =========================================================================
    // --- Sicilian Defense (1...c5) ---
    [
      "w",
      "Sicilian: Open Najdorf (6. Be3)",
      "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6 f3",
    ],
    [
      "w",
      "Sicilian: Open Najdorf (6. Bg5)",
      "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 Be7 Qf3",
    ],
    [
      "w",
      "Sicilian: Open Dragon (Yugoslav Attack)",
      "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4",
    ],
    [
      "w",
      "Sicilian: Open Classical (Richter-Rauzer)",
      "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Bg5 e6 Qd2 a6 O-O-O",
    ],
    [
      "w",
      "Sicilian: Open Scheveningen (Keres Attack)",
      "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 g4 h6 h4 Nc6 Rg1",
    ],
    [
      "w",
      "Sicilian: Open Sveshnikov",
      "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Nd5",
    ],
    [
      "w",
      "Sicilian: Open Taimanov",
      "e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be3 a6 Qd2 Nf6 O-O-O",
    ],
    [
      "w",
      "Sicilian: Open Kan (Maroczy Bind)",
      "e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 c4 Nf6 Nc3 Bb4 Bd3 Nc6 Nxc6 dxc6",
    ],
    [
      "w",
      "Sicilian: Alapin (2...d5)",
      "e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 Bg4 Be2 e6 O-O Nc6",
    ],
    [
      "w",
      "Sicilian: Alapin (2...Nf6)",
      "e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4 Nb6 Bb5",
    ],
    [
      "w",
      "Sicilian: Closed (Grand Prix Attack)",
      "e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7 Bb5 Nd4 O-O Nxb5 Nxb5",
    ],
    [
      "w",
      "Sicilian: Rossolimo (2...Nc6 3. Bb5)",
      "e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 d3 Bg7 h3 Nf6 Nc3",
    ],
    [
      "w",
      "Sicilian: Moscow (2...d6 3. Bb5+)",
      "e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nc6 c3 Nf6 d4",
    ],
    [
      "w",
      "Sicilian: Smith-Morra Gambit",
      "e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O Nf6 Qe2",
    ],
    [
      "w",
      "Sicilian: Wing Gambit",
      "e4 c5 b4 cxb4 a3 d5 exd5 Qxd5 Nf3 e5 axb4 Bxb4 c3",
    ],

    // --- French Defense (1...e6) ---
    [
      "w",
      "French: Advance Main Line",
      "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 c4 Nbd2 Na5",
    ],
    [
      "w",
      "French: Tarrasch (3...c5)",
      "e4 e6 d4 d5 Nd2 c5 exd5 exd5 Ngf3 Nc6 Bb5 Bd6 O-O Nge7",
    ],
    [
      "w",
      "French: Tarrasch (3...Nf6)",
      "e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7 Bd3 c5 c3 Nc6 Ne2 cxd4 cxd4",
    ],
    [
      "w",
      "French: Classical (Steinitz)",
      "e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3",
    ],
    [
      "w",
      "French: Winawer (4. e5)",
      "e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4",
    ],
    [
      "w",
      "French: Exchange Variation",
      "e4 e6 d4 d5 exd5 exd5 Nf3 Nf6 Bd3 Bd6 O-O O-O Bg5",
    ],

    // --- Caro-Kann Defense (1...c6) ---
    [
      "w",
      "Caro-Kann: Advance (Short Variation)",
      "e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 cxd4 Nxd4 Ne7",
    ],
    [
      "w",
      "Caro-Kann: Advance (Tal Variation)",
      "e4 c6 d4 d5 e5 Bf5 h4 h5 c4 e6 Nc3 Ne7 Nge2",
    ],
    [
      "w",
      "Caro-Kann: Classical",
      "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7",
    ],
    [
      "w",
      "Caro-Kann: Exchange (Panov-Botvinnik)",
      "e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 Nc6 Nf3 Bg4 cxd5 Nxd5",
    ],
    [
      "w",
      "Caro-Kann: Fantasy Variation",
      "e4 c6 d4 d5 f3 dxe4 fxe4 e5 Nf3 exd4 Bc4",
    ],
    [
      "w",
      "Caro-Kann: Two Knights Attack",
      "e4 c6 Nf3 d5 Nc3 Bg4 h3 Bxf3 Qxf3 e6 d3 Nf6 Bd2",
    ],

    // --- Other 1. e4 Defenses ---
    [
      "w",
      "Scandinavian: 2...Qxd5 Main Line",
      "e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2",
    ],
    [
      "w",
      "Scandinavian: 2...Nf6 Modern",
      "e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 Be2 Bg7 O-O O-O c4 Nb6",
    ],
    [
      "w",
      "Pirc Defense: Austrian Attack",
      "e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 O-O Bd3 Nc6 O-O",
    ],
    [
      "w",
      "Pirc Defense: Classical",
      "e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O Bg4 Be3 Nc6",
    ],
    [
      "w",
      "Modern Defense: Standard",
      "e4 g6 d4 Bg7 Nc3 d6 Be3 a6 Qd2 b5 f3 Nd7 O-O-O",
    ],
    [
      "w",
      "Alekhine's Defense: Four Pawns Attack",
      "e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 dxe5 fxe5 Nc6 Be3",
    ],
    [
      "w",
      "Alekhine's Defense: Modern",
      "e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O Be7 c4 Nb6",
    ],
    ["w", "Owen's Defense", "e4 b6 d4 Bb7 Bd3 e6 Nf3 c5 c3 Nf6 Qe2 Be7 O-O"],

    // =========================================================================
    // WHITE REPERTOIRE: 1. d4, 1. c4, AND FLANK OPENINGS
    // =========================================================================
    [
      "w",
      "Queen's Gambit: QGD Exchange",
      "d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3",
    ],
    [
      "w",
      "Queen's Gambit: QGD Bg5 Main Line",
      "d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6",
    ],
    [
      "w",
      "Queen's Gambit: QGA Main Line",
      "d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6 Qe2 b5 Bb3",
    ],
    [
      "w",
      "Queen's Gambit: Slav Main Line",
      "d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4 O-O",
    ],
    [
      "w",
      "Queen's Gambit: Semi-Slav (Meran)",
      "d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3 dxc4 Bxc4 b5 Bd3",
    ],
    [
      "w",
      "Catalan: Open Main Line",
      "d4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 Be7 O-O O-O Qc2 a6 Qxc4",
    ],
    [
      "w",
      "Catalan: Closed Main Line",
      "d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O dxc4 Qc2 b5",
    ],
    [
      "w",
      "Nimzo-Indian: Rubinstein (4. e3)",
      "d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O Nc6",
    ],
    [
      "w",
      "Nimzo-Indian: Classical (4. Qc2)",
      "d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 b6 Bg5 Bb7",
    ],
    [
      "w",
      "Queen's Indian Defense: Fianchetto",
      "d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 b3 Bb4+ Bd2 Be7 Bg2 c6",
    ],
    [
      "w",
      "King's Indian: Classical (Mar del Plata)",
      "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7",
    ],
    [
      "w",
      "King's Indian: Saemisch",
      "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 e5 d5 Nh5 Qd2",
    ],
    [
      "w",
      "Grunfeld Defense: Exchange Main Line",
      "d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2",
    ],
    [
      "w",
      "Benoni: Modern Main Line",
      "d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 Nf3 Bg7 Be2 O-O",
    ],
    [
      "w",
      "Dutch Defense: Leningrad",
      "d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 Qe8",
    ],
    [
      "w",
      "London System: Standard Setup",
      "d4 d5 Nf3 Nf6 Bf4 e6 e3 c5 c3 Nc6 Nbd2 Bd6 Bg3 O-O Bd3",
    ],
    [
      "w",
      "Jobava London System",
      "d4 d5 Nc3 Nf6 Bf4 c5 e3 cxd4 exd4 a6 Nf3 Nc6 Ne5",
    ],
    [
      "w",
      "Trompowsky Attack",
      "d4 Nf6 Bg5 Ne4 Bf4 c5 f3 Qa5+ c3 Nf6 d5 Qb6 Bc1",
    ],
    [
      "w",
      "English Opening: Symmetrical",
      "c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 Nf6 O-O O-O d4 cxd4 Nxd4",
    ],
    [
      "w",
      "English Opening: Reversed Sicilian",
      "c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2 Nb6 O-O Be7",
    ],
    [
      "w",
      "Reti Opening: King's Indian Attack",
      "Nf3 d5 g3 Nf6 Bg2 c6 O-O Bg4 d3 Nbd7 Nbd2 e5 e4",
    ],
    // =========================================================================
    // BLACK REPERTOIRE: AGAINST 1. e4
    // =========================================================================
    // --- Caro-Kann Defense (1...c6) ---
    [
      "b",
      "Caro-Kann: Classical Main Line",
      "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7 h5 Bh7",
    ],
    [
      "b",
      "Caro-Kann: Advance (3...Bf5)",
      "e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 cxd4 Nxd4 Ne7 O-O Nbc6",
    ],
    [
      "b",
      "Caro-Kann: Advance (3...c5 Botvinnik-Carls)",
      "e4 c6 d4 d5 e5 c5 dxc5 e6 Nf3 Bxc5 Bd3 Ne7 O-O Ng6",
    ],
    [
      "b",
      "Caro-Kann: Exchange Variation",
      "e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4 Qb3 Qd7",
    ],
    [
      "b",
      "Caro-Kann: Tartakower (4...Nf6 5. Nxf6+ exf6)",
      "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Nxf6+ exf6 c3 Bd6 Bd3 O-O",
    ],
    [
      "b",
      "Caro-Kann: Karpov Variation (4...Nd7)",
      "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Ng5 Ngf6 Bd3 e6 N1f3 Bd6",
    ],
    // --- Sicilian Defense (1...c5) ---
    [
      "b",
      "Sicilian: Najdorf (6. Be3 e5)",
      "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6 f3 Be7 Qd2 O-O",
    ],
    [
      "b",
      "Sicilian: Najdorf (6. Bg5 e6)",
      "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 Be7 Qf3 Qc7 O-O-O Nbd7",
    ],
    [
      "b",
      "Sicilian: Dragon Main Line",
      "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Bd7",
    ],
    [
      "b",
      "Sicilian: Accelerated Dragon",
      "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Nf6 Nc3 d6 Be2 Nxd4 Qxd4 Bg7",
    ],
    [
      "b",
      "Sicilian: Sveshnikov Main Line",
      "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Nd5 Be7",
    ],
    [
      "b",
      "Sicilian: Taimanov Main Line",
      "e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7 Be2 a6 O-O Nf6 Be3 Bb4",
    ],
    [
      "b",
      "Sicilian: Kan Main Line",
      "e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Bd3 Bc5 Nb3 Ba7 O-O Nc6 Nc3 Nge7",
    ],
    [
      "b",
      "Sicilian: Against Alapin (2...Nf6)",
      "e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4 Nb6 Bb3 dxe5",
    ],
    [
      "b",
      "Sicilian: Against Closed / Grand Prix",
      "e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7 Bb5 Nd4 O-O Nxb5 Nxb5 d5 d3 a6 Nc3",
    ],
    // --- French Defense (1...e6) ---
    [
      "b",
      "French: Winawer Poisoned Pawn",
      "e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 Qc7 Qxg7 Rg8 Qxh7 cxd4",
    ],
    [
      "b",
      "French: Classical Burn Variation",
      "e4 e6 d4 d5 Nc3 Nf6 Bg5 dxe4 Nxe4 Be7 Bxf6 gxf6 Nf3 b6",
    ],
    [
      "b",
      "French: Advance (5...Qb6)",
      "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 Nh6 b4 cxd4 cxd4 Nf5 Bb2",
    ],
    [
      "b",
      "French: Rubinstein Variation",
      "e4 e6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Nf3 Ngf6 Nxf6+ Nxf6 Bd3 c5",
    ],
    // --- 1...e5 Responses ---
    [
      "b",
      "Against Italian: Giuoco Piano",
      "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6 a4 Ba7 Re1 O-O h3",
    ],
    [
      "b",
      "Against Italian: Two Knights (4. Ng5 d5)",
      "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4",
    ],
    [
      "b",
      "Against Ruy Lopez: Chigorin Closed",
      "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5 Bc2 c5",
    ],
    [
      "b",
      "Against Ruy Lopez: Berlin Endgame",
      "e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8",
    ],
    [
      "b",
      "Against Ruy Lopez: Marshall Attack",
      "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5 exd5 Nxd5 Nxe5",
    ],
    [
      "b",
      "Against Scotch: 4...Bc5",
      "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4 Ne5 Be2 Qg6 O-O",
    ],
    [
      "b",
      "Petroff's Defense: 5. Nc3 Setup",
      "e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7 Be3 O-O Qd2 Nd7 O-O-O",
    ],
    // --- Other 1. e4 Defenses ---
    [
      "b",
      "Scandinavian: 3...Qd6",
      "e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Nf3 c6 Ne5 Nbd7 Nc4 Qc7 Qf3 Nb6",
    ],
    [
      "b",
      "Pirc Defense: Classical Setup",
      "e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O c6 a4 Nbd7 Re1 e5",
    ],
    [
      "b",
      "Alekhine's Defense: Four Pawns",
      "e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 dxe5 fxe5 Nc6 Be3 Bf5 Nc3 e6",
    ],
    // =========================================================================
    // BLACK REPERTOIRE: AGAINST 1. d4, 1. c4, AND 1. Nf3
    // =========================================================================
    [
      "b",
      "Queen's Gambit Declined: Orthodox",
      "d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6 Bd3 dxc4 Bxc4 Nd5",
    ],
    [
      "b",
      "Queen's Gambit Declined: Ragozin",
      "d4 d5 c4 e6 Nc3 Nf6 Nf3 Bb4 cxd5 exd5 Bg5 h6 Bh4 c5 e3 Nc6",
    ],
    [
      "b",
      "Queen's Gambit Declined: Vienna",
      "d4 d5 c4 e6 Nc3 Nf6 Nf3 dxc4 e4 Bb4 Bg5 c5 Bxc4 cxd4 Nxd4",
    ],
    [
      "b",
      "Slav Defense: Main Line",
      "d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 Ne5 Nbd7 Nxc4 Qc7 g3 e5",
    ],
    [
      "b",
      "Semi-Slav: Anti-Moscow / Botvinnik",
      "d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 h6 Bh4 dxc4 e4 g5 Bg3 b5",
    ],
    [
      "b",
      "Nimzo-Indian: Hubner Variation",
      "d4 Nf6 c4 e6 Nc3 Bb4 e3 c5 Bd3 Nc6 Nf3 Bxc3+ bxc3 d6 e4 e5",
    ],
    [
      "b",
      "Nimzo-Indian: Against 4. Qc2",
      "d4 Nf6 c4 e6 Nc3 Bb4 Qc2 c5 dxc5 O-O a3 Bxc5 Nf3 Nc6 Bg5",
    ],
    [
      "b",
      "King's Indian: Mar del Plata",
      "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7",
    ],
    [
      "b",
      "King's Indian: Against Fianchetto",
      "d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nc6 Nc3 a6 d5 Na5",
    ],
    [
      "b",
      "Grunfeld Defense: Russian System",
      "d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4 Bg4 Be3 Nfd7",
    ],
    [
      "b",
      "Grunfeld Defense: Exchange (7. Bc4)",
      "d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 Be3 O-O",
    ],
    [
      "b",
      "Modern Benoni: Classical",
      "d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 Nf3 Bg7 h3 O-O Bd3 b5",
    ],
    [
      "b",
      "Benko Gambit: Accepted",
      "d4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 g6 Nc3 Bxa6 e4 Bxf1 Kxf1 d6",
    ],
    [
      "b",
      "Dutch Defense: Stonewall",
      "d4 f5 g3 Nf6 Bg2 e6 Nf3 d5 O-O Bd6 c4 c6 b3 Qe7 Bb2 O-O",
    ],
    [
      "b",
      "Against London System: 2...c5 Setup",
      "d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 Qb6 Qb3 c4 Qc2 g6 e4",
    ],
    [
      "b",
      "Against London System: King's Indian Setup",
      "d4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O Be2 d6 h3 Nbd7 O-O Qe8 c4 e5",
    ],
    [
      "b",
      "Against English: Reverse Sicilian (1...e5)",
      "c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2 Nb6 Nf3 Nc6 O-O Be7 a3 O-O",
    ],
    [
      "b",
      "Against English: Symmetrical Hedgehog",
      "c4 c5 Nf3 Nf6 Nc3 e6 g3 b6 Bg2 Bb7 O-O Be7 d4 cxd4 Qxd4 d6 Rd1 a6",
    ],
    [
      "b",
      "Against Reti: 1...d5 2...c6 Solid Setup",
      "Nf3 d5 g3 Nf6 Bg2 c6 O-O Bg4 d3 Nbd7 Nbd2 e5 e4 Bd6",
    ],
  ];
