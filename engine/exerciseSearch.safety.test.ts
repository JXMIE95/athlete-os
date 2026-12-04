import { describe, expect, it } from "vitest";
import { findExerciseWithFallback } from "./exerciseSearch";

describe("exercise search safety", () => {
  it("never relaxes an impossible difficulty ceiling", () => {
    const result = findExerciseWithFallback({ movementPattern: "push", maxDifficulty: -1 });
    expect(result.exercise).toBeUndefined();
    expect(result.relaxed).not.toContain("difficulty");
  });

  it("never drops equipment requirements", () => {
    const result = findExerciseWithFallback({ movementPattern: "push", availableEquipment: [] });
    expect(result.exercise).toBeUndefined();
  });

  it("never relaxes safety constraints when no exercise matches", () => {
    const result = findExerciseWithFallback({
      movementPattern: "push",
      maxDifficulty: -1,
      maxJointStress: { shoulder: "low" },
    });
    expect(result.exercise).toBeUndefined();
    expect(result.relaxed).not.toContain("joint stress");
    expect(result.relaxed).not.toContain("movement-only");
  });
});
