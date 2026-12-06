import { describe, expect, it } from "vitest";
import { DEFAULT_ATHLETE } from "../data/athlete";
import { TODAY_STATE } from "../data/state";
import { WEEKLY_OBJECTIVES } from "../data/objectives";
import { startOfWeek } from "../lib/weekBounds";
import { recordMissedScheduledSessions, activeMissedSessions, returningAfterMissedSession } from "./missedSessionEvents";
import { buildSession } from "./sessionBuilder";
import { ensureWeeklyObjectives } from "./objectivePlanner";
import type { AthleteProgress } from "../types/athleteProgress";
import type { CompletedSessionResult } from "../types/sessionResult";

const now = new Date("2026-07-16T10:00:00Z");
const mission = WEEKLY_OBJECTIVES.find(o => o.id === "lower-force")!;
const fixture = (): AthleteProgress => ({
  objectives: WEEKLY_OBJECTIVES.map(o => ({ ...o, status: "pending" })),
  trainingDebt: [], exercisePerformance: {}, sessionHistory: [],
  objectiveWeekStart: startOfWeek(now).toISOString(),
  weekSchedule: { weekStart: startOfWeek(now).toISOString(), updatedAt: startOfWeek(now).toISOString(), coachNotes: [],
    assignments: [{ dayOfWeek: 1, objectiveId: mission.id }, { dayOfWeek: 5, objectiveId: "upper-strength" }] },
});
const result = (date: string, recovery = false): CompletedSessionResult => ({
  id: date, completedAt: date, objectiveId: recovery ? "recovery-movement" : mission.id, objectiveName: mission.name, setLogs: {},
  summary: { totalSets: 1, completedSets: 1, missedSets: 0, completionRate: 1 },
  session: { id: date, title: "Workout", mission: mission.name, week: 1, day: 1, duration: 20, focus: [], exercises: [], isRecoverySession: recovery },
});
describe("missed scheduled training", () => {
  it("records only elapsed saved assignments and increments debt once", () => {
    const progress = fixture();
    const recorded = recordMissedScheduledSessions(progress, now);
    expect(recorded.missedSessions).toHaveLength(1);
    expect(recorded.trainingDebt).toHaveLength(1);
    expect(recorded.trainingDebt[0]).toMatchObject({ objectiveId: mission.id, reason: "missed_session", amount: 1 });
    expect(recordMissedScheduledSessions(recorded, now)).toBe(recorded);
    expect(progress.trainingDebt).toEqual([]);
    expect(recordMissedScheduledSessions({ ...progress, weekSchedule: undefined }, now)).not.toHaveProperty("missedSessions");
  });
  it("distinguishes actual training attempts from extra recovery sessions", () => {
    const progress = fixture();
    expect(recordMissedScheduledSessions({ ...progress, sessionHistory: [result("2026-07-13T12:00:00Z")] }, now).missedSessions).toBeUndefined();
    expect(recordMissedScheduledSessions({ ...progress, sessionHistory: [result("2026-07-13T12:00:00Z", true)] }, now).missedSessions).toHaveLength(1);
  });
  it("expires the lighter return after the next training attempt and stops debt exposure after repayment", () => {
    const recorded = recordMissedScheduledSessions(fixture(), now);
    const events = activeMissedSessions(recorded, now);
    expect(events).toHaveLength(1);
    expect(returningAfterMissedSession(events, [], now)).toBe(true);
    expect(returningAfterMissedSession(events, [result("2026-07-15T12:00:00Z", true)], now)).toBe(true);
    const repaid = { ...recorded, sessionHistory: [result("2026-07-15T12:00:00Z")] };
    expect(activeMissedSessions(repaid, now)).toEqual([]);
    expect(returningAfterMissedSession(events, repaid.sessionHistory, now)).toBe(false);
  });
  it("records missed evidence before replacing a previous weekly schedule", () => {
    const progress = fixture();
    const next = ensureWeeklyObjectives(progress, DEFAULT_ATHLETE, new Date("2026-07-20T10:00:00Z")).progress;
    expect(next.missedSessions?.some(e => e.objectiveId === mission.id)).toBe(true);
    expect(next.trainingDebt.some(d => d.objectiveId === mission.id && d.reason === "missed_session")).toBe(true);
  });
  it("omits filler from the return workout while retaining the primary mission", () => {
    const recorded = recordMissedScheduledSessions(fixture(), now);
    const state = { ...TODAY_STATE, availableMinutes: 90 };
    const built = buildSession({ athlete: DEFAULT_ATHLETE, state, mission, missedSessions: activeMissedSessions(recorded, now),
      evaluatedAt: now.toISOString(), readinessOverride: { score: 90, status: "green", limitingFactors: [] } });
    expect(built.reasons.some(reason => reason.includes("Returning after missed training"))).toBe(true);
    expect(built.session.exercises.length).toBeGreaterThan(0);
    expect(built.session.exercises.some(e => e.slotPriority === "filler")).toBe(false);
  });
});

it("persists an initial schedule containing only current and future training days", () => {
  const athlete = { ...DEFAULT_ATHLETE, trainingDays: [1, 3, 4, 5] };
  const initial = ensureWeeklyObjectives({ ...fixture(), weekSchedule: undefined }, athlete, now).progress;
  expect(initial.weekSchedule?.assignments.length).toBe(2);
  expect(initial.weekSchedule?.assignments.every(a => a.dayOfWeek >= now.getDay())).toBe(true);
  expect(initial.missedSessions).toBeUndefined();
  const later = recordMissedScheduledSessions(initial, new Date("2026-07-18T10:00:00Z"));
  expect(later.missedSessions).toHaveLength(2);
});

it("records a missed non-carryable mobility assignment without inventing objective carry-forward debt", () => {
  const progress = fixture();
  progress.weekSchedule!.assignments = [{ dayOfWeek: 1, objectiveId: "mobility" }];
  const recorded = recordMissedScheduledSessions(progress, now);
  expect(recorded.missedSessions?.map(e => e.objectiveId)).toEqual(["mobility"]);
  expect(recorded.trainingDebt).toEqual([]);
});
