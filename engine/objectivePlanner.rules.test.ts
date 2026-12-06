import { describe, expect, it } from "vitest";
import { orderMissionsForWeek, orderMissionsForRemainingWeek } from "./weekMissionOrdering";
import { DEFAULT_ATHLETE } from "../data/athlete";
import { WEEKLY_OBJECTIVES } from "../data/objectives";
import { assignWeeklyObjectiveSlots, buildWeeklyObjectivesFromGoals, ensureWeeklyObjectives } from "./objectivePlanner";
import type { CompletedSessionResult } from "../types/sessionResult";
import type { AthleteProgress } from "../types/athleteProgress";
import type { TrainingDebt } from "../types/trainingDebt";

const now = new Date("2026-07-16T10:00:00Z");
const objectives = WEEKLY_OBJECTIVES.map(o => ({ ...o, status: "pending" as const }));
const completed = (id: string, at: string, recovery = false): CompletedSessionResult => ({
  id, completedAt: at, objectiveId: recovery ? "recovery-movement" : "lower-force", objectiveName: "Session", setLogs: {},
  summary: { totalSets: 1, completedSets: 1, missedSets: 0, completionRate: 1 },
  session: { id, title: id, mission: id, week: 1, day: 1, duration: 20, focus: [], exercises: [], isRecoverySession: recovery },
});
const pending = (items: ReturnType<typeof assignWeeklyObjectiveSlots>) => items.filter(o => o.status === "pending");
describe("weekly objective allocation", () => {
  it("does not consume training slots with recovery, malformed or future history", () => {
    const history = [
      completed("actual", "2026-07-13T10:00:00Z"),
      completed("recovery", "2026-07-14T10:00:00Z", true),
      completed("future", "2026-07-17T10:00:00Z"),
      completed("invalid", "invalid"),
    ];
    expect(pending(assignWeeklyObjectiveSlots(objectives, 3, history, now))).toHaveLength(2);
  });
  it("prioritises carried-forward work without increasing weekly session count", () => {
    const comparable = objectives.map(o => ({ ...o, priority: 70, urgency: 70 }));
    const target = comparable[comparable.length - 1].id;
    const debt: TrainingDebt[] = [{ id: "carry", objectiveId: target, amount: 40, priority: 70, createdWeek: 1, reason: "carried_forward", resolved: false }];
    const allocated = pending(assignWeeklyObjectiveSlots(comparable, 1, [], now, debt));
    expect(allocated.map(o => o.id)).toEqual([target]);
    expect(pending(assignWeeklyObjectiveSlots(comparable, 1, [], now, [{ ...debt[0], resolved: true }]))[0].id).toBe(comparable[0].id);
  });
  it("retains the default athletic roster if no goal is supplied", () => {
    expect(buildWeeklyObjectivesFromGoals([])).toEqual(buildWeeklyObjectivesFromGoals(["athletic_performance"]));
  });
  it("does not duplicate carried-forward debt when refreshing the same week twice", () => {
    const athlete = { ...DEFAULT_ATHLETE, goals: ["athletic_performance" as const] };
    const progress: AthleteProgress = { objectives, trainingDebt: [], exercisePerformance: {}, sessionHistory: [], objectiveWeekStart: "2026-07-05T00:00:00.000Z" };
    const first = ensureWeeklyObjectives(progress, athlete, now);
    expect(first.progress.trainingDebt.length).toBeGreaterThan(0);
    const next = ensureWeeklyObjectives(first.progress, athlete, now);
    expect(next.progress.trainingDebt).toEqual(first.progress.trainingDebt);
    expect(pending(next.progress.objectives).length).toBeLessThanOrEqual(athlete.trainingDays.length);
  });
});

it("preserves weekly slot allocation when sequencing missions", () => {
  const deferred = { ...objectives[0], status: "deferred" as const, priority: 100, urgency: 100 };
  const allocated = { ...objectives[1], priority: 50, urgency: 50 };
  const dropped = { ...objectives[2], status: "dropped" as const, priority: 100, urgency: 100 };
  for (const order of [orderMissionsForWeek, orderMissionsForRemainingWeek]) {
    expect(order([deferred, dropped, allocated], 1).map(o => o.id)).toEqual([allocated.id]);
    expect(order([deferred, dropped, allocated], 3).map(o => o.id)).not.toContain(dropped.id);
  }
});
