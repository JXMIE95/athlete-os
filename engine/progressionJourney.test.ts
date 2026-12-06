import { expect, it } from "vitest";
import { DEFAULT_ATHLETE } from "../data/athlete";
import { TODAY_STATE } from "../data/state";
import { WEEKLY_OBJECTIVES } from "../data/objectives";
import type { AthleteProgress } from "../types/athleteProgress";
import { findExerciseById } from "../data/exerciseLibrary";
import { selectExerciseForRequirement } from "./exerciseSelector";
import { findProgressionSwapOptions } from "./exerciseSwap";
import { getSetCount } from "../lib/sessionSets";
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
