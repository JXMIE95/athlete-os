import { describe, expect, it } from "vitest";
import { DEFAULT_ATHLETE } from "../data/athlete";
import { TODAY_STATE } from "../data/state";
import { WEEKLY_OBJECTIVES } from "../data/objectives";
import { findExerciseById } from "../data/exerciseLibrary";
import { getBlueprintForMission } from "../data/sessionBlueprints";
import { activeCompetitionTarget, resolveCompetitionTarget } from "../types/competition";
import { applyCompetitionPhaseBlueprint } from "./competitionSessionBlueprint";
import { resolveBlockArchetype } from "./blockSessionArchetype";
import { prescribeExerciseLegacy } from "./prescriptionEngine";
import { buildSession } from "./sessionBuilder";
import { buildTrainingBlockPlan } from "./weekPlanEngine";
import { ensureWeeklyObjectives, buildWeeklyObjectivesFromGoals } from "./objectivePlanner";
import { isPreparationExercise } from "../lib/sessionSets";
import type { AthleteProgress } from "../types/athleteProgress";

const now = new Date(2026, 6, 16, 12);
const event = resolveCompetitionTarget("hyrox", "2026-07-20", new Date(2026, 3, 1));
const athlete = { ...DEFAULT_ATHLETE, goals: ["athletic_performance" as const], trainingDays: [1, 4, 5] };
const state = { ...structuredClone(TODAY_STATE), availableMinutes: 90 };
for (const area of Object.values(state.pain)) { area.hasPain = false; area.severity = 0; }
const readiness = { status: "green" as const, score: 95, limitingFactors: [] };
const lower = WEEKLY_OBJECTIVES.find(o => o.id === "lower-force")!;
const aerobic = WEEKLY_OBJECTIVES.find(o => o.id === "zone-2")!;
const progress: AthleteProgress = {
  objectives: WEEKLY_OBJECTIVES.map(o => ({ ...o, status: "pending" })),
  exercisePerformance: {}, trainingDebt: [], sessionHistory: [],
  onboarding: { completedAt: now.toISOString(), blueprintId: "strength", trainingDays: athlete.trainingDays,
    foundationWeekActive: false, starterProgram: { title: "Starter", week: 1, totalSessions: 3, slots: [], progressionPath: [] }, competition: event },
};

describe("competition adaptation", () => {
  it("recalculates the saved phase and expires it after the event calendar day", () => {
    expect(event.phase).toBe("base");
    expect(activeCompetitionTarget(event, now)?.phase).toBe("taper");
    expect(activeCompetitionTarget(event, new Date(2026, 6, 20, 23, 59))?.weeksOut).toBe(0);
    expect(activeCompetitionTarget(event, new Date(2026, 6, 21))).toBeUndefined();
    expect(activeCompetitionTarget({ ...event, date: "2026-02-30" }, now)).toBeUndefined();
    expect(activeCompetitionTarget({ ...event, date: "invalid" }, now)).toBeUndefined();
  });
  it("retains primary squat and hinge work in a taper blueprint", () => {
    const taper = activeCompetitionTarget(event, now)!;
    const { blueprint } = applyCompetitionPhaseBlueprint(getBlueprintForMission(lower.id), lower, taper);
    expect(blueprint.components.some(c => c.kind === "strength" && c.movementPattern === "squat")).toBe(true);
    expect(blueprint.components.some(c => c.kind === "posterior_chain")).toBe(true);
    expect(blueprint.components.some(c => c.filler || c.optional || c.kind === "accessory")).toBe(false);
  });
  it("keeps aerobic capacity aerobic across peak and all three block archetypes", () => {
    const base = getBlueprintForMission(aerobic.id);
    const peak = activeCompetitionTarget(event, new Date(2026, 6, 3))!;
    expect(peak.phase).toBe("peak");
    for (const week of [1, 2, 3]) {
      const block = resolveBlockArchetype(aerobic, base, { weekInBlock: week, weekOffset: week - 1, totalBlockWeeks: 4, trainingDayIndex: 0, dayOfWeek: 4 }).blueprint;
      const phased = applyCompetitionPhaseBlueprint(block, aerobic, peak).blueprint;
      expect(phased.components.some(c => c.kind === "conditioning")).toBe(true);
      expect(phased.components.some(c => c.kind === "sprint" || c.kind === "power")).toBe(false);
    }
  });
  it("reduces working sets and holds load during taper, with stronger safety limits preserved", () => {
    const exercise = findExerciseById("goblet-squat")!;
    const input = { athlete, state, readiness, mission: lower, exercise, performance: { exerciseId: exercise.id,
      lastCompletedAt: now.toISOString(), sessionCount: 3, lastWeight: 50, lastRPE: 5, lastTargetRPE: 7 } };
    const normal = prescribeExerciseLegacy(input).prescription;
    const taper = prescribeExerciseLegacy({ ...input, competitionPhase: "taper" }).prescription;
    expect(taper.targetWeight).toBe(50);
    expect(taper.sets).toBe(Math.max(1, Math.round(normal.sets! * 0.7)));
    expect(taper.targetRPE).toBeLessThanOrEqual(7);
    const red = prescribeExerciseLegacy({ ...input, competitionPhase: "taper", readiness: { status: "red", score: 35, limitingFactors: [], deloadRequired: true } }).prescription;
    expect(red.targetRPE).toBeLessThanOrEqual(6);
    expect(red.targetWeight).toBeLessThanOrEqual(50);
  });
  it("applies the current taper to live sessions without refilling removed volume", () => {
    const normal = buildSession({ athlete, state, mission: lower, readinessOverride: readiness, evaluatedAt: now.toISOString() });
    const taper = buildSession({ athlete, state, mission: lower, readinessOverride: readiness, evaluatedAt: now.toISOString(), onboarding: progress.onboarding });
    expect(taper.session.competitionPhase).toBe("taper");
    expect(taper.session.isDeloadSession).toBe(true);
    expect(taper.session.exercises.some(e => !isPreparationExercise(e) && e.exercise.category === "strength")).toBe(true);
    expect(taper.session.exercises.some(e => e.slotPriority === "filler")).toBe(false);
    expect(taper.session.duration).toBeLessThanOrEqual(normal.session.duration);
    expect(buildSession({ athlete, state, mission: lower, readinessOverride: readiness, evaluatedAt: new Date(2026, 6, 22).toISOString(), onboarding: progress.onboarding }).session.competitionPhase).toBeUndefined();
  });
  it("uses the supplied planning date and stops event weighting after expiry", () => {
    const current = ensureWeeklyObjectives(progress, athlete, now).progress;
    expect(current.objectives.find(o => o.id === lower.id)?.priority).toBe(buildWeeklyObjectivesFromGoals(athlete.goals, activeCompetitionTarget(event, now)).find(o => o.id === lower.id)?.priority);
    const after = new Date(2026, 6, 23, 12);
    const expired = ensureWeeklyObjectives(current, athlete, after).progress;
    expect(expired.objectives.find(o => o.id === lower.id)?.priority).toBe(buildWeeklyObjectivesFromGoals(athlete.goals).find(o => o.id === lower.id)?.priority);
    expect(buildTrainingBlockPlan({ athlete, state, progress: current, now }).weeks[0].reasons.some(r => r.includes("taper phase"))).toBe(true);
    expect(buildTrainingBlockPlan({ athlete, state, progress: expired, now: after }).weeks.every(week => week.reasons.every(r => !r.includes("taper phase")))).toBe(true);
  });
});

it("uses the actual training date across an event week and resets projected allocation after the event", () => {
  // Open the planner on Thursday, with the event next Monday. A weekly
  // projection based on Thursday + seven days would incorrectly miss taper.
  const current = ensureWeeklyObjectives(progress, athlete, now).progress;
  const plan = buildTrainingBlockPlan({ athlete, state, progress: current, now });
  const eventWeek = plan.weeks[1];
  expect(eventWeek.reasons.some(r => r.includes("taper phase"))).toBe(true);
  const monday = eventWeek.days.find(d => d.dayOfWeek === 1)!;
  const friday = eventWeek.days.find(d => d.dayOfWeek === 5)!;
  expect(monday.status).toBe("projected");
  expect(monday.competitionPhase).toBe("taper");
  expect(friday.status).toBe("projected");
  expect(friday.competitionPhase).toBeUndefined();
  const normal = buildWeeklyObjectivesFromGoals(athlete.goals);
  const after = plan.weeks.slice(2).flatMap(w => w.days).filter(d => d.status === "projected" && d.mission);
  expect(after.length).toBeGreaterThan(0);
  for (const day of after) {
    const expected = normal.find(o => o.id === day.mission!.id);
    expect(expected).toBeDefined();
    expect(day.mission!.priority).toBe(expected!.priority);
    expect(day.mission!.urgency).toBe(expected!.urgency);
    expect(day.competitionPhase).toBeUndefined();
  }
});
