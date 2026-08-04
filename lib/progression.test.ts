import { describe, expect, it } from "vitest";
import { workingWeightFromHistory } from "./progression";

describe("workingWeightFromHistory", () => {
  it("increases load when last RPE was easy", () => {
    const decision = workingWeightFromHistory({
      lastWeight: 80,
      lastTargetRPE: 8,
      lastRPE: 6,
    });

    expect(decision.weight).toBe(82.5);
    expect(decision.reason).toMatch(/increased/i);
  });

  it("reduces load when last RPE was hard", () => {
    const decision = workingWeightFromHistory({
      lastWeight: 80,
      lastTargetRPE: 8,
      lastRPE: 9.5,
    });

    expect(decision.weight).toBe(77.5);
    expect(decision.reason).toMatch(/reduced/i);
  });
});
