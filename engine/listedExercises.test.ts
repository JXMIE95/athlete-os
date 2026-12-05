import { describe, expect, it } from "vitest";
import { DEFAULT_ATHLETE as athlete } from "../data/athlete";
import { TODAY_STATE as state } from "../data/state";
import { WEEKLY_OBJECTIVES } from "../data/objectives";
import { getBlueprintForMission } from "../data/sessionBlueprints";
import { findExerciseById } from "../data/exerciseLibrary";
import { buildUniversalPrepBlock } from "./prepBlockEngine";
import { buildRecoveryDaySession } from "./recoveryDaySession";
import { buildPainActivationBlock } from "./painAdaptation";
import { buildSession } from "./sessionBuilder";
import { calculateReadiness } from "./readiness";
import { findProgressionSwapOptions, findRegressionSwapOptions } from "./exerciseSwap";
import { STARTER_WEEK_EXERCISES } from "../data/exercises/goldStandard";

const readiness = calculateReadiness(state);
const mission = WEEKLY_OBJECTIVES[0];

describe("exercise IDs used in coaching routines", () => {
  it("resolves canonical IDs and older record keys to the same exercise", () => {
    expect(findExerciseById("bench-press")?.id).toBe("bench-press");
    expect(findExerciseById("benchPress")).toBe(findExerciseById("bench-press"));
    expect(findExerciseById("missing-exercise")).toBeUndefined();
  });

  it("fills warm-up phases from their named exercise lists", () => {
    const prep = buildUniversalPrepBlock({ athlete, state, readiness, primaryPatterns: ["push"] });
    const phases = prep.exercises.map(entry => entry.sessionPhase);
    expect(phases[0]).toBe("raise");
    expect(phases).toContain("activate");
    expect(phases).toContain("mobilize");
  });

  it("builds an equipment-free recovery session with the saved readiness", () => {
    const recovery = buildRecoveryDaySession({
      athlete: { ...athlete, equipmentAccess: [] }, state,
      readiness: { score: 49, status: "red", limitingFactors: [] },
    });
    expect(recovery.reasons).toContain("Readiness 49/100 (red).");
    expect(recovery.session.exercises.length).toBeGreaterThan(1);
    for (const entry of recovery.session.exercises) {
      expect(entry.exercise.equipment.some(e => e === "none" || e === "bodyweight")).toBe(true);
    }
    expect(recovery.session.exercises.find(e => e.sessionPhase === "conditioning")?.prescription.duration).toBe("10 min");
  });

  it.each([false, true])("starts with eligible pain activation before other work (starter %s)", starter => {
    const activation = buildPainActivationBlock({ athlete, state, readiness }).exercises.map(e => e.id);
    expect(activation.length).toBeGreaterThan(0);
    const session = buildSession({
      athlete, state, mission,
      onboarding: starter ? {
        completedAt: "2026-12-01", foundationWeekActive: true, blueprintId: "running", trainingDays: [1, 3, 5],
        starterProgram: { week: 1, title: "Starter", totalSessions: 4, slots: [...STARTER_WEEK_EXERCISES], progressionPath: [] },
      } : undefined,
    }).session;
    expect(session.exercises.slice(0, activation.length).map(e => e.id)).toEqual(activation);
    const mainIds = session.exercises.filter(e => !e.rampSet).map(e => e.exercise.id);
    expect(new Set(mainIds).size).toBe(mainIds.length);
  });

  it("offers linked squat variations and excludes a progression that needs unavailable equipment", () => {
    const input = { currentExercise: findExerciseById("goblet-squat")!, athlete, state, missionIntent: getBlueprintForMission(mission.id).mission };
    expect(findProgressionSwapOptions(input).map(option => option.exercise.id)).toContain("front-squat");
    expect(findRegressionSwapOptions(input).map(option => option.exercise.id)).toContain("bodyweight-squat");
    expect(findProgressionSwapOptions({ ...input, athlete: { ...athlete, equipmentAccess: [] } })
      .map(option => option.exercise.id)).not.toContain("front-squat");
  });
});
