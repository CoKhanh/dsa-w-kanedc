import { mockBankProblems } from "@/constants/mock-data";
import { EDifficulty } from "@/types/difficulty";

export type TBankProblem = (typeof mockBankProblems)[number];

/** Maps a difficulty to its `NeonBadge` variant. */
export const DIFFICULTY_BADGE_VARIANT = {
  [EDifficulty.EASY]: "easy",
  [EDifficulty.MEDIUM]: "medium",
  [EDifficulty.HARD]: "hard",
} as const;

/** `42` → `#042`, as shown in the ID column. */
export const formatProblemId = (id: number) =>
  `#${String(id).padStart(3, "0")}`;
