import type {
  Contraindication,
  Equipment,
  Exercise,
  ExerciseCategory,
  JointStress,
  MovementPattern,
} from "../types/exercise";
import type { TrainingIntent } from "../types/intent";
import { EXERCISES } from "../data/exerciseLibrary";

export type ExerciseSearchCriteria = {
  intent?: TrainingIntent;
  movementPattern?: MovementPattern;
  category?: ExerciseCategory;
  primaryGoal?: Exercise["primaryGoal"];
  availableEquipment?: Equipment[];
  maxDifficulty?: number;
  maxJointStress?: {
    shoulder?: JointStress;
    hip?: JointStress;
    lowerBack?: JointStress;
    knee?: JointStress;
    ankle?: JointStress;
  };
  excludeContraindications?: Contraindication[];
};

function stressValue(stress?: JointStress): number {
  if (stress === "low") return 1;
  if (stress === "moderate") return 2;
  if (stress === "high") return 3;
  return 0;
}

export type ExerciseSearchResult = {
  exercise?: Exercise;
  relaxed: string[];
};

export function findExercises(criteria: ExerciseSearchCriteria): Exercise[] {
  return Object.values(EXERCISES)
    .filter((exercise) => {
      if (criteria.intent && !exercise.intents.includes(criteria.intent)) {
        return false;
      }

      if (
        criteria.movementPattern &&
        exercise.movementPattern !== criteria.movementPattern
      ) {
        return false;
      }

      if (criteria.category && exercise.category !== criteria.category) {
        return false;
      }

      if (
        criteria.primaryGoal &&
        exercise.primaryGoal !== criteria.primaryGoal
      ) {
        return false;
      }

      if (
        criteria.maxDifficulty !== undefined &&
        exercise.difficulty > criteria.maxDifficulty
      ) {
        return false;
      }

      if (criteria.availableEquipment) {
        const hasEquipment = exercise.equipment.some((equipment) =>
          criteria.availableEquipment?.includes(equipment)
        );

        if (!hasEquipment) return false;
      }

      if (criteria.excludeContraindications?.length) {
        const hasConflict = exercise.contraindications.some((area) =>
          criteria.excludeContraindications?.includes(area)
        );

        if (hasConflict) return false;
      }

      if (criteria.maxJointStress) {
        for (const joint of Object.keys(criteria.maxJointStress) as Array<
          keyof NonNullable<ExerciseSearchCriteria["maxJointStress"]>
        >) {
          const maxAllowed = criteria.maxJointStress[joint];
          const exerciseStress = exercise.jointStress[joint];

          if (
            maxAllowed &&
            stressValue(exerciseStress) > stressValue(maxAllowed)
          ) {
            return false;
          }
        }
      }

      return true;
    })
    .sort((a, b) => a.difficulty - b.difficulty);
}

export function findExerciseWithFallback(
  criteria: ExerciseSearchCriteria
): ExerciseSearchResult {
  const direct = findExercises(criteria);
  if (direct.length > 0) {
    return { exercise: direct[0], relaxed: [] };
  }

  const relaxed: string[] = [];
  let current = { ...criteria };

  if (current.intent) {
    relaxed.push("intent");
    current = { ...current, intent: undefined };
    const matches = findExercises(current);
    if (matches.length > 0) return { exercise: matches[0], relaxed };
  }

  if (criteria.category) {
    relaxed.push("category");
    current = { ...current, category: undefined };
    const matches = findExercises(current);
    if (matches.length > 0) return { exercise: matches[0], relaxed };
  }

  if (criteria.excludeContraindications?.length) {
    relaxed.push("contraindications");
    current = { ...current, excludeContraindications: undefined };
    const matches = findExercises(current);
    if (matches.length > 0) return { exercise: matches[0], relaxed };
  }

  if (criteria.maxJointStress) {
    relaxed.push("joint stress");
    current = { ...current, maxJointStress: undefined };
    const matches = findExercises(current);
    if (matches.length > 0) return { exercise: matches[0], relaxed };
  }

  if (criteria.maxDifficulty !== undefined) {
    relaxed.push("difficulty");
    current = { ...current, maxDifficulty: undefined };
    const matches = findExercises(current);
    if (matches.length > 0) return { exercise: matches[0], relaxed };
  }

  if (criteria.movementPattern) {
    relaxed.push("movement-only");
    const matches = findExercises({
      movementPattern: criteria.movementPattern,
      availableEquipment: criteria.availableEquipment,
    });
    if (matches.length > 0) return { exercise: matches[0], relaxed };
  }

  return { exercise: undefined, relaxed };
}
