import type { MasterExercise } from "../../types/masterExercise";
import type { BlueprintId } from "../../types/movement";

export type ValidationResult = {
  valid: boolean;
  errors: string[];
  warnings: string[];
  stats: DatabaseStats;
};

export type DatabaseStats = {
  total: number;
  byDatabaseCategory: Record<string, number>;
  byMovementPattern: Record<string, number>;
  byBlueprint: Record<string, number>;
  bySport: Record<string, number>;
  progressionLinks: number;
  regressionLinks: number;
  alternativeLinks: number;
  prerequisiteLinks: number;
  goldTier: number;
  extendedTier: number;
};

const REQUIRED_BLUEPRINTS: BlueprintId[] = [
  "athletic-foundation",
  "strength",
  "hybrid",
  "performance",
];

export function validateExerciseDatabase(
  exercises: MasterExercise[],
  options?: { strictGraphLinks?: boolean; production?: boolean }
): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const ids = new Set(exercises.map((e) => e.id));
  const strict = options?.strictGraphLinks ?? false;
  const production = options?.production ?? false;

  const stats: DatabaseStats = {
    total: exercises.length,
    byDatabaseCategory: {},
    byMovementPattern: {},
    byBlueprint: {},
    bySport: {},
    progressionLinks: 0,
    regressionLinks: 0,
    alternativeLinks: 0,
    prerequisiteLinks: 0,
    goldTier: 0,
    extendedTier: 0,
  };

  for (const ex of exercises) {
    stats.byDatabaseCategory[ex.databaseCategory] =
      (stats.byDatabaseCategory[ex.databaseCategory] ?? 0) + 1;
    stats.byMovementPattern[ex.movementPattern] =
      (stats.byMovementPattern[ex.movementPattern] ?? 0) + 1;
    for (const bp of ex.blueprints) {
      stats.byBlueprint[bp] = (stats.byBlueprint[bp] ?? 0) + 1;
    }
    for (const sport of ex.sports) {
      stats.bySport[sport] = (stats.bySport[sport] ?? 0) + 1;
    }
    stats.progressionLinks += ex.progressions.length;
    stats.regressionLinks += ex.regressions.length;
    stats.alternativeLinks += ex.alternatives.length;
    stats.prerequisiteLinks += ex.prerequisites.length;
    if (ex.coachingTier === "gold") stats.goldTier += 1;
    if (ex.coachingTier === "extended") stats.extendedTier += 1;

    if (!ex.id) errors.push("Exercise missing id");
    if (ids.has(ex.id) && exercises.filter((e) => e.id === ex.id).length > 1) {
      errors.push(`Duplicate id: ${ex.id}`);
    }
    if (!ex.name) errors.push(`${ex.id}: missing name`);
    if (ex.progressions.length < 1)
      errors.push(`${ex.id}: missing progression`);
    if (ex.regressions.length < 1)
      errors.push(`${ex.id}: missing regression`);
    if (ex.alternatives.length < 1)
      errors.push(`${ex.id}: missing alternative`);
    if (!ex.prerequisites?.length)
      errors.push(`${ex.id}: missing prerequisite`);
    if (!ex.sports?.length)
      errors.push(`${ex.id}: missing sport compatibility`);
    if (!ex.movementPattern)
      errors.push(`${ex.id}: missing movement pattern`);
    if (!ex.jointStress || Object.keys(ex.jointStress).length < 1)
      errors.push(`${ex.id}: missing joint stress`);
    if (ex.transferScore === undefined || ex.transferScore < 1)
      errors.push(`${ex.id}: missing transfer score`);
    if (ex.coachingCues.length < 1)
      errors.push(`${ex.id}: missing coaching cue`);
    if (ex.commonMistakes.length < 1)
      errors.push(`${ex.id}: missing common mistake`);
    if (ex.blueprints.length < 1)
      errors.push(`${ex.id}: missing blueprint compatibility`);
    if (!ex.primaryQuality)
      errors.push(`${ex.id}: missing primary athletic quality`);
    if (ex.coachingTier === "gold" && (!ex.assessmentProtocol?.length || ex.setup.length < 2)) {
      if (production) {
        errors.push(`${ex.id}: gold tier missing rich coaching`);
      } else {
        warnings.push(`${ex.id}: gold tier coaching could be richer`);
      }
    }
    if (ex.contraindications.length < 1) {
      if (production) {
        errors.push(`${ex.id}: missing contraindications`);
      } else {
        warnings.push(`${ex.id}: no contraindications listed`);
      }
    }
    if (ex.fatigueCost < 0 || ex.fatigueCost > 100)
      errors.push(`${ex.id}: invalid fatigue cost`);
    if (ex.recoveryCost < 0 || ex.recoveryCost > 100)
      errors.push(`${ex.id}: invalid recovery cost`);

    for (const link of [
      ...ex.progressions,
      ...ex.regressions,
      ...ex.alternatives,
    ]) {
      if (strict && !ids.has(link)) {
        errors.push(`${ex.id}: broken link → ${link}`);
      } else if (!ids.has(link)) {
        warnings.push(`${ex.id}: unresolved link → ${link}`);
      }
    }

    const hasCoreBlueprint = ex.blueprints.some((b) =>
      REQUIRED_BLUEPRINTS.includes(b)
    );
    if (!hasCoreBlueprint) {
      warnings.push(`${ex.id}: no core blueprint coverage`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    stats,
  };
}

export function formatValidationReport(result: ValidationResult): string {
  const lines = [
    `# Validation ${result.valid ? "PASSED" : "FAILED"}`,
    "",
    `Total exercises: ${result.stats.total}`,
    "",
    "## Category breakdown",
    ...Object.entries(result.stats.byDatabaseCategory)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => `- ${k}: ${v}`),
    "",
    "## Graph links",
    `- Progressions: ${result.stats.progressionLinks}`,
    `- Regressions: ${result.stats.regressionLinks}`,
    `- Alternatives: ${result.stats.alternativeLinks}`,
    `- Prerequisites: ${result.stats.prerequisiteLinks}`,
    "",
  ];

  if (result.errors.length) {
    lines.push("## Errors", ...result.errors.map((e) => `- ${e}`));
  }
  if (result.warnings.length) {
    lines.push(
      "",
      "## Warnings",
      ...result.warnings.slice(0, 20).map((w) => `- ${w}`),
      result.warnings.length > 20
        ? `- ... and ${result.warnings.length - 20} more`
        : ""
    );
  }

  return lines.filter(Boolean).join("\n");
}
