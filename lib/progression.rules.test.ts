import { describe, expect, it } from "vitest";
import { adjustWeightFromRPE, workingWeightFromHistory } from "./progression";
describe("PR-008 and PR-009", () => {
  it.each([[5,105],[6,102.5],[7,100],[8,97.5],[9,95]])("adjusts 100kg at RPE %s to %s", (actual, expected) => {
    expect(adjustWeightFromRPE(100,7,actual)).toBe(expected);
  });
  it("never reduces below zero", () => expect(adjustWeightFromRPE(2.5,7,9)).toBe(0));
  it("does not invent an unknown working weight", () => expect(workingWeightFromHistory({}).weight).toBeUndefined());
});
