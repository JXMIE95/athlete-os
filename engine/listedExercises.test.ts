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
import { findProgressionSwapOptions, findRegressionSwapOptions, findDislikeSwapOptions } from "./exerciseSwap";
import { deriveExerciseSelectionLimits, explosiveRestriction } from "./exerciseLimits";
import { findAlternativeOptions } from "./exerciseAlternative";
import { resolveExercise, exerciseFulfillsMovementRequirement } from "./exerciseGraph";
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
    const painFree = structuredClone(state);
    for (const pain of Object.values(painFree.pain)) { pain.hasPain = false; pain.severity = 0; }
    const input = { currentExercise: findExerciseById("goblet-squat")!, athlete, state: painFree, missionIntent: getBlueprintForMission(mission.id).mission };
    expect(findProgressionSwapOptions({ ...input, state })).toEqual([]);
    expect(findProgressionSwapOptions(input).map(option => option.exercise.id)).toContain("front-squat");
    expect(findRegressionSwapOptions(input).map(option => option.exercise.id)).toContain("bodyweight-squat");
    expect(findProgressionSwapOptions({ ...input, athlete: { ...athlete, equipmentAccess: [] } })
      .map(option => option.exercise.id)).not.toContain("front-squat");
  });
});

describe("shared exercise eligibility", () => {
  it("caps advanced athletes at difficulty three throughout amber readiness", () => {
    const advanced = { ...athlete, trainingAge: "advanced" as const };
    for (const score of [55, 69, 70, 74]) {
      expect(deriveExerciseSelectionLimits(advanced, state, {
        readinessOverride: { score, status: "amber", limitingFactors: [] },
      }).maxDifficulty).toBe(3);
    }
  });

  it("blocks impact and change-of-direction drills around moderate knee pain", () => {
    const painful = { ...state, pain: { ...state.pain, knee: { hasPain: true, severity: 4 } } };
    const base = findExerciseById("goblet-squat")!;
    for (const pattern of ["jump", "land", "sprint", "change_direction", "decelerate"] as const) {
      const exercise = { ...base, movementPattern: pattern };
      expect(explosiveRestriction(exercise, resolveExercise(base).graph, painful,
        { score: 90, status: "green", limitingFactors: [] })).toBeDefined();
    }
  });

  it("does not offer a harder exercise as a dislike swap", () => {
    const currentExercise = findExerciseById("bodyweight-squat")!;
    const options = findDislikeSwapOptions({ currentExercise, athlete, state, missionIntent: "develop_lower_force", readiness });
    expect(options.every(({ exercise }) =>
      resolveExercise(exercise).graph.difficulty <= resolveExercise(currentExercise).graph.difficulty)).toBe(true);
    expect(options.map(o => o.exercise.id)).not.toContain("front-squat");
  });

  it("preserves intent and equipment eligibility when finding an equipment alternative", () => {
    const currentExercise = findExerciseById("goblet-squat")!;
    const options = findAlternativeOptions({
      currentExercise, athlete, state, availableEquipment: ["bodyweight"], missionIntent: "develop_lower_force", readiness,
    });
    expect(options.map(e => e.id)).toContain("bodyweight-squat");
    for (const exercise of options) {
      expect(exercise.movementPattern).toBe(currentExercise.movementPattern);
      expect(exercise.intents.some(i => currentExercise.intents.includes(i))).toBe(true);
      expect(exercise.equipment).toContain("bodyweight");
      expect(exercise.difficulty).toBeLessThanOrEqual(currentExercise.difficulty);
    }
  });
});

it("rejects a graph candidate above the joint stress ceiling even when all other ranks fit", () => {
  const exercise = findExerciseById("goblet-squat")!;
  const graph = { ...resolveExercise(exercise).graph, jointStress: { knee: "high" as const } };
  const result = exerciseFulfillsMovementRequirement(graph, {
    id: "test", pattern: graph.movementPattern, qualities: [graph.primaryAthleticQuality],
    intent: "develop_lower_force", priority: "required", rationale: "Safety ceiling",
  }, { maxJointStress: { knee: "low" } });
  expect(result.fits).toBe(false);
  expect(result.reasons).toContain("joint stress too high");
});
