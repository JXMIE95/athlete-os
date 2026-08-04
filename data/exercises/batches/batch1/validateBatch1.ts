import type { CompactExerciseInput } from "../../../../types/masterExercise";

export type Batch1ValidationResult = {
  valid: boolean;
  errors: string[];
};

/** Stricter rules for Batch 1 movement-prep authoring. */
export function validateBatch1Catalog(
  exercises: CompactExerciseInput[]
): Batch1ValidationResult {
  const errors: string[] = [];

  if (exercises.length < 100 || exercises.length > 120) {
    errors.push(
      `Batch 1 count ${exercises.length} outside target 100–120`
    );
  }

  const allowedSubs = new Set([
    "Breathing",
    "Soft Tissue",
    "Mobility",
    "Activation",
    "Dynamic Warm-up",
    "Joint Preparation",
    "Foot & Ankle",
    "Hip Mobility",
    "Thoracic Mobility",
    "Shoulder Mobility",
    "Neck",
    "Wrist",
    "Recovery",
    "Reset Drills",
  ]);

  for (const ex of exercises) {
    if (!allowedSubs.has(ex.subcategory)) {
      errors.push(`${ex.id}: invalid subcategory ${ex.subcategory}`);
    }
    if (ex.alternatives.length < 2) {
      errors.push(`${ex.id}: requires 2+ alternatives`);
    }
    if (!ex.prerequisites?.length) {
      errors.push(`${ex.id}: missing prerequisites`);
    }
    if (!ex.painModifiers?.length || !ex.painModifiers.some((p) => p.swapTo)) {
      errors.push(`${ex.id}: missing pain substitution`);
    }
    const hasEquipSub = ex.loadModifiers?.some((m) =>
      /no |substitut|without|use /i.test(m)
    );
    if (!hasEquipSub) {
      errors.push(`${ex.id}: missing equipment substitution`);
    }
    if (!ex.coachingCues?.length) {
      errors.push(`${ex.id}: missing coaching cues`);
    }
    if (!ex.commonMistakes?.length) {
      errors.push(`${ex.id}: missing common mistakes`);
    }
    if (!ex.contraindications.length) {
      errors.push(`${ex.id}: missing contraindications`);
    }
    if (!ex.jointStress || Object.keys(ex.jointStress).length < 1) {
      errors.push(`${ex.id}: missing joint stress`);
    }
    if (!ex.primaryQuality && !ex.primaryGoal) {
      errors.push(`${ex.id}: missing athletic quality path`);
    }
  }

  const ids = new Set(exercises.map((e) => e.id));
  if (ids.size !== exercises.length) {
    errors.push("Batch 1 contains duplicate ids");
  }

  return { valid: errors.length === 0, errors };
}

export function validateBatch1GraphLinks(
  batch: CompactExerciseInput[],
  allIds: Set<string>
): Batch1ValidationResult {
  const errors: string[] = [];
  for (const ex of batch) {
    for (const link of [
      ...ex.progressions,
      ...ex.regressions,
      ...ex.alternatives,
    ]) {
      if (!allIds.has(link)) {
        errors.push(`${ex.id}: unresolved batch link → ${link}`);
      }
    }
  }
  return { valid: errors.length === 0, errors };
}
