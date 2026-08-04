import type { CompactExerciseInput } from "../../../../types/masterExercise";

export type Batch2ValidationResult = {
  valid: boolean;
  errors: string[];
};

const ALLOWED_SUBS = new Set([
  "Squat",
  "Front Squat",
  "Back Squat",
  "Goblet",
  "Split Squat",
  "ATG Split Squat",
  "Lunge",
  "Step Up",
  "Single Leg",
  "Deadlift",
  "Trap Bar",
  "Romanian Deadlift",
  "Good Morning",
  "Hip Thrust",
  "Nordic",
  "Glute Bridge",
  "Push",
  "Pull",
  "Grip",
  "Shoulders",
  "Rotator Cuff",
  "Neck",
]);

const INTENT_BY_PATTERN: Record<string, string[]> = {
  squat: ["develop_lower_force", "build_muscle"],
  hinge: ["develop_lower_force", "build_muscle"],
  lunge: ["develop_lower_force", "build_muscle"],
  step: ["develop_lower_force", "build_muscle"],
  push: ["develop_upper_force", "build_muscle"],
  pull: ["develop_upper_force", "build_muscle"],
  carry: ["develop_lower_force", "develop_capacity"],
  rotate: ["develop_capacity", "restore_recovery"],
};

export function validateBatch2Catalog(
  exercises: CompactExerciseInput[]
): Batch2ValidationResult {
  const errors: string[] = [];

  if (exercises.length !== 150) {
    errors.push(`Batch 2 count ${exercises.length} — target is exactly 150`);
  }

  const ids = new Set<string>();
  for (const ex of exercises) {
    if (ids.has(ex.id)) errors.push(`Duplicate id: ${ex.id}`);
    ids.add(ex.id);

    if (!ALLOWED_SUBS.has(ex.subcategory)) {
      errors.push(`${ex.id}: invalid subcategory ${ex.subcategory}`);
    }
    if (ex.progressions.length < 1) errors.push(`${ex.id}: missing progression`);
    if (ex.regressions.length < 1) errors.push(`${ex.id}: missing regression`);
    if (ex.alternatives.length < 2) errors.push(`${ex.id}: requires 2+ alternatives`);
    if (!ex.prerequisites?.length) errors.push(`${ex.id}: missing prerequisites`);
    if (!ex.coachingCues?.length) errors.push(`${ex.id}: missing coaching cues`);
    if (!ex.commonMistakes?.length) errors.push(`${ex.id}: missing common mistakes`);
    if (!ex.contraindications.length) errors.push(`${ex.id}: missing contraindications`);
    if (!ex.painModifiers?.some((p) => p.swapTo)) {
      errors.push(`${ex.id}: missing pain substitution`);
    }
    if (!ex.loadModifiers?.some((m) => /no |substitut|dumbbell|kettlebell|use /i.test(m))) {
      errors.push(`${ex.id}: missing equipment substitution`);
    }
  }

  return { valid: errors.length === 0, errors };
}

export function validateBatch2GraphLinks(
  batch: CompactExerciseInput[],
  allIds: Set<string>
): Batch2ValidationResult {
  const errors: string[] = [];
  for (const ex of batch) {
    for (const link of [...ex.progressions, ...ex.regressions, ...ex.alternatives]) {
      if (!allIds.has(link)) {
        errors.push(`${ex.id}: unresolved link → ${link}`);
      }
    }
  }
  return { valid: errors.length === 0, errors };
}
