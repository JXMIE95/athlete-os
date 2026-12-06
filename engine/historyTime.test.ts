import { describe, expect, it } from "vitest";
import { TODAY_STATE } from "../data/state";
import { findExerciseById } from "../data/exerciseLibrary";
import { recentExerciseIdsFromHistory, recentPatternStressFromHistory } from "./recentExercises";
import { mostRecentTrainingSession, trainedRecently } from "./sessionAdaptation";
import { trainingRecoveryContext } from "./readiness";
import type { CompletedSessionResult } from "../types/sessionResult";

const now = new Date("2026-07-16T10:00:00Z");
function result(id: string, completedAt: string, objectiveId = "lower-force", exerciseId = "goblet-squat", readinessStatus: "red" | "green" = "green"): CompletedSessionResult {
  return {
    id, completedAt, objectiveId, objectiveName: objectiveId, readinessStatus, setLogs: {},
    summary: { totalSets: 1, completedSets: 1, missedSets: 0, completionRate: 1 },
    session: { id, title: id, week: 1, day: 1, mission: objectiveId, duration: 20, focus: [],
      exercises: [{ id, exercise: findExerciseById(exerciseId)!, prescription: { sets: 1 }, selectionReason: "fixture" }] },
  };
}

describe("chronological training history", () => {
  const previous = result("past", "2026-07-15T18:00:00Z");
  const future = result("future", "2026-07-17T12:00:00Z", "upper-strength", "bench-press");
  const invalid = result("invalid", "not-a-date", "upper-strength", "bench-press");
  it("does not let future or malformed rows hide the most recent real training session", () => {
    expect(mostRecentTrainingSession([invalid, future, previous], now)?.id).toBe("past");
    expect(trainedRecently([future, invalid, previous], now)).toBe(true);
  });
  it("applies the exercise-memory limit after filtering dates", () => {
    expect([...recentExerciseIdsFromHistory([invalid, future, previous], { now, withinDays: 2, maxSessions: 1 })]).toEqual(["goblet-squat"]);
  });
  it("counts actual previous training sessions, not the last three calendar days", () => {
    const history = [
      future, invalid,
      result("older", "2026-07-05T10:00:00Z", "power"),
      result("third", "2026-07-10T10:00:00Z", "lower-force"),
      result("first", "2026-07-15T10:00:00Z", "upper-strength", "bench-press", "red"),
      result("second", "2026-07-12T10:00:00Z", "lower-force", "goblet-squat", "red"),
    ];
    const context = trainingRecoveryContext({ ...TODAY_STATE, soreness: 6 }, { sessionHistory: history }, now);
    expect(context.recentHardSessions).toBe(3);
    expect(context.consecutiveRedSessions).toBe(2);
    expect(context.readinessOverride.limitingFactors).toContain("Recent lower-body fatigue");
    expect(context.evaluatedAt).toBe(now.toISOString());
  });
});

it("counts only actual completed working exposure in recent pattern stress", () => {
  const actual = result("actual", "2026-07-15T18:00:00Z");
  actual.session.exercises[0].prescription.sets = 2;
  actual.setLogs.actual = [{ setNumber: 1, quality: "good", completedAt: actual.completedAt }];
  const prep = result("prep", "2026-07-15T19:00:00Z", "lower-force", "goblet-squat");
  prep.session.exercises[0].preparation = true;
  prep.setLogs.prep = [{ setNumber: 1, quality: "good", completedAt: prep.completedAt }];
  const future = result("future", "2026-07-17T12:00:00Z");
  const missed = result("missed", "2026-07-14T12:00:00Z");
  missed.setLogs.missed = [{ setNumber: 1, quality: "missed", completedAt: missed.completedAt }];
  expect(recentPatternStressFromHistory([future, prep, actual, missed], { now, maxSessions: 4 })).toEqual({ squat: 0.5 });
});

it("excludes future or malformed adaptation snapshots from historical readiness", () => {
  const adaptation = {
    dimensions: {}, movementScores: {}, fatigue: 95, recovery: 30,
    readinessModifier: 0, progressionFlags: [], regressionFlags: [],
    blueprintId: "strength" as const, blueprintProgress: 10,
    consecutiveStrongSessions: 0, consecutiveWeakSessions: 0,
  };
  const report = (lastAdaptedAt?: string, fatigue = 95) =>
    trainingRecoveryContext(TODAY_STATE, { sessionHistory: [],
      adaptation: { ...adaptation, lastAdaptedAt, fatigue } }, now).readinessOverride;
  expect(report("2026-07-17T12:00:00Z").deloadRequired).not.toBe(true);
  expect(report("invalid").deloadRequired).not.toBe(true);
  expect(report("2026-07-16T09:00:00Z", NaN).deloadRequired).not.toBe(true);
  expect(report("2026-07-16T09:00:00Z").deloadRequired).toBe(true);
  expect(report().deloadRequired).toBe(true);
  expect(report("2026-07-01T09:00:00Z").deloadRequired).not.toBe(true);
});
