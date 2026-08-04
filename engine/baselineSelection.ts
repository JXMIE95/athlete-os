import type { BaselineLift } from "../types/athlete";
import type { Equipment } from "../types/exercise";

import type { BaselinePattern } from "../types/baseline";

export type BaselineTestDefinition = {
  pattern: BaselinePattern;
  exerciseId: string;
  exerciseName: string;
  repMaxType: BaselineLift["repMaxType"];
  unit: "kg" | "reps" | "sec";
  coachingHint: string;
};

function hasEquipment(equipment: Equipment[], required: Equipment[]): boolean {
  return required.some((item) => equipment.includes(item));
}

function withBodyweight(equipment: Equipment[]): Equipment[] {
  return equipment.includes("bodyweight")
    ? equipment
    : [...equipment, "bodyweight" as Equipment];
}

export function getBaselineTestsForEquipment(
  equipment: Equipment[]
): BaselineTestDefinition[] {
  const access = withBodyweight(equipment);

  const squat: BaselineTestDefinition = hasEquipment(access, ["barbell"])
    ? {
        pattern: "squat",
        exerciseId: "high-bar-squat",
        exerciseName: "High-Bar Squat",
        repMaxType: "5RM",
        unit: "kg",
        coachingHint: "Your best controlled set of 5.",
      }
    : hasEquipment(access, ["dumbbell", "kettlebell"])
      ? {
          pattern: "squat",
          exerciseId: "goblet-squat",
          exerciseName: "Goblet Squat",
          repMaxType: "8RM",
          unit: "kg",
          coachingHint: "Heaviest set of 8 with clean form.",
        }
      : {
          pattern: "squat",
          exerciseId: "bodyweight-squat",
          exerciseName: "Bodyweight Squat",
          repMaxType: "max_reps",
          unit: "reps",
          coachingHint: "Max reps with full depth.",
        };

  const hinge: BaselineTestDefinition = hasEquipment(access, ["barbell"])
    ? {
        pattern: "hinge",
        exerciseId: "trap-bar-deadlift",
        exerciseName: "Trap Bar Deadlift",
        repMaxType: "5RM",
        unit: "kg",
        coachingHint: "Your best controlled set of 5.",
      }
    : hasEquipment(access, ["dumbbell", "kettlebell"])
      ? {
          pattern: "hinge",
          exerciseId: "romanian-deadlift",
          exerciseName: "Romanian Deadlift",
          repMaxType: "8RM",
          unit: "kg",
          coachingHint: "Heaviest set of 8 with a flat back.",
        }
      : {
          pattern: "hinge",
          exerciseId: "glute-bridge",
          exerciseName: "Glute Bridge",
          repMaxType: "max_reps",
          unit: "reps",
          coachingHint: "Max reps with full hip extension.",
        };

  const push: BaselineTestDefinition = hasEquipment(access, ["barbell"])
    ? {
        pattern: "push",
        exerciseId: "bench-press",
        exerciseName: "Bench Press",
        repMaxType: "5RM",
        unit: "kg",
        coachingHint: "Your best controlled set of 5.",
      }
    : hasEquipment(access, ["dumbbell"])
      ? {
          pattern: "push",
          exerciseId: "floor-press",
          exerciseName: "Floor Press",
          repMaxType: "8RM",
          unit: "kg",
          coachingHint: "Heaviest set of 8 with a pause on the floor.",
        }
      : {
          pattern: "push",
          exerciseId: "push-up",
          exerciseName: "Push-Up",
          repMaxType: "max_reps",
          unit: "reps",
          coachingHint: "Max reps with full range and a rigid body.",
        };

  const pull: BaselineTestDefinition = hasEquipment(access, ["barbell"])
    ? {
        pattern: "pull",
        exerciseId: "barbell-row",
        exerciseName: "Barbell Row",
        repMaxType: "8RM",
        unit: "kg",
        coachingHint: "Heaviest set of 8 with a strong hinge.",
      }
    : hasEquipment(access, ["rings"])
      ? {
          pattern: "pull",
          exerciseId: "pull-up",
          exerciseName: "Pull-Up",
          repMaxType: "max_reps",
          unit: "reps",
          coachingHint: "Max strict reps from a dead hang.",
        }
      : {
          pattern: "pull",
          exerciseId: "inverted-row",
          exerciseName: "Inverted Row",
          repMaxType: "max_reps",
          unit: "reps",
          coachingHint: "Max reps with chest to bar.",
        };

  const lunge: BaselineTestDefinition = hasEquipment(access, ["dumbbell", "kettlebell"])
    ? {
        pattern: "lunge",
        exerciseId: "split-squat",
        exerciseName: "Split Squat",
        repMaxType: "8RM",
        unit: "kg",
        coachingHint: "Heaviest set of 8 per leg.",
      }
    : {
        pattern: "lunge",
        exerciseId: "walking-lunge",
        exerciseName: "Walking Lunge",
        repMaxType: "max_reps",
        unit: "reps",
        coachingHint: "Max reps per leg with control.",
      };

  const carry: BaselineTestDefinition = hasEquipment(access, ["dumbbell", "kettlebell"])
    ? {
        pattern: "carry",
        exerciseId: "farmer-carry",
        exerciseName: "Farmer Carry",
        repMaxType: "5RM",
        unit: "kg",
        coachingHint: "Heaviest load per hand for 20m.",
      }
    : {
        pattern: "carry",
        exerciseId: "suitcase-carry",
        exerciseName: "Suitcase Carry",
        repMaxType: "5RM",
        unit: "kg",
        coachingHint: "Heaviest single-arm carry for 20m.",
      };

  const core: BaselineTestDefinition = {
    pattern: "core",
    exerciseId: "plank",
    exerciseName: "Plank Hold",
    repMaxType: "max_reps",
    unit: "sec",
    coachingHint: "Max time with neutral spine.",
  };

  const conditioning: BaselineTestDefinition = hasEquipment(access, ["bike"])
    ? {
        pattern: "conditioning",
        exerciseId: "bike-zone2",
        exerciseName: "Bike Zone 2",
        repMaxType: "max_reps",
        unit: "sec",
        coachingHint: "Longest sustainable effort (minutes × 60).",
      }
    : {
        pattern: "conditioning",
        exerciseId: "zone2-run",
        exerciseName: "Zone 2 Run",
        repMaxType: "max_reps",
        unit: "sec",
        coachingHint: "Longest conversational pace run (minutes × 60).",
      };

  return [squat, hinge, push, pull, lunge, carry, core, conditioning];
}

export function buildBaselineLifts(
  tests: BaselineTestDefinition[],
  values: Record<string, { value?: number; skipped: boolean }>
): BaselineLift[] {
  return tests.flatMap((test) => {
    const entry = values[test.pattern];
    if (!entry || entry.skipped || entry.value === undefined || entry.value <= 0) {
      return [];
    }

    return [
      {
        exerciseId: test.exerciseId,
        value: entry.value,
        repMaxType: test.repMaxType,
      },
    ];
  });
}
