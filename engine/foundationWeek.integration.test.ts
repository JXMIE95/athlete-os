import { afterEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_ATHLETE as athlete } from "../data/athlete";
import { WEEKLY_OBJECTIVES as objectives } from "../data/objectives";
import { TODAY_STATE as state } from "../data/state";
import type { AthleteOnboardingSnapshot, AthleteProgress } from "../types/athleteProgress";
import { selectTrainingBlueprint } from "./blueprintEngine";
import { buildDecision, buildScheduledDecision } from "./decisionEngine";
import { buildSession } from "./sessionBuilder";
import { calculateReadiness, trainingRecoveryContext } from "./readiness";
import * as debt from "./trainingDebtEngine";
import * as prescriptions from "./prescriptionEngine";
import { STARTER_WEEK_EXERCISES } from "../data/exercises/goldStandard";
import { buildTrainingBlockPlan, buildWeekPlan } from "./weekPlanEngine";

const onboarding: AthleteOnboardingSnapshot = {
  completedAt: "2026-12-01",
  blueprintId: "running",
  foundationWeekActive: true,
  trainingDays: athlete.trainingDays,
  starterProgram: {
    week: 1, title: "Starter", totalSessions: 1, progressionPath: [],
    slots: [{ day: 1, phase: "strength", exerciseId: "bench-press", rationale: "Reset" }],
  },
};
const base = { athlete, state, objectives, onboarding };
const progress: AthleteProgress = {
  objectives, onboarding, trainingDebt: [], sessionHistory: [], exercisePerformance: {},
};

afterEach(() => vi.restoreAllMocks());

describe("Foundation Week across coaching entry points", () => {
  it.each([false, true])("uses the same blueprint for debt and starter prescriptions (scheduled %s)", scheduled => {
    const rank = vi.spyOn(debt, "calculateTrainingDebt");
    const prescribe = vi.spyOn(prescriptions, "prescribeSession");
    const decision = scheduled
      ? buildScheduledDecision({ ...base, scheduledObjective: objectives[0] })
      : buildDecision(base);
    const built = buildSession({ ...base, mission: decision.chosenObjective, readinessOverride: decision.readiness });
    expect(rank.mock.calls[0][0].blueprintId).toBe("running");
    expect(prescribe.mock.calls[0][0].blueprintId).toBe("running");
    expect(built.session.exercises).toContainEqual(expect.objectContaining({
      foundationSlot: true, sessionPhase: "train", exercise: expect.objectContaining({ id: "bench-press" }),
    }));
  });

  it("applies today's pain gate to a saved strategy", () => {
    const painState = { ...state, pain: { ...state.pain, knee: { hasPain: true, severity: 5 } } };
    const prescribe = vi.spyOn(prescriptions, "prescribeSession");
    buildSession({ ...base, state: painState, mission: objectives[0] });
    expect(prescribe.mock.calls[0][0].blueprintId).toBe("return-to-sport");
  });

  it("applies historical red readiness to both strategy and exercise selection", () => {
    const red = { score: 51, status: "red" as const, limitingFactors: ["Accumulated training fatigue"] };
    const rank = vi.spyOn(debt, "calculateTrainingDebt");
    const prescribe = vi.spyOn(prescriptions, "prescribeSession");
    const decision = buildScheduledDecision({ ...base, readinessOverride: red,
      consecutiveRedSessions: 1, scheduledObjective: objectives[0] });
    const built = buildSession({ ...base, readinessOverride: red, mission: decision.chosenObjective });
    expect(decision.chosenObjective.fatigueCost).toBeLessThan(objectives[0].fatigueCost);
    expect(rank.mock.calls[0][0].blueprintId).toBe("athletic-foundation");
    expect(prescribe.mock.calls[0][0].readiness).toEqual(red);
    expect(prescribe.mock.calls[0][0].blueprintId).toBe("athletic-foundation");
    expect(built.session.exercises.length).toBeGreaterThan(0);
    expect(built.session.exercises.some(entry => entry.foundationSlot)).toBe(false);
  });

  it("returns to the athlete's current strategy after the final starter session or deactivation", () => {
    const normal = selectTrainingBlueprint(athlete, state, "green", undefined, 0);
    expect(normal.blueprintId).not.toBe(onboarding.blueprintId);
    expect(selectTrainingBlueprint(athlete, state, "green", onboarding, 1)).toEqual(normal);
    expect(selectTrainingBlueprint(athlete, state, "green", { ...onboarding, foundationWeekActive: false }, 0)).toEqual(normal);
  });

  it("previews successive starter days across a week boundary without advancing saved progress", () => {
    const active = {
      ...progress, onboarding: { ...onboarding, starterProgram: {
        ...onboarding.starterProgram, totalSessions: 4, slots: [...STARTER_WEEK_EXERCISES],
      } },
    };
    const plan = buildTrainingBlockPlan({ athlete, state, progress: active, now: new Date(2026, 11, 4, 12) });
    const upcoming = plan.weeks.flatMap(week => week.days)
      .filter(day => ["today", "scheduled", "projected"].includes(day.status));
    expect(upcoming.slice(0, 4).map(day => day.sessionTitle)).toEqual(
      [1, 2, 3, 4].map(day => `Foundation Week · Day ${day}`)
    );
    expect(upcoming.slice(4).every(day => !day.exercises.some(entry => entry.isStarter))).toBe(true);
    expect(active.sessionHistory).toHaveLength(0);
    expect(active.onboarding.foundationWeekActive).toBe(true);
  });

  it("uses the same history-adjusted readiness for today's plan and dashboard", () => {
    const now = new Date(2026, 11, 3, 12);
    const checkIn = { ...state, sleepHours: 3.8, energy: 4, stress: 8, soreness: 7 };
    const session = buildSession({ ...base, mission: objectives[0] }).session;
    const result = {
      id: "prior", completedAt: new Date(now.getTime() - 86400000).toISOString(),
      objectiveId: "lower-force", objectiveName: "Lower force", session, setLogs: {},
      summary: { totalSets: 1, completedSets: 1, missedSets: 0, completionRate: 1 },
      readinessStatus: "red" as const,
    };
    const history = [result, { ...result, id: "earlier", completedAt: new Date(now.getTime() - 2 * 86400000).toISOString() }];
    const active = { ...progress, sessionHistory: history, onboarding: {
      ...onboarding, starterProgram: { ...onboarding.starterProgram, totalSessions: 3,
        slots: onboarding.starterProgram.slots.map(slot => ({ ...slot, day: 3 })) },
    } };
    const recovery = trainingRecoveryContext(checkIn, active, now);
    expect(calculateReadiness(checkIn).status).toBe("amber");
    expect(recovery.readinessOverride.status).toBe("red");
    const plan = buildWeekPlan({ athlete, state: checkIn, progress: active, now });
    const today = plan.days.find(day => day.status === "today");
    expect(today?.mission).toBeTruthy();
    const decision = buildScheduledDecision({ ...base, state: checkIn, ...recovery,
      sessionHistory: history, onboarding: active.onboarding, scheduledObjective: today!.mission! });
    expect(today?.sessionTitle).toBe(buildSession({ ...base, state: checkIn, mission: decision.chosenObjective,
      onboarding: active.onboarding, sessionHistory: history, readinessOverride: decision.readiness }).session.title);
    expect(today?.sessionTitle).not.toContain("Foundation Week");
  });
});
