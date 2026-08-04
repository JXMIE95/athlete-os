import { describe, expect, it } from "vitest";
import { MASTER_EXERCISES } from "../data/exercises/index";
import { EXERCISE_VIDEO_MAP } from "../data/exerciseVideoMap.generated";
import { EXERCISES } from "../data/exerciseLibrary";
import {
  buildExerciseCatalog,
  resolveExerciseVideoId,
} from "../data/exerciseVideoLibrary";

describe("exercise video coverage", () => {
  it("maps every exercise in the database", () => {
    expect(Object.keys(EXERCISE_VIDEO_MAP)).toHaveLength(MASTER_EXERCISES.length);
    for (const exercise of MASTER_EXERCISES) {
      expect(EXERCISE_VIDEO_MAP[exercise.id]).toMatch(
        /^https:\/\/www\.youtube\.com\/watch\?v=/
      );
    }
  });

  it("exposes videoUrl on runtime exercise records", () => {
    for (const exercise of Object.values(EXERCISES).slice(0, 50)) {
      expect(exercise.videoUrl).toBeDefined();
    }
  });

  it("resolves gold-standard exercises with direct video mappings", () => {
    const catalog = buildExerciseCatalog(MASTER_EXERCISES);
    const gold = MASTER_EXERCISES.filter(
      (exercise) => exercise.coachingTier === "gold"
    );

    expect(gold.length).toBeGreaterThan(0);

    for (const exercise of gold) {
      const { source } = resolveExerciseVideoId(exercise, catalog);
      expect(source, `${exercise.id} should have a direct video map`).toBe(
        "exercise"
      );
    }
  });
});
