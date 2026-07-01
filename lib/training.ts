import type { Athlete } from "../types/athlete";
import type { TrainingSession } from "../types/session";
import { EXERCISES } from "./exerciseLibrary";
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
      EXERCISES.backwardSledDrag,
      EXERCISES.boxJump,
      {
        ...EXERCISES.highBarSquat,
        targetWeight: squatWeight,
      },
      EXERCISES.atgSplitSquat,
    ],
  };
}