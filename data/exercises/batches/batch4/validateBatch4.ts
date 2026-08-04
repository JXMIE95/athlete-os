import type { CompactExerciseInput } from "../../../../types/masterExercise";

export type Batch4ValidationResult = {
  valid: boolean;
  errors: string[];
};

const ALLOWED_SUBS = new Set([
  "Core",
  "Carry",
  "Rotation",
  "Anti-Rotation",
  "Anti-Extension",
  "Anti-Lateral Flexion",
  "Conditioning",
  "Bike",
  "Row",
  "Ski",
  "Sled",
  "Farmer Carry",
  "Intervals",
  "Tempo",
  "Zone 2",
  "Robustness",
  "ATG",
  "Tendon",
  "Foot",
  "Ankle",
  "Calf",
  "Achilles",
  "Hip Flexor",
  "Hamstrings",
  "VMO",
  "Posterior Chain",
]);

export function validateBatch4Catalog(
  exercises: CompactExerciseInput[]
): Batch4ValidationResult {
  const errors: string[] = [];

  if (exercises.length < 100 || exercises.length > 120) {
    errors.push(`Batch 4 count ${exercises.length} outside target 100–120`);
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
    if (!ex.jointStress || Object.keys(ex.jointStress).length < 1) {
      errors.push(`${ex.id}: missing joint stress`);
    }
    if (ex.recoveryCost === undefined || ex.recoveryCost < 1) {
      errors.push(`${ex.id}: missing recovery cost`);
    }
    if (ex.transferScore === undefined || ex.transferScore < 1) {
      errors.push(`${ex.id}: missing transfer score`);
    }
    if (!ex.coachingCues?.length) errors.push(`${ex.id}: missing coaching cues`);
    if (!ex.commonMistakes?.length) errors.push(`${ex.id}: missing common mistakes`);
    if (!ex.contraindications.length) errors.push(`${ex.id}: missing contraindications`);
    if (!ex.painModifiers?.some((p) => p.swapTo)) {
      errors.push(`${ex.id}: missing pain substitution`);
    }
    if (!ex.loadModifiers?.some((m) => /no |substitut|dumbbell|kettlebell|use |band|cable|machine|bike|row/i.test(m))) {
      errors.push(`${ex.id}: missing equipment substitution`);
    }
  }

  return { valid: errors.length === 0, errors };
}

export function validateBatch4GraphLinks(
  batch: CompactExerciseInput[],
  allIds: Set<string>
): Batch4ValidationResult {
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
