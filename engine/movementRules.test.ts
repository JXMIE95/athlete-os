import { describe, expect, it } from "vitest";
import { ALL_MOVEMENT_TREES } from "../data/exercises/trees/movementTrees";
import { DEFAULT_ATHLETE } from "../data/athlete";
import { TODAY_STATE } from "../data/state";
import { evaluateMovementQuality, shouldProgressMovement, shouldRegressMovement, getRankedRequirementsForAthlete } from "./movementEngine";
import { selectExerciseForRequirement } from "./exerciseSelector";
import { resolveExercise } from "./exerciseGraph";
import type { MovementAssessment, MovementRequirement } from "../types/movement";

const assessment: MovementAssessment = { pattern: "squat", progressionLevel: 2, painSeverity: 0, stableSessions: 2,
  quality: { control: 8, position: 8, repeatability: 8, range_of_motion: 8, stability: 8, pain_free: 8 } };

describe("movement quality rules", () => {
  it("allows advancement only with complete passing observations at the current level", () => {
    expect(shouldProgressMovement(assessment, 2)).toBe(true);
    expect(shouldProgressMovement({ ...assessment, stableSessions: 1 }, 2)).toBe(false);
    expect(shouldProgressMovement({ ...assessment, quality: { control: 10 } }, 2)).toBe(false);
    expect(shouldProgressMovement(assessment, 3)).toBe(false);
    expect(shouldProgressMovement({ ...assessment, painSeverity: 1 }, 2)).toBe(false);
  });
  it.each([["pain_free", 7], ["range_of_motion", 5], ["stability", 6], ["control", 6], ["position", 6], ["repeatability", 6]] as const)(
    "does not permit good average scores to hide a failing %s gate", (dimension, value) => {
      const failed = { ...assessment, quality: { ...assessment.quality, [dimension]: value } };
      expect(evaluateMovementQuality(failed).passed).toBe(false);
      expect(shouldRegressMovement(failed)).toBe(true);
      expect(shouldProgressMovement(failed, 2)).toBe(false);
    });
  it("rejects invalid observations", () => {
    expect(evaluateMovementQuality({ ...assessment, painSeverity: NaN }).passed).toBe(false);
    expect(evaluateMovementQuality({ ...assessment, quality: { control: 11 } }).passed).toBe(false);
  });
  it("uses the supplied readiness tier and coherent progression bounds", () => {
    const requirements = getRankedRequirementsForAthlete(DEFAULT_ATHLETE, TODAY_STATE, { blueprintId: "performance", readiness: "red" });
    expect(requirements.length).toBeGreaterThan(0);
    for (const requirement of requirements) expect(requirement.maxProgressionLevel).toBeLessThanOrEqual(2);
    expect(requirements.filter(r => r.freshRequired).every(r => r.priority === "optional")).toBe(true);
  });
  it("enforces the requirement difficulty and skill ceiling", () => {
    const requirement: MovementRequirement = { id: "squat", pattern: "squat", qualities: ["strength"], intent: "develop_lower_force", priority: "required", rationale: "Own the movement", maxProgressionLevel: 2, maxSkillDemand: 2 };
    const state = structuredClone(TODAY_STATE);
    for (const pain of Object.values(state.pain)) { pain.hasPain = false; pain.severity = 0; }
    const result = selectExerciseForRequirement(requirement, {
      athlete: { ...DEFAULT_ATHLETE, trainingAge: "advanced", equipmentAccess: ["bodyweight", "barbell", "dumbbell", "kettlebell", "box"] },
      state, readiness: { score: 90, status: "green", limitingFactors: [] },
      blueprintId: "strength", missionIntent: "develop_lower_force",
    }, { category: "strength" });
    expect(result.exercise).toBeDefined();
    for (const candidate of result.topCandidates) {
      const graph = resolveExercise(candidate.exercise).graph;
      expect(graph.difficulty).toBeLessThanOrEqual(2);
      expect(graph.skillRequirement).toBeLessThanOrEqual(2);
    }
  });
});

describe("movement tree integrity", () => {
  it("has no backwards progressions or forwards regressions at endpoints", () => {
    for (const tree of ALL_MOVEMENT_TREES) {
      const positions = new Map(tree.map(node => [node.id, node.level]));
      for (const node of tree) {
        for (const id of node.progressions) expect(positions.get(id), node.id).toBeGreaterThan(node.level);
        for (const id of node.regressions) expect(positions.get(id), node.id).toBeLessThan(node.level);
      }
    }
  });
});
