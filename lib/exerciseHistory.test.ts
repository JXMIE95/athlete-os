import { describe, expect, it } from "vitest";
import { getExerciseTrend, formatExerciseTrendLine } from "./exerciseHistory";
import type { CompletedSessionResult } from "../types/sessionResult";

function mockSessionResult(
  completedAt: string,
  exerciseId: string,
  weight: number,
  rpe: number
): CompletedSessionResult {
  const sessionExerciseId = `${exerciseId}-slot`;
  return {
    id: `result-${completedAt}`,
    completedAt,
    objectiveId: "lower-force",
    objectiveName: "Lower Force",
    setLogs: {
      [sessionExerciseId]: [
        {
          setNumber: 1,
          actualWeight: weight,
          actualReps: 5,
          actualRPE: rpe,
          quality: "good",
          completedAt,
        },
      ],
    },
    summary: {
      totalSets: 1,
      completedSets: 1,
      missedSets: 0,
      completionRate: 1,
      averageRPE: rpe,
    },
    session: {
      id: "session-1",
      week: 1,
      day: 1,
      title: "Test",
      mission: "Test",
      duration: 45,
      focus: [],
      exercises: [
        {
          id: sessionExerciseId,
          exercise: {
            id: exerciseId,
            name: "Back Squat",
            category: "strength",
            movementPattern: "squat",
            equipment: ["barbell"],
            primaryGoal: "strength",
            intents: ["develop_lower_force"],
            difficulty: 3,
            fatigueScore: 50,
            recoveryScore: 20,
            primaryMuscles: ["quads"],
            secondaryMuscles: ["glutes"],
            contraindications: [],
            coachingCues: [],
            alternatives: [],
            progressionOptions: [],
            regressionOptions: [],
            jointStress: {},
          },
          prescription: { sets: 3, reps: "5", targetRPE: 8 },
          selectionReason: "Test",
        },
      ],
    },
  };
}

describe("exerciseHistory", () => {
  it("builds a trend from recent sessions", () => {
    const history = [
      mockSessionResult("2026-07-09T10:00:00Z", "back-squat", 100, 8),
      mockSessionResult("2026-07-07T10:00:00Z", "back-squat", 97.5, 7.5),
      mockSessionResult("2026-07-05T10:00:00Z", "back-squat", 95, 7),
    ];

    const trend = getExerciseTrend("back-squat", history, 3);
    expect(trend).toHaveLength(3);
    expect(trend[0].weight).toBe(100);
    expect(formatExerciseTrendLine(trend)).toContain("100kg");
  });
});
