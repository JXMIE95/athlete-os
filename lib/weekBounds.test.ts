import { describe, expect, it } from "vitest";
import {
  sessionByTrainingDay,
  sessionsCompletedThisWeek,
  startOfWeek,
} from "./weekBounds";
import type { CompletedSessionResult } from "../types/sessionResult";

function mockResult(
  completedAt: string,
  objectiveId = "lower-force"
): CompletedSessionResult {
  return {
    id: `result-${completedAt}`,
    completedAt,
    objectiveId,
    objectiveName: objectiveId,
    setLogs: {},
    summary: {
      totalSets: 10,
      completedSets: 10,
      missedSets: 0,
      completionRate: 1,
    },
    session: {
      id: "session-1",
      week: 1,
      day: new Date(completedAt).getDay(),
      title: "Test session",
      mission: "Test",
      duration: 45,
      focus: [],
      exercises: [],
    },
  };
}

describe("weekBounds", () => {
  it("maps a session to the calendar day it was completed", () => {
    const now = new Date("2026-07-10T12:00:00");
    const weekStart = startOfWeek(now);
    const thursday = new Date(weekStart);
    thursday.setDate(thursday.getDate() + 4);
    thursday.setHours(18, 0, 0, 0);

    const history = [mockResult(thursday.toISOString())];

    expect(sessionByTrainingDay(history, 4, now)?.objectiveId).toBe("lower-force");
    expect(sessionByTrainingDay(history, 1, now)).toBeUndefined();
  });

  it("ignores recovery sessions when matching training days", () => {
    const now = new Date("2026-07-10T12:00:00");
    const saturday = new Date(startOfWeek(now));
    saturday.setDate(saturday.getDate() + 6);

    const history = [
      mockResult(saturday.toISOString(), "recovery-movement"),
    ];

    expect(sessionByTrainingDay(history, 6, now)).toBeUndefined();
  });

  it("counts only sessions in the current week", () => {
    const now = new Date("2026-07-10T12:00:00");
    const lastWeek = new Date(startOfWeek(now));
    lastWeek.setDate(lastWeek.getDate() - 2);

    const history = [
      mockResult(now.toISOString()),
      mockResult(lastWeek.toISOString()),
    ];

    expect(sessionsCompletedThisWeek(history, now)).toHaveLength(1);
  });
});
