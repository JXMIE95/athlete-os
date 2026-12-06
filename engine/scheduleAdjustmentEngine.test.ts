import { describe, expect, it } from "vitest";
import { DEFAULT_ATHLETE } from "../data/athlete";
import { WEEKLY_OBJECTIVES } from "../data/objectives";
import type { AthleteProgress } from "../types/athleteProgress";
import {
  adjustScheduleForTrainingDays,
  resolveWeekMissionAssignments,
} from "./scheduleAdjustmentEngine";
import { buildWeekPlan } from "./weekPlanEngine";
import { TODAY_STATE } from "../data/state";
import { startOfWeek } from "../lib/weekBounds";

function makeProgress(
  overrides: Partial<AthleteProgress> = {}
): AthleteProgress {
  return {
    objectives: WEEKLY_OBJECTIVES.map((objective) => ({
      ...objective,
      status: "pending",
    })),
    trainingDebt: [],
    sessionHistory: [],
    exercisePerformance: {},
    ...overrides,
  };
}

describe("schedule adjustment", () => {
  it("assigns today's workout when a rest day becomes a training day", () => {
    const now = new Date("2026-07-16T10:00:00"); // Thursday
    const athlete = {
      ...DEFAULT_ATHLETE,
      trainingDays: [1, 3, 5],
    };
    const progress = makeProgress();

    const result = adjustScheduleForTrainingDays({
      athlete,
      progress,
      newTrainingDays: [1, 4, 5],
      previousTrainingDays: [1, 3, 5],
      now,
    });

    const todayAssignment = result.weekSchedule.assignments.find(
      (entry) => entry.dayOfWeek === 4
    );
    expect(todayAssignment).toBeDefined();

    const weekPlan = buildWeekPlan({
      athlete: { ...athlete, trainingDays: [1, 4, 5] },
      state: TODAY_STATE,
      progress: { ...progress, ...result, weekSchedule: result.weekSchedule },
      now,
    });

    const today = weekPlan.days.find((day) => day.status === "today");
    expect(today?.mission?.id).toBe(todayAssignment?.objectiveId);
  });

  it("rolls missed sessions forward instead of leaving future days empty", () => {
    const now = new Date("2026-07-16T10:00:00"); // Thursday
    const weekStart = startOfWeek(now);
    const monday = new Date(weekStart);
    monday.setDate(monday.getDate() + 1);

    const athlete = {
      ...DEFAULT_ATHLETE,
      trainingDays: [1, 3, 5],
    };
    const progress = makeProgress({
      sessionHistory: [
        {
          id: "lower-force-result",
          objectiveName: "Lower Force",
          setLogs: {},
          summary: { totalSets: 1, completedSets: 1, missedSets: 0, completionRate: 1 },
          objectiveId: "lower-force",
          completedAt: monday.toISOString(),
          session: {
            id: "lower-force", week: 1, day: monday.getDay(), focus: ["strength"],
            title: "Lower Force",
            mission: "Lower Force",
            duration: 60,
            exercises: [],
          },
          readinessStatus: "green",
        },
      ],
    });

    const result = adjustScheduleForTrainingDays({
      athlete,
      progress,
      newTrainingDays: [1, 4, 5],
      previousTrainingDays: [1, 3, 5],
      now,
    });

    expect(result.weekSchedule.assignments.length).toBe(2);
    expect(result.reasons.some((reason) => reason.includes("Thu"))).toBe(true);
  });

  it("defers overflow missions when training days are reduced", () => {
    const now = new Date("2026-07-13T10:00:00"); // Monday
    const athlete = {
      ...DEFAULT_ATHLETE,
      trainingDays: [1, 3, 5],
    };
    const progress = makeProgress();

    const result = adjustScheduleForTrainingDays({
      athlete,
      progress,
      newTrainingDays: [1, 3],
      previousTrainingDays: [1, 3, 5],
      now,
    });

    const deferred = result.objectives.filter(
      (objective) => objective.status === "deferred"
    );
    expect(deferred.length).toBeGreaterThan(0);
    expect(result.reasons.some((reason) => reason.includes("deferred"))).toBe(
      true
    );
  });

  it("swaps to complementary work after training yesterday when bringing a session forward", () => {
    const now = new Date("2026-07-16T10:00:00"); // Thursday
    const weekStart = startOfWeek(now);
    const wednesday = new Date(weekStart);
    wednesday.setDate(wednesday.getDate() + 3);

    const athlete = {
      ...DEFAULT_ATHLETE,
      trainingDays: [1, 3, 5],
    };
    const progress = makeProgress({
      sessionHistory: [
        {
          id: "lower-force-result",
          objectiveName: "Lower Force",
          setLogs: {},
          summary: { totalSets: 1, completedSets: 1, missedSets: 0, completionRate: 1 },
          objectiveId: "lower-force",
          completedAt: wednesday.toISOString(),
          session: {
            id: "lower-force", week: 1, day: wednesday.getDay(), focus: ["strength"],
            title: "Lower Body Force",
            mission: "Lower Body Force",
            duration: 60,
            exercises: [],
          },
          readinessStatus: "green",
        },
      ],
    });

    const result = adjustScheduleForTrainingDays({
      athlete,
      progress,
      newTrainingDays: [1, 4, 5],
      previousTrainingDays: [1, 3, 5],
      now,
    });

    const todayAssignment = result.weekSchedule.assignments.find(
      (entry) => entry.dayOfWeek === 4
    );
    expect(todayAssignment).toBeDefined();
    expect(todayAssignment?.objectiveId).not.toBe("lower-force");
    expect(todayAssignment?.adaptation?.kind).toBe("complement_after_recent");
    expect(
      result.weekSchedule.assignments.some((entry) => entry.objectiveId === "lower-force")
    ).toBe(false);
  });

  it("resolveWeekMissionAssignments only fills today and future open slots", () => {
    const now = new Date("2026-07-16T10:00:00"); // Thursday
    const athlete = {
      ...DEFAULT_ATHLETE,
      trainingDays: [1, 4, 5],
    };
    const progress = makeProgress();
    const missions = progress.objectives.filter((o) => o.status === "pending");

    const assignments = resolveWeekMissionAssignments({
      progress,
      trainingDays: athlete.trainingDays,
      orderedMissions: missions,
      now,
    });

    expect(assignments.has(1)).toBe(false);
    expect(assignments.has(4)).toBe(true);
    expect(assignments.has(5)).toBe(true);
  });
});

describe("weekly schedule evidence", () => {
  const now = new Date("2026-07-16T10:00:00Z");
  it("refills empty future days without preserving duplicate, past or dropped assignments", () => {
    const progress = makeProgress({
      objectives: WEEKLY_OBJECTIVES.map(o => ({ ...o, status: o.id === "power" ? "dropped" : "pending" })),
      weekSchedule: { weekStart: startOfWeek(now).toISOString(), updatedAt: now.toISOString(), coachNotes: [],
        assignments: [{ dayOfWeek: 1, objectiveId: "lower-force" }, { dayOfWeek: 4, objectiveId: "upper-strength" },
          { dayOfWeek: 5, objectiveId: "upper-strength" }, { dayOfWeek: 5, objectiveId: "power" }] },
    });
    const assignments = resolveWeekMissionAssignments({ progress, trainingDays: [1, 4, 5], orderedMissions: progress.objectives, now });
    expect(assignments.has(1)).toBe(false);
    expect(assignments.get(4)?.id).toBe("upper-strength");
    expect(assignments.get(5)).toBeDefined();
    expect(assignments.get(5)?.id).not.toBe("upper-strength");
    expect(assignments.get(5)?.id).not.toBe("power");
  });
  it("does not count an incomplete earlier session as a completed mission", () => {
    const progress = makeProgress({ sessionHistory: [{
      id: "partial", completedAt: "2026-07-13T10:00:00Z", objectiveId: "lower-force", objectiveName: "Lower Force",
      setLogs: {}, summary: { totalSets: 4, completedSets: 1, missedSets: 3, completionRate: 0.25 },
      session: { id: "partial", week: 1, day: 1, focus: [], title: "Partial", mission: "Lower Force", duration: 20, exercises: [] },
    }] });
    const assignments = resolveWeekMissionAssignments({ progress, trainingDays: [1, 4, 5, 6], orderedMissions: progress.objectives, now });
    expect([...assignments.values()].some(m => m.id === "lower-force")).toBe(true);
  });
});
