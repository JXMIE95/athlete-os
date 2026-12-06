import { expect, it } from "vitest";
import { DEFAULT_ATHLETE } from "../data/athlete";
import { TODAY_STATE } from "../data/state";
import { WEEKLY_OBJECTIVES } from "../data/objectives";
import type { AthleteProgress } from "../types/athleteProgress";
import { findExerciseById } from "../data/exerciseLibrary";
import { selectExerciseForRequirement } from "./exerciseSelector";
import { findProgressionSwapOptions } from "./exerciseSwap";
import { getSetCount } from "../lib/sessionSets";
import { calculateQualityDebt } from "./trainingDebtEngine";
import { prescribeExerciseLegacy } from "./prescriptionEngine";
import { buildSession } from "./sessionBuilder";
import { processSessionCompletion, summarizeSession } from "./sessionResults";
import { buildWeekPlan } from "./weekPlanEngine";

const athlete = { ...DEFAULT_ATHLETE, trainingAge: "beginner" as const, trainingDays: [1, 3] };
const mission = WEEKLY_OBJECTIVES[0];
const state = structuredClone(TODAY_STATE);
for (const joint of Object.values(state.pain)) joint.hasPain = false;
const now = new Date(2026, 6, 15, 12);
const completedAt = new Date(2026, 6, 13, 12).toISOString();

function completeWorkout(formBreakdown: boolean, exerciseId = "goblet-squat") {
  const progress: AthleteProgress = {
    objectives: structuredClone(WEEKLY_OBJECTIVES), exercisePerformance: {}, sessionHistory: [], trainingDebt: [],
    onboarding: { blueprintId: "strength", foundationWeekActive: true, completedAt, trainingDays: [1, 3],
      starterProgram: { title: "Starter", totalSessions: 2, week: 1, progressionPath: [],
        slots: [1, 2].map(day => ({ day, phase: "strength", exerciseId, rationale: "Squat pattern" })) } },
  };
  const { session } = buildSession({ athlete, state, mission, onboarding: progress.onboarding });
  const logs = Object.fromEntries(session.exercises.map(entry => [entry.id,
    Array.from({ length: getSetCount(entry.prescription) }, (_, i) => ({
      setNumber: i + 1, quality: "good" as const, actualWeight: 20, targetRPE: 7, actualRPE: 5, completedAt,
      formBreakdown: formBreakdown && i === 0 && entry.exercise.id === exerciseId,
    }))]));
  return processSessionCompletion(progress, { id: "first", completedAt, session, objectiveId: mission.id,
    objectiveName: mission.name, setLogs: logs, summary: summarizeSession(session, logs) }, { athlete, state }).progress;
}

it.each(["form", "comfortable", "equipment", "pain"])("carries a completed workout into the next starter prescription and dashboard (%s)", scenario => {
  const progress = completeWorkout(scenario === "form", scenario === "pain" ? "single-leg-hip-bridge" : "goblet-squat");
  const profile = scenario === "equipment" ? { ...athlete, equipmentAccess: ["bodyweight" as const] } : athlete;
  const checkIn = structuredClone(state);
  if (scenario === "pain") checkIn.pain.hip = { hasPain: true, severity: 8 };
  const today = buildWeekPlan({ athlete: profile, state: checkIn, progress, now }).days.find(day => day.status === "today")!;
  expect(today.mission).toBeTruthy();
  const { session } = buildSession({ ...progress, athlete: profile, state: checkIn, mission: today.mission!, evaluatedAt: now.toISOString() });
  const item = session.exercises.find(e => e.foundationSlot && !e.rampSet)!;
  const preview = today.exercises.find(e => e.isStarter && !e.isRamp && e.name === item.exercise.name)!;
  if (scenario === "pain") {
    expect(item.exercise.id).not.toBe("single-leg-hip-bridge");
    expect(item.exercise.contraindications).not.toContain("hip");
    expect(preview.replacementReason).toMatch(/pain.*pattern/);
    return;
  }
  if (scenario === "equipment") {
    expect(item.exercise.id).toBe("bodyweight-squat");
    expect(preview.replacementReason).toMatch(/equipment.*squat/);
    return;
  }
  expect(item.exercise.id).toBe("goblet-squat");
  expect(item.exercise.difficulty).toBeLessThanOrEqual(3);
  expect(item.prescription.targetWeight).toBe(scenario === "form" ? 20 : 25);
  expect(preview.prescription).toContain(`${item.prescription.targetWeight} kg`);
  expect(preview.loadReason).toEqual(item.prescription.loadReason);
  expect(preview.loadReason).toMatch(scenario === "form" ? /form broke down/ : /increased/);
});


it.each([false, true])("limits a beginner's next variation to one eligible tier and gates it on form (%s)", breakdown => {
  const progress = completeWorkout(breakdown, "single-leg-hip-bridge");
  const currentExercise = progress.sessionHistory[0].session.exercises.find(e => e.exercise.id === "single-leg-hip-bridge")!.exercise;
  const options = findProgressionSwapOptions({ athlete, state, currentExercise, missionIntent: "develop_lower_force",
    lastFormBreakdown: progress.exercisePerformance[currentExercise.id].lastFormBreakdown });
  if (breakdown) expect(options).toEqual([]);
  else {
    expect(options.map(o => o.exercise.id)).toContain("single-leg-hip-thrust");
    for (const { exercise } of options) {
      expect(exercise.difficulty).toBe(currentExercise.difficulty + 1);
      expect(exercise.difficulty).toBeLessThanOrEqual(3);
    }
  }
});

it("prefers the documented safe regression after repeated excessive effort", () => {
  const requirement = { id: "squat", pattern: "squat" as const, qualities: ["strength" as const],
    intent: "develop_lower_force" as const, priority: "required" as const, rationale: "Working squat" };
  const current = findExerciseById("front-squat")!;
  const context = { athlete: { ...athlete, trainingAge: "advanced" as const }, state,
    readiness: { score: 95, status: "green" as const, limitingFactors: [] },
    blueprintId: "strength" as const, missionIntent: "develop_lower_force" as const,
    exercisePerformance: { [current.id]: { exerciseId: current.id, lastCompletedAt: completedAt, sessionCount: 2, consecutiveOverTarget: 2 } } };
  const result = selectExerciseForRequirement(requirement, context, { category: "strength" });
  expect(result.exercise?.id).toBe("goblet-squat");
  expect(result.reasons.join(" ")).toContain("regression after repeated excessive effort");
  const excluded = selectExerciseForRequirement(requirement, { ...context, excludeExerciseIds: new Set(["goblet-squat"]) }, { category: "strength" });
  expect(excluded.exercise?.id).not.toBe("goblet-squat");
  const newer = selectExerciseForRequirement(requirement, { ...context, exercisePerformance: {
    ...context.exercisePerformance, "goblet-squat": { exerciseId: "goblet-squat", lastCompletedAt: now.toISOString(), sessionCount: 1 },
  } }, { category: "strength" });
  expect(newer.topCandidates[0]?.factors).not.toContain("regression after repeated excessive effort");
});

it("carries an explicitly observed position failure into safe linked regression and the next prescription", () => {
  const exercise = findExerciseById("front-squat")!;
  const session = { id: "quality", title: "Quality", week: 1, day: 1, mission: "Lower force", duration: 20, focus: [],
    exercises: [{ id: "working", exercise, prescription: { sets: 2, targetRPE: 7 }, selectionReason: "fixture" }] };
  const setLogs = { working: [
    { setNumber: 1, quality: "good" as const, actualWeight: 50, actualRPE: 5, completedAt, movementIssues: ["position", "repeatability"] as const },
    { setNumber: 2, quality: "good" as const, actualWeight: 50, actualRPE: 5, completedAt }
  ].map(log => ({ ...log, movementIssues: log.movementIssues ? [...log.movementIssues] : undefined })) };
  const progress: AthleteProgress = { objectives: structuredClone(WEEKLY_OBJECTIVES), exercisePerformance: {}, sessionHistory: [], trainingDebt: [] };
  const profile = { ...athlete, trainingAge: "advanced" as const };
  const next = processSessionCompletion(progress, { id: "quality-result", completedAt, session, objectiveId: mission.id, objectiveName: mission.name, readinessStatus: "green", setLogs, summary: summarizeSession(session, setLogs) }, { athlete: profile, state }).progress;
  const performance = next.exercisePerformance[exercise.id];
  expect(performance.lastMovementIssues).toEqual(["position", "repeatability"]);
  expect(performance.lastFormBreakdown).toBe(true);
  expect(performance.consecutiveUnderTarget).toBe(0);
  expect(next.adaptation?.progressionFlags).toEqual([]);
  expect(next.adaptation?.regressionFlags.some(flag => flag.message.includes("Lost alignment or position"))).toBe(true);
  const requirement = { id: "squat", pattern: "squat" as const, qualities: ["strength" as const], intent: "develop_lower_force" as const, priority: "required" as const, rationale: "Own the pattern" };
  const readiness = { score: 95, status: "green" as const, limitingFactors: [] };
  const result = selectExerciseForRequirement(requirement, { athlete: profile, state, readiness, blueprintId: "strength", missionIntent: "develop_lower_force", exercisePerformance: next.exercisePerformance }, { category: "strength" });
  expect(result.exercise?.id).toBe("goblet-squat");
  expect(result.reasons.join(" ")).toContain("observed movement-quality issue");
  const repeat = prescribeExerciseLegacy({ exercise, athlete: profile, state, readiness, performance, blueprintId: "strength" }).prescription;
  const normal = prescribeExerciseLegacy({ exercise, athlete: profile, state, readiness, blueprintId: "strength" }).prescription;
  expect(repeat.targetWeight).toBeLessThanOrEqual(50);
  expect(repeat.targetRPE).toBeLessThanOrEqual(6);
  expect(repeat.tempo).toBe("3111");
  expect(repeat.sets).toBeLessThan(normal.sets!);
});

it("records a painful stopped first attempt even without any completed set", () => {
  const exercise = findExerciseById("front-squat")!;
  const session = { id: "stopped", title: "Stopped", mission: "Lower force", week: 1, day: 1, duration: 15, focus: [],
    exercises: [{ id: "working", exercise, prescription: { sets: 2, targetRPE: 7 }, selectionReason: "fixture" }] };
  const setLogs = { working: [{ setNumber: 1, quality: "missed" as const, completedAt, movementIssues: ["pain_free" as const] }] };
  const progress: AthleteProgress = { objectives: structuredClone(WEEKLY_OBJECTIVES), exercisePerformance: {}, sessionHistory: [], trainingDebt: [] };
  const next = processSessionCompletion(progress, { id: "stopped-result", completedAt, session, objectiveId: mission.id, objectiveName: mission.name, setLogs, summary: summarizeSession(session, setLogs) }).progress;
  expect(next.exercisePerformance[exercise.id].lastMovementIssues).toEqual(["pain_free"]);
  expect(next.exercisePerformance[exercise.id].lastWeight).toBeUndefined();
  expect(next.exercisePerformance[exercise.id].lastWorkIncomplete).toBe(true);
});

it("retains strength-quality debt after a form failure despite physically completing all sets", () => {
  const exercise = findExerciseById("goblet-squat")!;
  const session = { id: "strength", title: "Strength", mission: "Lower force", week: 1, day: 1, duration: 15, focus: [],
    exercises: [{ id: "work", exercise, prescription: { sets: 2 }, selectionReason: "fixture" }] };
  const good = { setNumber: 1, quality: "good" as const, completedAt };
  const result = (failed: boolean) => {
    const setLogs = { work: [{ ...good, movementIssues: failed ? ["control" as const] : undefined }, { ...good, setNumber: 2 }] };
    return { id: "strength-result", completedAt, session, objectiveId: mission.id, objectiveName: mission.name, setLogs, summary: summarizeSession(session, setLogs) };
  };
  expect(result(true).summary.completionRate).toBe(1);
  const valid = calculateQualityDebt({ completedSessions: [result(false)], evaluatedAt: now.toISOString() }, {});
  const invalid = calculateQualityDebt({ completedSessions: [result(true)], evaluatedAt: now.toISOString() }, {});
  expect(invalid.strength ?? 0).toBeGreaterThan(valid.strength ?? 0);
});

it("keeps the weekly preview aligned with the next actual Foundation Week session after extra recovery", () => {
  const progress = completeWorkout(false);
  const first = progress.sessionHistory[0];
  const recovery = { ...first, id: "extra-recovery", objectiveId: "recovery-movement", session: { ...first.session, id: "extra-recovery", isRecoverySession: true } };
  const withRecovery = { ...progress, sessionHistory: [recovery, first] };
  const today = buildWeekPlan({ athlete, state, progress: withRecovery, now }).days.find(day => day.status === "today")!;
  expect(today.sessionTitle).toContain("Day 2");
  expect(today.exercises.some(e => e.isStarter && !e.isRamp)).toBe(true);
});

it("uses an eligible same-pattern starter regression after a recorded specific movement issue", () => {
  const progress = completeWorkout(false);
  const performance = progress.exercisePerformance["goblet-squat"];
  const updated = { ...progress, exercisePerformance: { ...progress.exercisePerformance, "goblet-squat": {
    ...performance, lastFormBreakdown: true, lastMovementIssues: ["position" as const],
  } } };
  const { session } = buildSession({ ...updated, athlete, state, mission, evaluatedAt: now.toISOString() });
  const main = session.exercises.find(e => e.foundationSlot && !e.rampSet);
  expect(main?.exercise.id).toBe("bodyweight-squat");
  expect(main?.selectionReason).toContain("previous movement-quality issues");
});
