import { describe, expect, it } from "vitest";
import { updateExerciseSubstitutions } from "../engine/learningEngine";
import { createDefaultLearningProfile } from "../engine/learningEngine";
import type { CompletedSessionResult } from "../types/sessionResult";

describe("updateExerciseSubstitutions", () => {
  it("down-ranks disliked exercises and records substitution events", () => {
    const profile = createDefaultLearningProfile("athlete-1");
    const result: CompletedSessionResult = {
      id: "result-1",
      completedAt: new Date().toISOString(),
      objectiveId: "lower-force",
      objectiveName: "Lower Force",
      setLogs: {},
      summary: {
        totalSets: 1,
        completedSets: 1,
        missedSets: 0,
        completionRate: 1,
      },
      session: {
        id: "session-1",
        week: 1,
        day: 1,
        title: "Test",
        mission: "Test",
        duration: 45,
        focus: [],
        exercises: [],
        exerciseSwaps: [
          {
            fromExerciseId: "back-squat",
            fromExerciseName: "Back Squat",
            toExerciseId: "goblet-squat",
            toExerciseName: "Goblet Squat",
            kind: "dislike",
            swappedAt: new Date().toISOString(),
          },
        ],
      },
    };

    const events = updateExerciseSubstitutions(profile, result);

    expect(events).toHaveLength(1);
    expect(profile.exercisePreferences["back-squat"].substitutionCount).toBe(1);
    expect(profile.exercisePreferences["back-squat"].preferenceScore).toBeLessThan(0);
    expect(profile.avoidedExercises).toContain("back-squat");
  });
});
