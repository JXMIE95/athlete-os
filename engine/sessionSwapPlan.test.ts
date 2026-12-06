import { describe, it, expect } from "vitest";
import { DEFAULT_ATHLETE } from "../data/athlete";
import { findExerciseById } from "../data/exerciseLibrary";
import { buildRampSetsForExercise } from "./rampSetEngine";
import { planSessionSwap, canReplaceSessionExercise } from "./sessionSwapPlan";
import type { SessionExercise } from "../types/sessionExercise";
import type { TrainingSession } from "../types/session";
const athlete = { ...DEFAULT_ATHLETE, equipmentAccess: ["barbell", "bodyweight", "dumbbell"] as typeof DEFAULT_ATHLETE.equipmentAccess };
const readiness = { score: 90, status: "green" as const, limitingFactors: [] };
const working = (id: string, minutes = 8): SessionExercise => ({
  id, exercise: findExerciseById(id)!, prescription: { sets: 3, targetWeight: 60, estimatedMinutes: minutes },
  selectionReason: "fixture", sessionPhase: "train", slotPriority: "primary", foundationSlot: true,
});
const original = working("front-squat");
const ramps = buildRampSetsForExercise(original, athlete, readiness);
const session: TrainingSession = { id: "work", title: "Work", mission: "Strength", day: 1, week: 1, focus: [], duration: 8 + ramps.length * 2, exercises: [...ramps, original] };
const input = { session, index: ramps.length, replacement: working("goblet-squat"), logs: {}, athlete, readiness, availableMinutes: 30 };
describe("live swap plan", () => {
  it("removes unlogged ramps belonging to the replaced exercise and preserves slot role", () => {
    const result = planSessionSwap(input);
    expect("error" in result).toBe(false);
    if ("error" in result) throw new Error(result.error);
    expect(result.session.exercises.map(e => e.exercise.id)).toEqual(["goblet-squat"]);
    expect(result.nextIndex).toBe(0);
    expect(result.session.duration).toBe(8);
    expect(result.session.exercises[0].foundationSlot).toBe(true);
    expect(result.session.exercises[0].slotPriority).toBe("primary");
    expect(session.exercises.length).toBeGreaterThan(1);
  });
  it("preserves previously logged ramps and refuses to replace a ramp itself", () => {
    const logs = { [ramps[0].id]: [{ setNumber: 1, quality: "good" as const, completedAt: "2026-12-06T09:00:00Z" }] };
    expect(canReplaceSessionExercise(session, 0, {})).toBe(false);
    expect(planSessionSwap({ ...input, logs })).toHaveProperty("error");
  });
  it("regenerates ramps for a new barbell working exercise", () => {
    const dumbbell = working("goblet-squat");
    const result = planSessionSwap({ ...input, session: { ...session, exercises: [dumbbell] }, index: 0, replacement: original });
    if ("error" in result) throw new Error(result.error);
    expect(result.session.exercises.slice(0, -1).every(e => e.rampSet && e.exercise.id === original.exercise.id)).toBe(true);
    expect(result.session.exercises.length).toBeGreaterThan(1);
    expect(result.nextIndex).toBe(0);
  });
  it("rejects a replacement that exceeds the available time", () => {
    expect(planSessionSwap({ ...input, replacement: working("goblet-squat", 40) })).toHaveProperty("error");
  });
});

describe("ramp load safety", () => {
  it("does not prescribe a standard 20 kg bar when working load is below it", () => {
    const light = { ...original, prescription: { ...original.prescription, targetWeight: 10 } };
    const result = buildRampSetsForExercise(light, athlete, readiness);
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(e => e.prescription.targetWeight === undefined || e.prescription.targetWeight <= 10)).toBe(true);
  });
  it("keeps intermediate ramp loads unique and below working load", () => {
    for (const weight of [27.5, 30, 40, 60, 100]) {
      const result = buildRampSetsForExercise({ ...original, prescription: { ...original.prescription, targetWeight: weight } }, athlete, readiness);
      const weights = result.map(e => e.prescription.targetWeight);
      expect(new Set(weights).size).toBe(weights.length);
      expect(weights.every(w => w !== undefined && w < weight)).toBe(true);
    }
  });
});
