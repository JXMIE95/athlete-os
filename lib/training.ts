import type { Athlete } from "../types/athlete";
import type { TrainingSession } from "../types/session";
import { TODAY_STATE } from "../data/state";
import { WEEKLY_OBJECTIVES } from "../data/objectives";
import { buildSession } from "../engine/sessionBuilder";
import { prescribeWeight } from "./progression";

export function getTodaySession(athlete: Athlete): TrainingSession {
  const lowerForceMission = WEEKLY_OBJECTIVES.find(
    (objective) => objective.id === "lower-force"
  )!;

  const { session } = buildSession({
    athlete,
    state: TODAY_STATE,
    mission: lowerForceMission,
  });

  const squatBase =
    athlete.baselineLifts.find(
      (lift) => lift.exerciseId === "high-bar-squat"
    )?.value ?? 100;

  const squatWeight = prescribeWeight(squatBase, 0.65);

  return {
    ...session,
    id: "week-1-day-1",
    title: `${athlete.name}'s Lower Body Foundation`,
    duration: 72,
    focus: ["Sprint", "Strength", "Mobility", "Conditioning"],
    exercises: session.exercises.map((exercise) =>
      exercise.id === "high-bar-squat"
        ? { ...exercise, targetWeight: squatWeight }
        : exercise
    ),
  };
}
