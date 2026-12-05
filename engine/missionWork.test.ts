import { describe, expect, it } from "vitest";
import { DEFAULT_ATHLETE } from "../data/athlete";
import { TODAY_STATE } from "../data/state";
import { WEEKLY_OBJECTIVES } from "../data/objectives";
import { findExerciseById } from "../data/exerciseLibrary";
import { calculateFatigue } from "./adaptationEngine";
import { processSessionCompletion, summarizeSession } from "./sessionResults";
import { summarizeMissionWork, updateExercisePerformanceFromSession } from "./sessionProgressUpdates";
import type { SessionExercise } from "../types/sessionExercise";
import type { TrainingSession } from "../types/session";
import type { SetLog, SessionSetLogs } from "../types/setLog";
import type { AthleteProgress } from "../types/athleteProgress";
import type { SessionExerciseOutcome } from "../types/adaptation";

const date = "2026-07-16T10:00:00Z";
const exercise = findExerciseById("goblet-squat")!;
function entry(id: string, extras: Partial<SessionExercise> = {}): SessionExercise {
  return { id, exercise, selectionReason: "fixture", prescription: { sets: 1, targetRPE: 7 }, ...extras };
}
function session(exercises: SessionExercise[]): TrainingSession {
  return { id: "fixture", title: "Lower force", mission: "Force", week: 1, day: 1, duration: 45, focus: [], exercises };
}
function log(setNumber: number, actualWeight = 40, quality: SetLog["quality"] = "good"): SetLog {
  return { setNumber, actualWeight, actualRPE: 5, targetRPE: 7, quality, completedAt: date };
}

describe("mission work versus preparation", () => {
  it("does not complete an objective from successful prep and missed working sets", () => {
    const prep = Array.from({ length: 6 }, (_, i) => entry("prep-" + i, { preparation: true }));
    const workout = session([...prep, entry("working", { prescription: { sets: 2 } })]);
    const setLogs: SessionSetLogs = Object.fromEntries(prep.map(item => [item.id, [log(1)]]));
    setLogs.working = [log(1, 40, "missed"), log(2, 40, "missed")];
    const summary = summarizeSession(workout, setLogs);
    expect(summary.completionRate).toBe(0.75);
    expect(summarizeMissionWork(workout, setLogs).completionRate).toBe(0);
    const progress: AthleteProgress = { objectives: structuredClone(WEEKLY_OBJECTIVES), exercisePerformance: {}, trainingDebt: [], sessionHistory: [] };
    const result = { id: "result", completedAt: date, session: workout, objectiveId: "lower-force", objectiveName: "Lower force", setLogs, summary };
    for (const options of [undefined, { athlete: DEFAULT_ATHLETE, state: TODAY_STATE }]) {
      const next = processSessionCompletion(progress, result, options).progress;
      expect(next.objectives.find(o => o.id === "lower-force")?.status).toBe("deferred");
      expect(next.trainingDebt.some(d => d.objectiveId === "lower-force" && !d.resolved)).toBe(true);
    }
  });

  it("does not allow completed ramps to create progression streaks or working weights", () => {
    const workout = session([entry("ramp-1", { rampSet: true }), entry("ramp-2", { rampSet: true }), entry("working", { prescription: { sets: 2, targetRPE: 7 } })]);
    const logs = { "ramp-1": [log(1, 10)], "ramp-2": [log(1, 20)], working: [log(1, 40), log(2, 40)] };
    const record = updateExercisePerformanceFromSession({}, workout, logs, date)[exercise.id];
    expect(record.sessionCount).toBe(1);
    expect(record.consecutiveUnderTarget).toBe(1);
    expect(record.lastWeight).toBe(40);
    expect(updateExercisePerformanceFromSession({}, workout, { "ramp-1": logs["ramp-1"], "ramp-2": logs["ramp-2"] }, date)).toEqual({});
  });

  it("counts a main mobility slot as mission work even when its phase is mobilize", () => {
    const mobility = entry("mobility", { sessionPhase: "mobilize" });
    expect(summarizeMissionWork(session([mobility]), { mobility: [log(1)] }).completionRate).toBe(1);
  });

  it("does not add maximal-power fatigue credit for a preparation drill", () => {
    const outcome: SessionExerciseOutcome = { sessionExerciseId: "drill", exerciseId: "drill", pattern: "sprint", category: "skill", completed: true, skipped: false, setsCompleted: 1, setsExpected: 1, exceededPrescription: false, failedPrescription: false };
    const base = { sessionDuration: 45, averageRPE: 6, completionRate: 1, previousFatigue: 30, readinessStatus: "green" as const };
    const working = calculateFatigue({ ...base, exerciseOutcomes: [outcome] });
    const preparation = calculateFatigue({ ...base, exerciseOutcomes: [{ ...outcome, preparation: true }] });
    expect(working - preparation).toBeCloseTo(2);
  });
});
