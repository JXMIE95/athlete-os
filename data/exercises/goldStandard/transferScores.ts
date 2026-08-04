import { GOLD_STANDARD_IDS } from "./ids";

/** Rank-based transfer recalibration — gold tier only (95 → 75) */
export const GOLD_TRANSFER_SCORES: Record<string, number> = Object.fromEntries(
  GOLD_STANDARD_IDS.map((id, i) => [id, Math.round(95 - i * 0.2)])
);
