import { describe, expect, it } from "vitest";
import { calculateReadiness, resolveDeloadReadiness } from "./readiness";
import { TODAY_STATE } from "../data/state";

describe("shared readiness", () => {
  it("preserves the baseline when optional observations are absent", () => {
    expect(calculateReadiness(TODAY_STATE, {})).toEqual(calculateReadiness(TODAY_STATE));
  });
  it("reduces readiness when illness is reported", () => {
    expect(calculateReadiness({...TODAY_STATE, illnessSeverity: 5}).score)
      .toBeLessThan(calculateReadiness(TODAY_STATE).score);
  });
  it("accounts for recent lower-body exposure and soreness", () => {
    const state = {...TODAY_STATE, soreness: 6};
    expect(calculateReadiness(state, {lowerBodySessionsLast3: 2}).score)
      .toBeLessThan(calculateReadiness(state).score);
  });
  it("accounts for high training frequency when energy is low", () => {
    const state = {...TODAY_STATE, energy: 5};
    expect(calculateReadiness(state, {sessionsLast7Days: 5}).score)
      .toBeLessThan(calculateReadiness(state).score);
  });
});

describe("accumulated fatigue recovery gate", () => {
  it("requires a deload at the existing high-fatigue threshold, without falsely reporting consecutive red sessions", () => {
    const readiness = calculateReadiness(TODAY_STATE, { accumulatedFatigue: 75 });
    expect(readiness.deloadRequired).toBe(true);
    expect(readiness.status).not.toBe("green");
    expect(resolveDeloadReadiness(readiness, TODAY_STATE).limitingFactors).not.toContain("Consecutive red readiness — deload");
    expect(calculateReadiness(TODAY_STATE, { accumulatedFatigue: 74 }).deloadRequired).not.toBe(true);
  });
});
