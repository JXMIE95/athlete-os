import type { Exercise } from "../types/exercise";

export const EXERCISES: Record<string, Exercise> = {
  backwardSledDrag: {
    id: "backward-sled-drag",
    name: "Backward Sled Drag",
    category: "warmup",
    movementPattern: "locomotion",
    equipment: ["sled"],
    primaryGoal: "tendon_capacity",
    jointStress: {
      knee: "low",
      lowerBack: "low",
    },
    duration: "8 min",
    notes: "Smooth steps. Keep constant tension.",
  },

  boxJump: {
    id: "box-jump",
    name: "Box Jump",
    category: "power",
    movementPattern: "jump",
    equipment: ["box", "bodyweight"],
    primaryGoal: "power",
    jointStress: {
      knee: "moderate",
      ankle: "moderate",
      lowerBack: "low",
    },
    sets: 5,
    reps: "3",
    rest: "90 sec",
    notes: "Land quietly. Stop if jump height drops.",
  },

  highBarSquat: {
    id: "high-bar-squat",
    name: "High-Bar Squat",
    category: "strength",
    movementPattern: "squat",
    equipment: ["barbell"],
    primaryGoal: "strength",
    jointStress: {
      knee: "moderate",
      hip: "moderate",
      lowerBack: "moderate",
    },
    sets: 4,
    reps: "6",
    tempo: "31X1",
    rest: "2-3 min",
    notes: "RPE 6-7. Deep as comfortable.",
  },

  atgSplitSquat: {
    id: "atg-split-squat",
    name: "ATG Split Squat",
    category: "accessory",
    movementPattern: "squat",
    equipment: ["bodyweight"],
    primaryGoal: "mobility",
    jointStress: {
      knee: "moderate",
      hip: "low",
      lowerBack: "low",
    },
    sets: 3,
    reps: "8/side",
    rest: "90 sec",
    notes: "Use assistance if needed.",
  },
};