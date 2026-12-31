/*
 * Match picks for the homepage guessing game: every 25th fixture of the 380 in
 * touchlineConfirmation.json (starting at index 12), dealt into three rounds of five.
 * Selected by position, not by result. tests/demos-data.test.cjs checks them against the source.
 */
export type Outcome = "H" | "D" | "A";

export type GameMatch = {
  index: number;
  date: string;
  home: string;
  away: string;
  result: Outcome;
  /* Model probabilities: home win, draw, away win */
  probs: [number, number, number];
};

export const GAME_ROUNDS: GameMatch[][] = [
  [
    { index: 12, date: "2025-08-23", home: "Arsenal", away: "Leeds", result: "H", probs: [0.6914, 0.1937, 0.115] },
    { index: 87, date: "2025-10-26", home: "Aston Villa", away: "Man City", result: "H", probs: [0.2666, 0.256, 0.4774] },
    { index: 162, date: "2025-12-20", home: "Everton", away: "Arsenal", result: "A", probs: [0.2892, 0.2813, 0.4295] },
    { index: 237, date: "2026-02-01", home: "Nottm Forest", away: "Crystal Palace", result: "D", probs: [0.524, 0.2546, 0.2213] },
    { index: 312, date: "2026-04-11", home: "Burnley", away: "Brighton", result: "A", probs: [0.3215, 0.2638, 0.4147] },
  ],
  [
    { index: 37, date: "2025-09-13", home: "West Ham", away: "Tottenham", result: "A", probs: [0.5157, 0.241, 0.2433] },
    { index: 112, date: "2025-11-22", home: "Burnley", away: "Chelsea", result: "A", probs: [0.268, 0.2476, 0.4843] },
    { index: 187, date: "2026-01-01", home: "Crystal Palace", away: "Fulham", result: "D", probs: [0.3482, 0.2711, 0.3808] },
    { index: 262, date: "2026-02-21", home: "Brentford", away: "Brighton", result: "A", probs: [0.5993, 0.2222, 0.1785] },
    { index: 337, date: "2026-04-25", home: "Wolves", away: "Tottenham", result: "A", probs: [0.4692, 0.2645, 0.2662] },
  ],
  [
    { index: 62, date: "2025-10-04", home: "Chelsea", away: "Liverpool", result: "H", probs: [0.467, 0.2489, 0.2841] },
    { index: 137, date: "2025-12-03", home: "Liverpool", away: "Sunderland", result: "D", probs: [0.3818, 0.2735, 0.3447] },
    { index: 212, date: "2026-01-17", home: "Liverpool", away: "Burnley", result: "D", probs: [0.6124, 0.222, 0.1656] },
    { index: 287, date: "2026-03-04", home: "Fulham", away: "West Ham", result: "A", probs: [0.4624, 0.259, 0.2786] },
    { index: 362, date: "2026-05-17", home: "Everton", away: "Sunderland", result: "A", probs: [0.5307, 0.2387, 0.2306] },
  ],
];
