import { describe, expect, it } from "vitest";
import { DEFAULT_ATHLETE } from "../data/athlete";
import { TODAY_STATE } from "../data/state";
import { WEEKLY_OBJECTIVES } from "../data/objectives";
import { EXERCISES, findExerciseById } from "../data/exerciseLibrary";
import { buildDecision, buildScheduledDecision } from "./decisionEngine";
import { buildSession } from "./sessionBuilder";
import { prescribeExerciseLegacy } from "./prescriptionEngine";
import { getSetCount } from "../lib/sessionSets";
import { resolveDeloadReadiness, type ReadinessReport } from "./readiness";
import { findProgressionSwapOptions } from "./exerciseSwap";
import type { CompletedSessionResult } from "../types/sessionResult";

const date = "2026-07-16T10:00:00Z";
const athlete = { ...DEFAULT_ATHLETE, goals: ["athletic_performance" as const] };
const state = structuredClone(TODAY_STATE);
for (const area of Object.keys(state.pain) as (keyof typeof state.pain)[]) state.pain[area] = { hasPain: false, severity: 0 };
const green: ReadinessReport = { score: 90, status: "green", limitingFactors: [] };
const red: ReadinessReport = { score: 40, status: "red", limitingFactors: [] };
const amber: ReadinessReport = { score: 65, status: "amber", limitingFactors: [] };
const capacity = WEEKLY_OBJECTIVES.find(o => o.id === "zone-2")!;
const strength = WEEKLY_OBJECTIVES.find(o => o.id === "lower-force")!;
const exercise = findExerciseById("goblet-squat")!;
const performance = { exerciseId: exercise.id, lastCompletedAt: date, sessionCount: 3, lastWeight: 50, lastRPE: 5, lastTargetRPE: 7 };
function previous(completedAt: string, readinessStatus: "red" | "green"): CompletedSessionResult {
  return { id: completedAt, completedAt, readinessStatus, objectiveId: strength.id, objectiveName: strength.name,
    session: { id: "previous", title: "Previous", mission: strength.name, week: 1, day: 1, focus: [], duration: 40, exercises: [] },
    setLogs: {}, summary: { totalSets: 1, completedSets: 1, missedSets: 0, completionRate: 1 } };
}
const explosive = ["sprint", "jump", "throw", "change_direction", "decelerate", "land"];

describe("deload and low-stress mission rules", () => {
  it("requires a deload after two consecutive red sessions, not after a future session", () => {
    expect(resolveDeloadReadiness(red, state, [previous("2026-07-14T10:00:00Z", "red")], date).deloadRequired).toBe(true);
    expect(resolveDeloadReadiness(red, state, [previous("2026-07-17T10:00:00Z", "red"), previous("2026-07-15T10:00:00Z", "green")], date).deloadRequired).not.toBe(true);
    expect(resolveDeloadReadiness(green, state, [previous("2026-07-14T10:00:00Z", "red")], date).deloadRequired).not.toBe(true);
  });

  it("prioritises a recovery mission even when a harder mission is scheduled", () => {
    const input = { athlete, state: { ...state, deloadRequested: true }, objectives: structuredClone(WEEKLY_OBJECTIVES), readinessOverride: green, evaluatedAt: date };
    for (const decision of [buildDecision(input), buildScheduledDecision({ ...input, scheduledObjective: strength })]) {
      expect(decision.readiness.deloadRequired).toBe(true);
      expect(["develop_capacity", "improve_mobility", "restore_recovery"]).toContain(decision.chosenObjective.intent);
    }
  });

  it("reduces final working sets by approximately 30 percent and holds load", () => {
    const input = { exercise, athlete, state, readiness: green, performance, mission: strength, blueprintId: "strength" as const };
    const normal = prescribeExerciseLegacy(input).prescription;
    const deload = prescribeExerciseLegacy({ ...input, readiness: { ...green, deloadRequired: true } }).prescription;
    expect(normal.targetWeight).toBe(55);
    expect(deload.targetWeight).toBe(50);
    expect(deload.sets).toBe(Math.max(1, Math.round(normal.sets! * 0.7)));
    expect(deload.notes).toContain("Deload");
    const excessiveEffort = prescribeExerciseLegacy({ ...input, performance: { ...performance, lastRPE: 10 }, readiness: { ...green, deloadRequired: true } }).prescription;
    expect(excessiveEffort.targetWeight).toBeLessThan(50);
  });

  it("does not offer progression swaps during a deload", () => {
    expect(findProgressionSwapOptions({ currentExercise: exercise, athlete, state, missionIntent: "develop_lower_force", readiness: { ...green, deloadRequired: true } })).toEqual([]);
  });

  it("prescribes one aerobic block and reduces its duration on amber or red", () => {
    const conditioning = Object.values(EXERCISES).find(e => e.category === "conditioning" && e.movementPattern === "locomotion")!;
    expect(conditioning).toBeDefined();
    for (const [readiness, duration, cap] of [[green, "20 min", 6], [amber, "15 min", 6], [red, "14 min", 4]] as const) {
      const p = prescribeExerciseLegacy({ exercise: conditioning, athlete, state, readiness, mission: capacity }).prescription;
      expect(p.duration).toBe(duration);
      expect(p.estimatedMinutes).toBe(Number(duration.split(" ")[0]));
      expect(getSetCount(p)).toBe(1);
      expect(p.targetRPE).toBeLessThanOrEqual(cap);
    }
  });

  it("keeps aerobic missions free of explosive work across readiness levels", () => {
    for (const readiness of [green, amber, red, { ...green, deloadRequired: true }]) {
      const { session } = buildSession({ athlete, state, mission: capacity, readinessOverride: readiness, evaluatedAt: date });
      expect(session.exercises.length).toBeGreaterThan(0);
      expect(session.exercises.some(e => e.exercise.category === "conditioning")).toBe(true);
      expect(session.exercises.some(e => e.exercise.category === "power" || explosive.includes(e.exercise.movementPattern))).toBe(false);
    }
  });
});

describe("recovery and overload safeguards", () => {
  it("does not make an already-completed weekly mission incomplete by logging extra recovery", () => {
    const objectives = WEEKLY_OBJECTIVES.map(o => ({ ...o, status: "completed" as const }));
    const decision = buildDecision({ athlete, state, objectives, readinessOverride: { ...green, deloadRequired: true }, evaluatedAt: date });
    expect(decision.chosenObjective.id).toBe("recovery-movement");
    const { session } = buildSession({ athlete, state, mission: decision.chosenObjective, readinessOverride: decision.readiness, evaluatedAt: date });
    expect(session.isRecoverySession).toBe(true);
    expect(session.isDeloadSession).toBe(true);
    expect(session.exercises.length).toBeGreaterThan(0);
    expect(session.exercises.every(e => e.prescription.targetRPE === 3)).toBe(true);
  });

  it("keeps low-stress deload capacity work free of loaded accessory circuits", () => {
    const { session } = buildSession({ athlete, state, mission: capacity, readinessOverride: { ...green, deloadRequired: true }, evaluatedAt: date });
    expect(session.exercises.some(e => e.exercise.category === "conditioning")).toBe(true);
    expect(session.exercises.filter(e => !e.preparation && !e.rampSet && e.sessionPhase !== "raise" && e.sessionPhase !== "activate")
      .some(e => e.exercise.movementPattern === "carry" || e.exercise.movementPattern === "core")).toBe(false);
  });

  it("holds power load on undershoot and reduces it when previous effort exceeds RPE 6", () => {
    const power = Object.values(EXERCISES).find(e => e.category === "power")!;
    const input = { exercise: power, athlete, state, readiness: green, performance: { ...performance, exerciseId: power.id }, blueprintId: "performance" as const };
    const low = prescribeExerciseLegacy(input).prescription;
    expect(low.targetWeight).toBe(50);
    const high = prescribeExerciseLegacy({ ...input, performance: { ...input.performance, lastRPE: 6.5 } }).prescription;
    expect(high.targetWeight).toBeLessThan(50);
  });

  it("caps final beginner strength RPE despite goal and prior effort bonuses", () => {
    const input = { exercise, athlete: { ...athlete, trainingAge: "beginner" as const, goals: ["build_muscle" as const] }, state,
      readiness: green, performance, mission: strength, blueprintId: "hypertrophy" as const };
    expect(prescribeExerciseLegacy(input).prescription.targetRPE).toBeLessThanOrEqual(7);
    const painful = { ...state, pain: { ...state.pain, knee: { hasPain: true, severity: 5 } } };
    expect(prescribeExerciseLegacy({ ...input, state: painful }).prescription.targetRPE).toBeLessThanOrEqual(6);
  });
});

it("keeps aerobic deload effort low even when the check-in is green", () => {
  const conditioning = Object.values(EXERCISES).find(e => e.category === "conditioning" && e.movementPattern === "locomotion")!;
  for (const report of [green, amber, red]) {
    const p = prescribeExerciseLegacy({ exercise: conditioning, athlete, state, mission: capacity,
      readiness: { ...report, deloadRequired: true } }).prescription;
    expect(p.targetRPE).toBeLessThanOrEqual(4);
    expect(p.sets).toBeUndefined();
  }
  const { session } = buildSession({ athlete, state, mission: capacity,
    readinessOverride: { ...green, deloadRequired: true }, evaluatedAt: date });
  const main = session.exercises.filter(e => !e.preparation && e.exercise.category === "conditioning");
  expect(main.length).toBeGreaterThan(0);
  expect(main.every(e => (e.prescription.targetRPE ?? 10) <= 4)).toBe(true);
});
it("gives timed universal preparation an explicit easy-effort prescription", () => {
  const { session } = buildSession({ athlete, state, mission: strength, readinessOverride: green, evaluatedAt: date });
  const timedPrep = session.exercises.filter(e => e.id.includes("-prep-") && e.prescription.duration);
  expect(timedPrep.length).toBeGreaterThan(0);
  expect(timedPrep.every(e => e.prescription.targetRPE === 3)).toBe(true);
});

it("explains limiting factors when remaining missions are too demanding for recovery", () => {
  const decision = buildDecision({ athlete, state, objectives: [strength],
    readinessOverride: { ...amber, deloadRequired: true, limitingFactors: ["Accumulated training fatigue"] }, evaluatedAt: date });
  expect(decision.chosenObjective.id).toBe("recovery-movement");
  expect(decision.reasons.some(reason => reason.includes("Remaining training objectives are too demanding"))).toBe(true);
  expect(decision.reasons.some(reason => reason.includes("Accumulated training fatigue"))).toBe(true);
});
