import { describe, expect, it } from "vitest";
import { TODAY_STATE } from "../data/state";
import { decodeDailyCheckIn, encodeDailyCheckIn } from "../lib/dailyCheckIn";
import { recordDailyReadiness, trainingRecoveryContext } from "./readiness";
import type { AthleteProgress } from "../types/athleteProgress";
import type { AthleteState } from "../types/state";

const base: AthleteProgress = { objectives: [], trainingDebt: [], sessionHistory: [], exercisePerformance: {} };
const red: AthleteState = { ...TODAY_STATE, sleepHours: 3, energy: 1, motivation: 1, stress: 10, soreness: 10 };
const green: AthleteState = { ...TODAY_STATE, sleepHours: 8, energy: 9, motivation: 9, stress: 2, soreness: 2 };
const day = (d: number, h = 9) => new Date(2026, 11, d, h);

describe("Daily readiness evidence", () => {
  it("accepts only a current dated check-in and rejects legacy undated data", () => {
    const raw = encodeDailyCheckIn(green, day(5));
    expect(decodeDailyCheckIn(raw, day(5, 12))).toEqual(green);
    expect(decodeDailyCheckIn(raw, day(6))).toBeNull();
    expect(decodeDailyCheckIn(raw, day(5, 8))).toBeNull();
    expect(decodeDailyCheckIn(JSON.stringify(green), day(5))).toBeNull();
    expect(decodeDailyCheckIn("{bad", day(5))).toBeNull();
  });

  it("uses consecutive red calendar days even if no workout has been logged", () => {
    const progress = recordDailyReadiness(base, red, day(5));
    const report = trainingRecoveryContext(red, progress, day(6)).readinessOverride;
    expect(report.status).toBe("red");
    expect(report.deloadRequired).toBe(true);
    expect(report.limitingFactors).toContain("Consecutive red daily check-ins — deload");
    expect(trainingRecoveryContext(green, progress, day(6)).readinessOverride.deloadRequired).not.toBe(true);
    expect(trainingRecoveryContext(red, progress, day(7)).readinessOverride.deloadRequired).not.toBe(true);
  });

  it("replaces same-day edits and does not count them as consecutive days", () => {
    const first = recordDailyReadiness(base, red, day(5));
    expect(trainingRecoveryContext(red, first, day(5, 10)).readinessOverride.deloadRequired).not.toBe(true);
    const edited = recordDailyReadiness(first, green, day(5, 10));
    expect(edited.dailyReadinessHistory).toHaveLength(1);
    expect(edited.dailyReadinessHistory?.[0].status).toBe("green");
    expect(trainingRecoveryContext(red, edited, day(6)).readinessOverride.deloadRequired).not.toBe(true);
  });

  it("does not use observations recorded after the evaluation time", () => {
    const future = recordDailyReadiness(base, red, day(6));
    const forged = { ...future, dailyReadinessHistory: [{ ...future.dailyReadinessHistory![0], day: "2026-12-05" }] };
    expect(trainingRecoveryContext(red, forged, day(6, 8)).readinessOverride.deloadRequired).not.toBe(true);
  });
});
