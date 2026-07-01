import type { Athlete } from "../types/athlete";
import type { TrainingSession } from "../types/session";
import { prescribeWeight } from "./progression";

export function getTodaySession(athlete: Athlete): TrainingSession {
    const squatBase =
    athlete.baselineLifts.find(
      (lift) => lift.exerciseId === "high-bar-squat"
    )?.value ?? 100;
  
  const squatWeight = prescribeWeight(squatBase, 0.65);
    return {
    id: "week-1-day-1",
    week: 1,
    day: 1,
    title: `${athlete.name}'s Lower Body Foundation`,
    mission: "Build force, move well, and develop tendon capacity.",
    duration: 72,
    focus: ["Sprint", "Strength", "Mobility", "Conditioning"],
    exercises: [
      {
        id: "backward-sled-drag",
        name: "Backward Sled Drag",
        category: "warmup",
        duration: "8 min",
        notes: "Smooth steps. Keep constant tension.",
      },
      {
        id: "box-jump",
        name: "Box Jump",
        category: "power",
        sets: 5,
        reps: "3",
        rest: "90 sec",
        notes: "Land quietly. Stop if jump height drops.",
      },
      {
        id: "high-bar-squat",
        name: "High-Bar Squat",
        category: "strength",
        sets: 4,
        reps: "6",
        tempo: "31X1",
        rest: "2-3 min",
        targetWeight: squatWeight,
        notes: "RPE 6-7. Deep as comfortable.",
      },
      {
        id: "atg-split-squat",
        name: "ATG Split Squat",
        category: "accessory",
        sets: 3,
        reps: "8/side",
        rest: "90 sec",
        notes: "Use assistance if needed.",
      },
    ],
  };
}