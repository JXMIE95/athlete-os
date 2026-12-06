import { describe, expect, it } from "vitest";
import { adjustWeightFromRPE, workingWeightFromHistory, prescribeWeight } from "./progression";
describe("PR-008 and PR-009", () => {
  it.each([[5,105],[6,102.5],[7,100],[8,97.5],[9,95]])("adjusts 100kg at RPE %s to %s", (actual, expected) => {
    expect(adjustWeightFromRPE(100,7,actual)).toBe(expected);
  });
  it.each([[100,0.6,60],[83,0.6,50],[102,0.65,67.5]])("rounds baseline %s at fraction %s to %s", (base, fraction, expected) => {
    expect(prescribeWeight(base, fraction)).toBe(expected);
  });
  it("never reduces below zero", () => expect(adjustWeightFromRPE(2.5,7,9)).toBe(0));
  it("does not invent an unknown working weight", () => expect(workingWeightFromHistory({}).weight).toBeUndefined());
});

describe("valid progression evidence", () => {
  it("does not round a matched nonstandard load upward", () => {
    expect(adjustWeightFromRPE(11.5, 7, 7)).toBe(11.5);
  });
  it("ignores invalid RPE and uses only valid fallback loads", () => {
    expect(workingWeightFromHistory({ lastWeight: 50, lastTargetRPE: 7, lastRPE: -1 }).weight).toBe(50);
    expect(workingWeightFromHistory({ lastWeight: NaN, fallbackWeight: 40 }).weight).toBe(40);
    expect(workingWeightFromHistory({ lastWeight: -5, fallbackWeight: Infinity }).weight).toBeUndefined();
  });
});
