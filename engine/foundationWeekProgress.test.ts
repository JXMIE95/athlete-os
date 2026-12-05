import { describe, expect, it } from "vitest";
import { completedFoundationSessions, graduateFoundationWeek } from "./foundationWeekProgress";
import type { CompletedSessionResult } from "../types/sessionResult";
import type { AthleteProgress } from "../types/athleteProgress";

const date = "2026-07-16T10:00:00Z";
function starter(day: number, overrides: Partial<CompletedSessionResult> = {}): CompletedSessionResult {
  return {
    id: "result-" + day, completedAt: date, objectiveId: "lower-force", objectiveName: "Lower force", setLogs: {},
    summary: { totalSets: 4, completedSets: 4, missedSets: 0, completionRate: 1 },
    session: { id: "foundation-week-" + day, title: "Foundation Week", week: 1, day, mission: "Starter work", duration: 30, focus: ["foundation-week"], exercises: [] },
    ...overrides,
  };
}

describe("Foundation Week completion", () => {
  it("counts each successful starter session once and excludes incomplete, recovery, deload and future sessions", () => {
    const first = starter(1);
    const incomplete = starter(2, { summary: { totalSets: 4, completedSets: 2, missedSets: 2, completionRate: 0.5 } });
    const recovery = starter(3);
    recovery.session.isRecoverySession = true;
    const deload = starter(4);
    deload.session.isDeloadSession = true;
    const future = starter(5, { completedAt: "2026-07-17T10:00:00Z" });
    expect(completedFoundationSessions([first, { ...first, id: "duplicate" }, incomplete, recovery, deload, future], date)).toBe(1);
  });
  it("graduates only when the required number of actual starter sessions has been completed", () => {
    const first = starter(1);
    const progress: AthleteProgress = {
      objectives: [], trainingDebt: [], exercisePerformance: {}, sessionHistory: [first],
      onboarding: { completedAt: date, blueprintId: "athletic-foundation", foundationWeekActive: true, trainingDays: [1, 3],
        starterProgram: { week: 1, title: "Starter", totalSessions: 2, slots: [], progressionPath: [] } },
    };
    expect(graduateFoundationWeek(progress).onboarding?.foundationWeekActive).toBe(true);
    expect(graduateFoundationWeek({ ...progress, sessionHistory: [starter(2), first] }).onboarding?.foundationWeekActive).toBe(false);
    expect(progress.onboarding?.foundationWeekActive).toBe(true);
  });
});
