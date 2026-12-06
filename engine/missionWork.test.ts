import { getExerciseTrend, formatExerciseTrendLine } from "../lib/exerciseHistory";
import { describe, expect, it } from "vitest";
import { prescribeExerciseLegacy } from "./prescriptionEngine";
import { DEFAULT_ATHLETE } from "../data/athlete";
import { TODAY_STATE } from "../data/state";
import { WEEKLY_OBJECTIVES } from "../data/objectives";
import { findExerciseById } from "../data/exerciseLibrary";
import { calculateFatigue, calculateSessionFatigueLoad, calculateRecovery, analyzeExerciseOutcomes, processCompletedSession, recommendBlueprintSwitch } from "./adaptationEngine";
import { processSessionCompletion, summarizeSession } from "./sessionResults";
import { summarizeMissionWork, summarizeDeliveredWork, updateExercisePerformanceFromSession } from "./sessionProgressUpdates";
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

describe("fatigue and evidence integrity", () => {
  it("decays fatigue according to elapsed time, including same-day sessions", () => {
    const input = { sessionDuration: 60, averageRPE: 6, completionRate: 1, previousFatigue: 50, readinessStatus: "green" as const, exerciseOutcomes: [] };
    const gross = calculateSessionFatigueLoad(input);
    expect(calculateFatigue({ ...input, elapsedDays: 0 })).toBeCloseTo(50 + gross, 1);
    expect(calculateFatigue({ ...input, elapsedDays: 2 })).toBeCloseTo(42 + gross, 1);
    expect(calculateSessionFatigueLoad({ ...input, previousFatigue: 100 })).toBe(gross);
    expect(calculateFatigue({ ...input, completionRate: 0, elapsedDays: 2 })).toBe(42);
  });

  it("joins learning evidence to working exercises by ID, not array position", () => {
    const other = findExerciseById("bench-press")!;
    const workout = session([entry("ramp", { rampSet: true }), entry("working"), entry("other", { exercise: other })]);
    const setLogs = { ramp: [log(1, 20)], working: [log(1, 40, "missed")], other: [log(1, 40)] };
    const progress: AthleteProgress = { objectives: structuredClone(WEEKLY_OBJECTIVES), exercisePerformance: {}, trainingDebt: [], sessionHistory: [] };
    const result = { id: "learning-evidence", completedAt: date, session: workout, objectiveId: "lower-force", objectiveName: "Lower force", setLogs, summary: summarizeSession(workout, setLogs) };
    const next = processSessionCompletion(progress, result, { athlete: DEFAULT_ATHLETE, state: TODAY_STATE }).progress;
    expect(next.learning?.exercisePreferences[exercise.id]?.skipCount).toBe(1);
    expect(next.learning?.exercisePreferences[exercise.id]?.successCount).toBe(0);
    expect(next.learning?.exercisePreferences[other.id]?.successCount).toBe(1);
    const snapshot = structuredClone(next.learning);
    processSessionCompletion(next, { ...result, id: "second", completedAt: "2026-07-18T10:00:00Z" }, { athlete: DEFAULT_ATHLETE, state: TODAY_STATE });
    expect(next.learning).toEqual(snapshot);
  });

  it("does not treat a successful deload as evidence for working-load progression", () => {
    const workout = { ...session([entry("working")]), isDeloadSession: true };
    const logs = { working: [log(1, 40)] };
    const record = updateExercisePerformanceFromSession({}, workout, logs, date)[exercise.id];
    expect(record.lastWeight).toBe(40);
    expect(record.consecutiveUnderTarget).toBe(0);
    expect(record.lastRPE).toBeUndefined();
    const progress: AthleteProgress = { objectives: structuredClone(WEEKLY_OBJECTIVES), exercisePerformance: {}, trainingDebt: [], sessionHistory: [] };
    const result = { id: "deload", completedAt: date, session: workout, objectiveId: "lower-force", objectiveName: "Lower force", setLogs: logs, readinessStatus: "green" as const, summary: summarizeSession(workout, logs) };
    const next = processSessionCompletion(progress, result, { athlete: DEFAULT_ATHLETE, state: TODAY_STATE }).progress;
    expect(next.adaptation?.progressionFlags).toEqual([]);
    expect(next.adaptation?.consecutiveStrongSessions).toBe(0);
  });
});

describe("delivered training dose", () => {
  it("weights timed aerobic work by duration and excludes missed and duplicate sets", () => {
    const workout = session([
      entry("strength", { prescription: { sets: 4, estimatedMinutes: 12, targetRPE: 7 } }),
      entry("aerobic", { prescription: { duration: "20 min", estimatedMinutes: 20, targetRPE: 4 } }),
    ]);
    const logs = {
      strength: [{ ...log(1), actualRPE: 8 }, { ...log(1), actualRPE: 8 }, log(2, 40, "missed"), log(9)],
      aerobic: [{ ...log(1), actualRPE: 4 }],
    };
    const delivered = summarizeDeliveredWork(workout, logs);
    expect(delivered.estimatedCompletedMinutes).toBe(23);
    expect(delivered.timeWeightedRPE).toBeCloseTo((3 * 8 + 20 * 4) / 23);
    expect(summarizeDeliveredWork(workout, {})).toEqual({ estimatedCompletedMinutes: 0, timeWeightedRPE: undefined });
  });
});

describe("recovery estimate stability", () => {
  const normal = { sleepHours: 7, energy: 7, soreness: 3, stress: 4, painSeverity: 3, sessionFatigueAdded: 10 };
  const iterate = (input: typeof normal, previousRecovery: number) => {
    for (let i = 0; i < 100; i++) previousRecovery = calculateRecovery({ ...input, previousRecovery });
    return previousRecovery;
  };
  it("does not drift to zero or 100 from repeated identical observations", () => {
    expect(iterate(normal, 65)).toBeCloseTo(64, 0);
    expect(iterate(normal, 0)).toBeGreaterThan(60);
    expect(iterate(normal, 100)).toBeLessThan(70);
  });
  it("remains responsive to poor sleep, soreness and genuine training strain", () => {
    const poor = { ...normal, sleepHours: 4, energy: 3, soreness: 8, stress: 8, painSeverity: 6, sessionFatigueAdded: 15 };
    expect(iterate(poor, 65)).toBeLessThan(30);
    expect(calculateRecovery({ ...normal, previousRecovery: 65, sessionFatigueAdded: 20 })).toBeLessThan(calculateRecovery({ ...normal, previousRecovery: 65, sessionFatigueAdded: 5 }));
  });
});

describe("progression after incomplete working sets", () => {
  const state = { ...structuredClone(TODAY_STATE), availableMinutes: 60, soreness: 4 };
  for (const area of Object.values(state.pain)) area.hasPain = false;
  const athlete = { ...DEFAULT_ATHLETE, goals: ["athletic_performance" as const] };
  const readiness = { score: 100, status: "green" as const, limitingFactors: [] };
  const priorRx = prescribeExerciseLegacy({ athlete, state, exercise, readiness }).prescription;
  const workout = session([entry("work", { prescription: priorRx })]);
  const previous = { [exercise.id]: { exerciseId: exercise.id, sessionCount: 2, lastCompletedAt: date,
    lastWeight: 40, lastTargetRPE: 7, lastRPE: 5, consecutiveUnderTarget: 2 } };

  function nextLoad(logs: SetLog[]) {
    const history = updateExercisePerformanceFromSession(previous, workout, { work: logs }, date);
    const record = history[exercise.id];
    const { prescription } = prescribeExerciseLegacy({ athlete, state, exercise,
      readiness: { score: 100, status: "green", limitingFactors: [] }, performance: record });
    return { record, prescription };
  }

  it.each([
    ["unlogged final set", [log(1), log(2), log(3)]],
    ["missed final set", [log(1), log(2), log(3), log(4, 40, "missed")]],
    ["all sets missed", [1, 2, 3, 4].map(n => log(n, 40, "missed"))],
    ["exercise skipped", []],
    ["duplicate set number", [log(1), log(1), log(2), log(3)]],
  ] as const)("holds the last working load after %s", (_, logs) => {
    const { record, prescription } = nextLoad([...logs]);
    expect(record.consecutiveUnderTarget).toBe(0);
    expect(prescription.targetWeight).toBe(40);
    expect(prescription.loadReason).toContain("missed or unlogged");
  });

  it("retains a reduction earned by excessive effort on completed work", () => {
    expect(nextLoad([{ ...log(1), actualRPE: 9 }]).prescription.targetWeight).toBe(35);
  });

  it("resumes progression after a subsequent fully completed exercise", () => {
    const { record } = nextLoad([]);
    const restored = updateExercisePerformanceFromSession({ [exercise.id]: record }, workout,
      { work: [1, 2, 3, 4].map(n => log(n)) }, date)[exercise.id];
    expect(restored.lastWorkIncomplete).toBe(false);
    expect(restored.consecutiveUnderTarget).toBe(1);
    expect(prescribeExerciseLegacy({ athlete, state, exercise,
      readiness: { score: 100, status: "green", limitingFactors: [] }, performance: restored }).prescription.targetWeight).toBe(45);
  });
});

describe("form quality across the coaching loop", () => {
  it("does not reward low RPE when form broke down, and gives a quality-first recommendation", () => {
    const workout = session([entry("work", { prescription: { sets: 2, targetRPE: 7 } })]);
    const logs = { work: [{ ...log(1), formBreakdown: true }, log(2)] };
    const progress: AthleteProgress = { objectives: structuredClone(WEEKLY_OBJECTIVES), exercisePerformance: {}, trainingDebt: [], sessionHistory: [] };
    const result = { id: "quality", completedAt: date, session: workout, objectiveId: "lower-force", objectiveName: "Lower force", readinessStatus: "green" as const, setLogs: logs, summary: summarizeSession(workout, logs) };
    const outcome = analyzeExerciseOutcomes(result)[0];
    expect(outcome.formBreakdown).toBe(true);
    expect(outcome.exceededPrescription).toBe(false);
    expect(outcome.failedPrescription).toBe(true);
    const next = processSessionCompletion(progress, result, { athlete: DEFAULT_ATHLETE, state: TODAY_STATE }).progress;
    expect(next.adaptation?.progressionFlags).toEqual([]);
    expect(next.adaptation?.consecutiveStrongSessions).toBe(0);
    expect(next.adaptation?.regressionFlags.some(f => f.exerciseId === exercise.id && f.dimension === "movement_quality")).toBe(true);
    expect(next.learning?.exercisePreferences[exercise.id]?.successCount).toBe(0);
    expect(next.learning?.exercisePreferences[exercise.id]?.failureCount).toBe(1);
    expect(next.learning?.exercisePreferences[exercise.id]?.preferenceScore).toBe(0);
    expect(next.learning?.movementPreferences.squat?.qualityTrend).toBeLessThan(0);
  });

  it("does not interpret uncompleted sets as exceeding a prescription", () => {
    const workout = session([entry("work", { prescription: { sets: 4, targetRPE: 7 } })]);
    const logs = { work: [log(1), log(2), log(3)] };
    const outcome = analyzeExerciseOutcomes({ id: "partial", completedAt: date, session: workout, objectiveId: "lower-force",
      objectiveName: "Lower force", setLogs: logs, summary: summarizeSession(workout, logs) })[0];
    expect(outcome.exceededPrescription).toBe(false);
  });
});

describe("actual timed work and primary mission evidence", () => {
  it("does not treat five minutes of a twenty-minute aerobic block as a completed mission", () => {
    const conditioning = findExerciseById("bike-zone2")!;
    const work = entry("aerobic", { exercise: conditioning, slotPriority: "primary",
      prescription: { duration: "20 min", estimatedMinutes: 20, targetRPE: 5 } });
    const supports = Array.from({ length: 6 }, (_, index) => entry("support-" + index, { slotPriority: "accessory", prescription: { sets: 1 } }));
    const workout = session([work, ...supports]);
    const setLogs = { aerobic: [{ ...log(1), actualDurationSeconds: 300, actualRPE: 4 }],
      ...Object.fromEntries(supports.map(item => [item.id, [log(1)]])) };
    expect(summarizeSession(workout, setLogs).completionRate).toBeGreaterThan(0.7);
    expect(summarizeMissionWork(workout, setLogs).completionRate).toBe(0.25);
    const result = { id: "short-aerobic", completedAt: date, session: workout, objectiveId: "zone-2", objectiveName: "Zone 2", setLogs, summary: summarizeSession(workout, setLogs) };
    const outcomes = analyzeExerciseOutcomes(result);
    expect(outcomes[0].setsCompleted).toBe(0.25);
    expect(outcomes[0].completed).toBe(false);
    expect(outcomes[0].exceededPrescription).toBe(false);
    const progress: AthleteProgress = { objectives: structuredClone(WEEKLY_OBJECTIVES), exercisePerformance: {}, trainingDebt: [], sessionHistory: [] };
    expect(processSessionCompletion(progress, result).progress.objectives.find(o => o.id === "zone-2")?.status).not.toBe("completed");
  });
  it("uses reported duration for fatigue but accepts legacy logs without it", () => {
    const workout = session([entry("timed", { prescription: { duration: "20-30 min zone 2", estimatedMinutes: 30, targetRPE: 5 } })]);
    expect(summarizeDeliveredWork(workout, { timed: [{ ...log(1), actualDurationSeconds: 1200, actualRPE: 4 }] })).toEqual({ estimatedCompletedMinutes: 20, timeWeightedRPE: 4 });
    expect(summarizeMissionWork(workout, { timed: [{ ...log(1), actualDurationSeconds: 1200 }] }).completionRate).toBe(1);
    expect(summarizeDeliveredWork(workout, { timed: [log(1)] }).estimatedCompletedMinutes).toBe(30);
    expect(summarizeDeliveredWork(workout, { timed: [{ ...log(1), actualDurationSeconds: NaN }] }).estimatedCompletedMinutes).toBe(30);
  });
  it("does not create a load progression streak when actual reps fall short of the prescribed range", () => {
    const workout = session([entry("working", { prescription: { sets: 2, reps: "6-8", targetRPE: 7 } })]);
    const logs = { working: [{ ...log(1, 40), actualReps: 3 }, { ...log(2, 40), actualReps: 3 }] };
    expect(summarizeMissionWork(workout, logs).completionRate).toBe(0.5);
    const record = updateExercisePerformanceFromSession({}, workout, logs, date)[exercise.id];
    expect(record.lastWorkIncomplete).toBe(true);
    expect(record.consecutiveUnderTarget).toBe(0);
  });
  it("does not require optional filler to complete a primary mission", () => {
    const workout = session([entry("primary", { slotPriority: "primary" }), entry("filler", { slotPriority: "filler" })]);
    expect(summarizeMissionWork(workout, { primary: [log(1)], filler: [log(1, 40, "missed")] }).completionRate).toBe(1);
  });
});

it("isolates load progression when the previous working prescription is known", () => {
  const readiness = { score: 95, status: "green" as const, limitingFactors: [] };
  const athlete = { ...DEFAULT_ATHLETE, trainingAge: "advanced" as const, goals: ["athletic_performance" as const] };
  const state = structuredClone(TODAY_STATE);
  for (const area of Object.values(state.pain)) { area.hasPain = false; area.severity = 0; }
  const input = { athlete, state, readiness, exercise, blueprintId: "strength" as const };
  const previous = prescribeExerciseLegacy(input).prescription;
  const history = { exerciseId: exercise.id, lastCompletedAt: date, sessionCount: 3,
    lastWeight: 40, lastTargetRPE: 7, lastRPE: 5, lastPrescription: previous };
  const raised = prescribeExerciseLegacy({ ...input, performance: history }).prescription;
  expect(raised.targetWeight).toBe(45);
  expect(raised.targetRPE).toBeLessThanOrEqual(previous.targetRPE!);
  const modified = prescribeExerciseLegacy({ ...input, performance: { ...history, lastPrescription: { ...previous, sets: 1 } } }).prescription;
  expect(modified.targetWeight).toBe(40);
  expect(modified.loadReason).toContain("progress one variable at a time");
});

it("shows actual working history rather than ramp weights or unrecorded planned loads", () => {
  const workout = session([entry("ramp", { rampSet: true }), entry("work", { prescription: { sets: 2, targetWeight: 50 } })]);
  const setLogs = { ramp: [log(1, 20)], work: [{ ...log(1), actualWeight: undefined, targetWeight: 50, actualRPE: 6 }] };
  const result = { id: "trend", completedAt: date, session: workout, objectiveId: "lower-force", objectiveName: "Lower force", setLogs, summary: summarizeSession(workout, setLogs) };
  const entries = getExerciseTrend(exercise.id, [{ ...result, completedAt: "invalid" }, { ...result, completedAt: "2026-07-17T10:00:00Z" }, result], 3, new Date(date));
  expect(entries).toHaveLength(1);
  expect(entries[0].weight).toBeUndefined();
  expect(entries[0].rpe).toBe(6);
  expect(entries[0].incomplete).toBe(true);
  expect(formatExerciseTrendLine(entries)).not.toContain("50kg");
  expect(formatExerciseTrendLine(entries)).not.toContain("20kg");
});

describe("consistent coaching recommendations", () => {
  const progress: AthleteProgress = { objectives: structuredClone(WEEKLY_OBJECTIVES), exercisePerformance: {}, trainingDebt: [], sessionHistory: [] };
  it("describes a fatigue-triggered blueprint downgrade as regression, not progression", () => {
    const workout = session([entry("work")]);
    const logs = { work: [log(1)] };
    const result = { id: "fatigue-downgrade", completedAt: date, session: workout, objectiveId: "lower-force",
      objectiveName: "Lower force", readinessStatus: "green" as const, setLogs: logs, summary: summarizeSession(workout, logs) };
    const input = { athlete: DEFAULT_ATHLETE, state: TODAY_STATE, progress, result, blueprintId: "strength" as const };
    const initial = processCompletedSession(input);
    const next = processCompletedSession({ ...input, progress: { ...progress,
      adaptation: { ...initial.adaptation, fatigue: 95, lastAdaptedAt: date } } });
    expect(next.blueprintRecommendation).toMatchObject({ shouldSwitch: true, from: "strength", to: "athletic-foundation" });
    expect(next.blueprintRecommendation.reasons[0]).toContain("elevated fatigue");
    expect(next.nextSessionRecommendations.some(r => r.kind === "blueprint_regression")).toBe(true);
    expect(next.nextSessionRecommendations.some(r => r.kind === "blueprint_progression")).toBe(false);
    expect(recommendBlueprintSwitch({ athlete: { ...DEFAULT_ATHLETE, trainingAge: "advanced" }, blueprintId: "athletic-foundation",
      adaptation: { ...next.adaptation, fatigue: 95, blueprintProgress: 95 }, consecutiveStrongSessions: 5,
      consecutiveWeakSessions: 0, trainingDebt: [] }).shouldSwitch).toBe(false);
  });
  it("does not encourage load increases after deloads or partial work", () => {
    for (const [workout, logs] of [
      [{ ...session([entry("work")]), isDeloadSession: true }, { work: [log(1)] }],
      [session([entry("work", { prescription: { sets: 2, targetRPE: 7 } })]), { work: [log(1)] }],
    ] as const) {
      const setLogs = structuredClone(logs) as SessionSetLogs;
      const result = { id: "hold", completedAt: date, session: workout, objectiveId: "lower-force", objectiveName: "Lower force",
        readinessStatus: "green" as const, setLogs, summary: summarizeSession(workout, setLogs) };
      const outcome = processSessionCompletion(progress, result, { athlete: DEFAULT_ATHLETE, state: TODAY_STATE });
      expect(outcome.messages.some(m => m.includes("load may increase"))).toBe(false);
    }
  });
});

it("only reports debt repayment when an actual objective debt was resolved", () => {
  const workout = session([entry("work")]);
  const logs = { work: [log(1)] };
  const progress: AthleteProgress = { objectives: structuredClone(WEEKLY_OBJECTIVES), exercisePerformance: {}, trainingDebt: [], sessionHistory: [] };
  const result = { id: "debt-feedback", completedAt: date, session: workout, objectiveId: "lower-force",
    objectiveName: "Lower force", readinessStatus: "green" as const, setLogs: logs, summary: summarizeSession(workout, logs) };
  for (const options of [undefined, { athlete: DEFAULT_ATHLETE, state: TODAY_STATE }]) {
    const noDebt = processSessionCompletion(progress, result, options);
    expect(noDebt.messages.some(m => m.includes("debt for this objective was cleared"))).toBe(false);
    const existing = processSessionCompletion({ ...progress, trainingDebt: [
      { id: "existing", objectiveId: "lower-force", amount: 20, priority: 50, createdWeek: 1, reason: "reduced_volume", resolved: false },
    ] }, result, options);
    expect(existing.progress.trainingDebt[0].resolved).toBe(true);
    expect(existing.messages.some(m => m.includes("debt for this objective was cleared"))).toBe(true);
    const recovery = processSessionCompletion(progress, { ...result, objectiveId: "recovery-movement",
      session: { ...workout, isRecoverySession: true } }, options);
    expect(recovery.messages.some(m => /training debt|load may increase/i.test(m))).toBe(false);
    expect(recovery.progress.trainingDebt).toEqual([]);
  }
});

it("does not process the same completion twice, even without a cloud account", () => {
  const workout = session([entry("work")]);
  const logs = { work: [log(1)] };
  const progress: AthleteProgress = { objectives: structuredClone(WEEKLY_OBJECTIVES), exercisePerformance: {}, trainingDebt: [], sessionHistory: [] };
  const result = { id: "retry-completion", completedAt: date, session: workout, objectiveId: "lower-force",
    objectiveName: "Lower force", readinessStatus: "green" as const, setLogs: logs, summary: summarizeSession(workout, logs) };
  for (const options of [undefined, { athlete: DEFAULT_ATHLETE, state: TODAY_STATE }]) {
    const first = processSessionCompletion(progress, result, options);
    const second = processSessionCompletion(first.progress, { ...result, completedAt: "2026-07-17T10:00:00Z" }, options);
    expect(second.progress).toBe(first.progress);
    expect(second.progress.sessionHistory).toHaveLength(1);
    expect(second.messages).toEqual(["Session already saved."]);
    if (options) expect(second.progress.learning?.sessionsProcessed).toBe(1);
  }
});
