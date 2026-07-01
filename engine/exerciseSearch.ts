import type {
    Equipment,
    Exercise,
    JointStress,
    MovementPattern,
  } from "../types/exercise";
  import type { TrainingIntent } from "../types/intent";
  
  import { EXERCISES } from "../lib/exerciseLibrary";
  
  type ExerciseSearchCriteria = {
    intent?: TrainingIntent;
    movementPattern?: MovementPattern;
    primaryGoal?: Exercise["primaryGoal"];
    availableEquipment?: Equipment[];
    maxJointStress?: {
      shoulder?: JointStress;
      hip?: JointStress;
      lowerBack?: JointStress;
      knee?: JointStress;
      ankle?: JointStress;
    };
  };
  
  function stressValue(stress?: JointStress): number {
    if (stress === "low") return 1;
    if (stress === "moderate") return 2;
    if (stress === "high") return 3;
    return 0;
  }
  
  export function findExercises(
    criteria: ExerciseSearchCriteria
  ): Exercise[] {
    return Object.values(EXERCISES).filter((exercise) => {
      if (criteria.intent && !exercise.intents.includes(criteria.intent)) {
        return false;
      }
  
      if (
        criteria.movementPattern &&
        exercise.movementPattern !== criteria.movementPattern
      ) {
        return false;
      }
  
      if (
        criteria.primaryGoal &&
        exercise.primaryGoal !== criteria.primaryGoal
      ) {
        return false;
      }
  
      if (criteria.availableEquipment) {
        const hasEquipment = exercise.equipment.some((equipment) =>
          criteria.availableEquipment?.includes(equipment)
        );
  
        if (!hasEquipment) return false;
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
    });
  }