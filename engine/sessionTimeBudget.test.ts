import { describe, expect, it } from "vitest";
import { DEFAULT_ATHLETE } from "../data/athlete";
import { TODAY_STATE } from "../data/state";
import { WEEKLY_OBJECTIVES } from "../data/objectives";
import { findExerciseById } from "../data/exerciseLibrary";
import { estimateSessionMinutes, fitSessionToTimeBudget, fillSessionToTimeBudget } from "./sessionDensity";
import { resolveExercise } from "./exerciseGraph";
import { buildSession } from "./sessionBuilder";
import { buildRecoveryDaySession } from "./recoveryDaySession";
import type { SessionExercise } from "../types/sessionExercise";

const exercise = findExerciseById("goblet-squat")!;
function entry(id: string, priority: SessionExercise["slotPriority"], minutes: number): SessionExercise {
  return { id, exercise: { ...exercise, id }, selectionReason: "fixture", slotPriority: priority,
    prescription: { sets: 3, rest: "2 min", estimatedMinutes: minutes } };
}

describe("actual session time budget", () => {
  it("removes filler and optional work before reducing primary work, preserving rest", () => {
    const primary = entry("primary", "primary", 7);
    const optional = entry("optional", "optional", 7);
    const filler = entry("filler", "filler", 7);
    const fit = fitSessionToTimeBudget([primary, optional, filler], 7);
    expect(fit.exercises.map(e => e.id)).toEqual(["primary"]);
    expect(fit.exercises[0].prescription).toEqual(primary.prescription);
    expect(fit.reasons).toHaveLength(3);
    expect(filler.prescription.sets).toBe(3);
  });
  it("retains ramp sets for a retained lift and removes ramps belonging to a removed lift", () => {
    const primary = entry("primary", "primary", 7);
    const secondary = entry("secondary", "secondary", 7);
    const ramp = (working: SessionExercise): SessionExercise => ({ ...working, id: working.id + "-ramp", rampSet: true,
      prescription: { sets: 1, rest: "60 sec", estimatedMinutes: 2 } });
    const fit = fitSessionToTimeBudget([ramp(primary), primary, ramp(secondary), secondary], 9);
    expect(fit.exercises.map(e => e.id)).toEqual(["primary-ramp", "primary"]);
    expect(fit.exercises[1].prescription.rest).toBe("2 min");
  });
  it("never claims a duration shorter than the sum of the prescribed blocks", () => {
    for (const minutes of [20, 25, 45, 75]) {
      for (const mission of WEEKLY_OBJECTIVES) {
        const state = { ...TODAY_STATE, availableMinutes: minutes };
        const session = buildSession({ athlete: DEFAULT_ATHLETE, state, mission, evaluatedAt: "2026-12-05T12:00:00Z" }).session;
        expect(session.duration).toBe(estimateSessionMinutes(session.exercises));
        expect(session.duration).toBeLessThanOrEqual(minutes);
      }
      const recovery = buildRecoveryDaySession({ athlete: DEFAULT_ATHLETE, state: { ...TODAY_STATE, availableMinutes: minutes } }).session;
      expect(recovery.duration).toBe(estimateSessionMinutes(recovery.exercises));
      expect(recovery.duration).toBeLessThanOrEqual(minutes);
      expect(recovery.exercises.length).toBeGreaterThan(0);
    }
  });
});

it("uses unique, low-fatigue supplemental work when there is time on amber readiness", () => {
  const state = structuredClone(TODAY_STATE);
  for (const area of Object.values(state.pain)) area.hasPain = false;
  state.availableMinutes = 90;
  const input = {
    exercises: [], state, athlete: DEFAULT_ATHLETE, missionIntent: "develop_upper_force" as const,
    readiness: { score: 65, status: "amber" as const, limitingFactors: [] },
    exercisePerformance: {}, maxJointStress: undefined, maxDifficulty: 3,
  };
  const first = fillSessionToTimeBudget(input).exercises;
  expect(first.length).toBeGreaterThan(0);
  expect(first.length).toBeLessThanOrEqual(2);
  const next = fillSessionToTimeBudget({ ...input, exercises: first }).exercises;
  expect(new Set(next.map(e => e.exercise.id)).size).toBe(next.length);
  for (const entry of next) {
    const graph = resolveExercise(entry.exercise).graph;
    expect(graph.fatigueCost).toBeLessThanOrEqual(50);
    expect(["accessory", "mobility"]).toContain(graph.prescriptionCategory);
  }
  expect(estimateSessionMinutes(next)).toBeLessThanOrEqual(state.availableMinutes);
});
