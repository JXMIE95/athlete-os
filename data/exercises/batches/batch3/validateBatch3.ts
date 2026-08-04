import type { CompactExerciseInput } from "../../../../types/masterExercise";

export type Batch3ValidationResult = {
  valid: boolean;
  errors: string[];
};

const ALLOWED_SUBS = new Set([
  "Olympic Lifting",
  "Medicine Ball",
  "Throws",
  "Plyometrics",
  "Jumping",
  "Landing",
  "Bounding",
  "Acceleration",
  "Sprint Drills",
  "Top Speed",
  "Change of Direction",
  "Agility",
  "Running Mechanics",
  "Athletic Coordination",
]);

export function validateBatch3Catalog(
  exercises: CompactExerciseInput[]
): Batch3ValidationResult {
  const errors: string[] = [];

  if (exercises.length < 100 || exercises.length > 120) {
    errors.push(`Batch 3 count ${exercises.length} outside target 100–120`);
  }

  const ids = new Set<string>();
  for (const ex of exercises) {
    if (ids.has(ex.id)) errors.push(`Duplicate id: ${ex.id}`);
    ids.add(ex.id);

    if (!ALLOWED_SUBS.has(ex.subcategory)) {
      errors.push(`${ex.id}: invalid subcategory ${ex.subcategory}`);
    }
    if (ex.progressions.length < 1) errors.push(`${ex.id}: missing teaching progression`);
    if (ex.regressions.length < 1) errors.push(`${ex.id}: missing regression ladder`);
    if (ex.alternatives.length < 2) errors.push(`${ex.id}: requires 2+ alternatives`);
    if (!ex.prerequisites?.length) errors.push(`${ex.id}: missing prerequisites`);
    if (!ex.movementIntent?.length) errors.push(`${ex.id}: missing movement intent`);
    if (ex.transferScore === undefined || ex.transferScore < 1) {
      errors.push(`${ex.id}: missing transfer score`);
    }
    if (!ex.primaryQuality) errors.push(`${ex.id}: missing primary athletic quality`);
    if (!ex.coachingCues?.length) errors.push(`${ex.id}: missing coaching cues`);
    if (!ex.commonMistakes?.length) errors.push(`${ex.id}: missing common mistakes`);
    if (!ex.contraindications.length) errors.push(`${ex.id}: missing contraindications`);
    if (!ex.painModifiers?.some((p) => p.swapTo)) {
      errors.push(`${ex.id}: missing pain substitution`);
    }
    if (!ex.loadModifiers?.some((m) => /no |substitut|kettlebell|medicine|sled|use /i.test(m))) {
      errors.push(`${ex.id}: missing equipment substitution`);
    }
  }

  return { valid: errors.length === 0, errors };
}

export function validateBatch3GraphLinks(
  batch: CompactExerciseInput[],
  allIds: Set<string>
): Batch3ValidationResult {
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
