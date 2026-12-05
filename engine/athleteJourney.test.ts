import { describe, expect, it } from "vitest";
import { DEFAULT_ATHLETE } from "../data/athlete";
import { TODAY_STATE } from "../data/state";
import { WEEKLY_OBJECTIVES } from "../data/objectives";
import { buildDecision } from "./decisionEngine";
import { buildSession } from "./sessionBuilder";
import { processSessionCompletion, summarizeSession } from "./sessionResults";
import { calculateReadiness } from "./readiness";
import { getSetCount } from "../lib/sessionSets";
import type { AthleteProgress } from "../types/athleteProgress";
import type { SessionSetLogs } from "../types/setLog";

describe("Longitudinal athlete journeys", () => {
  it.each([
    { weeks: 4, scenario: "beginner" },
    { weeks: 12, scenario: "limited equipment" },
    { weeks: 26, scenario: "variable recovery" },
    { weeks: 52, scenario: "consistent athlete" },
  ])("$weeks weeks — $scenario", ({ weeks, scenario }) => {
    const athlete = structuredClone(DEFAULT_ATHLETE);
    if (scenario === "beginner") athlete.trainingAge = "beginner";
    if (scenario === "limited equipment") athlete.equipment = ["bodyweight"];
    let progress: AthleteProgress = {
      objectives: [], trainingDebt: [], sessionHistory: [], exercisePerformance: {},
    };
    const missions = new Set<string>();
    for (let week = 0; week < weeks; week++) {
      progress.objectives = structuredClone(WEEKLY_OBJECTIVES);
      for (let day = 0; day < 3; day++) {
        const state = structuredClone(TODAY_STATE);
        if (scenario === "variable recovery" && week % 3 === 0) {
          state.sleepHours = 4;
          state.energy = 3;
          state.soreness = 8;
        }
        const completedAt = new Date(Date.UTC(2026, 0, 5 + week * 7 + day * 2)).toISOString();
        const readiness = calculateReadiness(state);
        const decision = buildDecision({ athlete, state, objectives: progress.objectives, trainingDebt: progress.trainingDebt, readinessOverride: readiness });
        const mission = decision.chosenObjective;
        const { session } = buildSession({ athlete, state, mission, objectives: progress.objectives,
          exercisePerformance: progress.exercisePerformance, sessionHistory: progress.sessionHistory,
          persistedDebt: progress.trainingDebt, learningProfile: progress.learning, readinessOverride: readiness });
        expect(Number.isFinite(session.duration)).toBe(true);
        expect(session.exercises.length).toBeGreaterThan(0);
        const setLogs: SessionSetLogs = {};
        for (const entry of session.exercises) {
          const rx = entry.prescription;
          expect(rx.targetWeight === undefined || (Number.isFinite(rx.targetWeight) && rx.targetWeight >= 0)).toBe(true);
          setLogs[entry.id] = Array.from({ length: getSetCount(rx) }, (_, index) => ({
            setNumber: index + 1, quality: "good" as const, completedAt,
            targetWeight: rx.targetWeight, actualWeight: rx.targetWeight,
            targetRPE: rx.targetRPE, actualRPE: rx.targetRPE ?? 5,
          }));
        }
        const result = { id: `journey-${week}-${day}`, completedAt, objectiveId: mission.id,
          objectiveName: mission.name, session, setLogs, summary: summarizeSession(session, setLogs) };
        progress = processSessionCompletion(progress, result, { athlete, state }).progress;
        missions.add(mission.id);
        expect(progress.adaptation).toBeDefined();
        expect(progress.learning).toBeDefined();
        for (const dimension of Object.values(progress.adaptation!.dimensions)) {
          expect(dimension.score).toBeGreaterThanOrEqual(0);
          expect(dimension.score).toBeLessThanOrEqual(100);
        }
      }
    }
    expect(missions.size).toBeGreaterThan(1);
    expect(progress.sessionHistory.length).toBeGreaterThan(0);
  }, 180000);
});
