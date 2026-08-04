import { EXERCISES } from "../exerciseLibrary";
import type { Exercise } from "../../types/exercise";
import type { ExerciseGraphOverride } from "../../types/exerciseGraph";
import { enrichExerciseOverride } from "./_enrichment";
import { EXERCISE_GRAPH_PATCHES } from "./_patches";

function mergeOverride(
  base: ExerciseGraphOverride,
  patch?: Partial<ExerciseGraphOverride>
): ExerciseGraphOverride {
  if (!patch) return base;

  return {
    ...base,
    ...patch,
    id: base.id,
    source: "graph",
    movementIntent: patch.movementIntent ?? base.movementIntent,
    secondaryAthleticQualities:
      patch.secondaryAthleticQualities ?? base.secondaryAthleticQualities,
    blueprintCompatibility:
      patch.blueprintCompatibility ?? base.blueprintCompatibility,
    missionCompatibility:
      patch.missionCompatibility ?? base.missionCompatibility,
    progressionOptions:
      patch.progressionOptions ?? base.progressionOptions,
    regressionOptions: patch.regressionOptions ?? base.regressionOptions,
    alternatives: patch.alternatives ?? base.alternatives,
    contraindications: patch.contraindications ?? base.contraindications,
    painModifiers: patch.painModifiers ?? base.painModifiers,
    coachingCues: patch.coachingCues ?? base.coachingCues,
    commonErrors: patch.commonErrors ?? base.commonErrors,
    mobilityRequirements:
      patch.mobilityRequirements ?? base.mobilityRequirements,
    jointStress: { ...base.jointStress, ...patch.jointStress },
    coachingTier: patch.coachingTier ?? base.coachingTier,
    transferScore: patch.transferScore ?? base.transferScore,
    equipment: patch.equipment ?? base.equipment,
    primaryMuscles: patch.primaryMuscles ?? base.primaryMuscles,
    secondaryMuscles: patch.secondaryMuscles ?? base.secondaryMuscles,
  };
}

export function buildExerciseGraphOverrides(
  exercises: Record<string, Exercise> = EXERCISES
): Record<string, ExerciseGraphOverride> {
  const overrides: Record<string, ExerciseGraphOverride> = {};

  for (const exercise of Object.values(exercises)) {
    const enriched = enrichExerciseOverride(exercise);
    overrides[exercise.id] = mergeOverride(
      enriched,
      EXERCISE_GRAPH_PATCHES[exercise.id]
    );
  }

  return overrides;
}

/** Hand-authored graph overrides for every exercise in the library */
export const EXERCISE_GRAPH_OVERRIDES = buildExerciseGraphOverrides();

export const EXERCISE_GRAPH_OVERRIDE_COUNT = Object.keys(
  EXERCISE_GRAPH_OVERRIDES
).length;
