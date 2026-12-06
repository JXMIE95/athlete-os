import { describe, expect, it } from "vitest";
import { MASTER_EXERCISES, EXERCISE_LIST } from "../data/exercises";
import { findExerciseById } from "../data/exerciseLibrary";
import { resolveExercise } from "./exerciseGraph";

describe("exercise library integrity", () => {
  it("preserves unique canonical IDs and resolves every master entry", () => {
    expect(new Set(MASTER_EXERCISES.map(e => e.id)).size).toBe(MASTER_EXERCISES.length);
    expect(new Set(EXERCISE_LIST.map(e => e.id)).size).toBe(EXERCISE_LIST.length);
    for (const entry of MASTER_EXERCISES) expect(findExerciseById(entry.id)?.id, entry.id).toBe(entry.id);
  });

  it("checks numerical limits and required exercise metadata across the library", () => {
    const invalid: string[] = [];
    for (const entry of EXERCISE_LIST) {
      const graph = resolveExercise(entry).graph;
      if (!entry.id || !entry.name || !entry.movementPattern || !entry.intents.length ||
        !entry.equipment.length || !entry.coachingCues.length ||
        !Number.isInteger(graph.difficulty) || graph.difficulty < 1 || graph.difficulty > 5 ||
        !Number.isFinite(graph.fatigueCost) || graph.fatigueCost < 0 || graph.fatigueCost > 100 ||
        !Number.isFinite(graph.recoveryCost) || graph.recoveryCost < 0 || graph.recoveryCost > 100) invalid.push(entry.id);
    }
    expect(invalid).toEqual([]);
  });

  it("rejects broken or self-referencing graph links and reports cross-pattern links for review", () => {
    const missing: string[] = [];
    const crossPattern: string[] = [];
    const selfLinks: string[] = [];
    for (const entry of EXERCISE_LIST) {
      const graph = resolveExercise(entry).graph;
      for (const [type, ids] of [["progression", graph.progressionOptions], ["regression", graph.regressionOptions], ["alternative", graph.alternatives]] as const) {
        for (const id of ids) {
          const linked = findExerciseById(id);
          if (!linked) missing.push(entry.id + ":" + type + ":" + id);
          else if (linked.id === entry.id) selfLinks.push(entry.id + ":" + type);
          else if (linked.movementPattern !== entry.movementPattern) crossPattern.push(entry.id + ":" + type + ":" + id);
        }
      }
    }
    // Cross-pattern links may deliberately represent a safe different movement.
    // Report for review rather than rewriting coaching metadata automatically.
    console.info("LIBRARY_AUDIT", JSON.stringify({ exercises: EXERCISE_LIST.length, missing, crossPattern, selfLinks }));
    expect(missing).toEqual([]);
    expect(selfLinks).toEqual([]);
  });
});
