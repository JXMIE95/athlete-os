export type BaselinePattern =
  | "squat"
  | "hinge"
  | "push"
  | "pull"
  | "lunge"
  | "carry"
  | "core"
  | "conditioning";

export const BASELINE_PATTERNS: BaselinePattern[] = [
  "squat",
  "hinge",
  "push",
  "pull",
  "lunge",
  "carry",
  "core",
  "conditioning",
];

export function emptyBaselineRecord(): Record<
  BaselinePattern,
  { value?: number; skipped: boolean }
> {
  return Object.fromEntries(
    BASELINE_PATTERNS.map((pattern) => [pattern, { skipped: true }])
  ) as Record<BaselinePattern, { value?: number; skipped: boolean }>;
}
