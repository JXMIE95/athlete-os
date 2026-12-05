import { describe, expect, it } from "vitest";
import { DEFAULT_ATHLETE } from "../data/athlete";
import { TODAY_STATE } from "../data/state";
import { WEEKLY_OBJECTIVES } from "../data/objectives";
import { ensureWeeklyObjectives } from "./objectivePlanner";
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
    { weeks: 12, scenario: "interrupted training" },
    { weeks: 12, scenario: "pain and fatigue" },
    { weeks: 12, scenario: "performance plateau" },
  ])("$weeks weeks — $scenario", ({ weeks, scenario }) => {
    const athlete = structuredClone(DEFAULT_ATHLETE);
    if (scenario === "beginner") athlete.trainingAge = "beginner";
    if (scenario === "limited equipment") athlete.equipmentAccess = ["bodyweight", "none"];
    let progress: AthleteProgress = {
      objectives: [], trainingDebt: [], sessionHistory: [], exercisePerformance: {},
    };
    const missions = new Set<string>();
    let completedSessions = 0;
    const exposure: Record<string, number> = {};
    const missionCounts: Record<string, number> = {};
    let redDays = 0;
    let consecutiveRedSessions = 0;
    for (let week = 0; week < weeks; week++) {
      for (let day = 0; day < 3; day++) {
        if (scenario === "interrupted training" && (week % 4 === 0 || (week + day) % 5 === 0)) continue;
        const state = structuredClone(TODAY_STATE);
        if (scenario === "pain and fatigue" && week % 3 !== 2) {
          state.pain.knee = { hasPain: true, severity: 6 };
          state.pain.shoulder = { hasPain: true, severity: 5 };
          state.sleepHours = 5;
          state.energy = 4;
          state.soreness = 8;
        }
        if (scenario === "interrupted training") state.availableMinutes = day === 0 ? 25 : 45;
        if (scenario === "variable recovery" && week % 3 === 0) {
          state.sleepHours = 4;
          state.energy = 3;
          state.soreness = 8;
        }
        const completedAt = new Date(Date.UTC(2026, 0, 5 + week * 7 + day * 2)).toISOString();
        progress = ensureWeeklyObjectives(progress, athlete, new Date(completedAt)).progress;
        const readiness = calculateReadiness(state, {
          sessionsLast7Days: progress.sessionHistory.filter(s => Date.parse(completedAt) - Date.parse(s.completedAt) <= 7 * 86400000).length,
          lowerBodySessionsLast3: progress.sessionHistory.slice(0, 3).filter(s => s.objectiveId === "lower-force").length,
          fatigueAccumulationRate: progress.learning?.recovery.fatigueAccumulationRate,
          accumulatedFatigue: Math.max(0, (progress.adaptation?.fatigue ?? 0) - 4 * Math.max(0, (Date.parse(completedAt) - Date.parse(progress.sessionHistory[0]?.completedAt ?? completedAt)) / 86400000)),
        });
        if (readiness.status === "red") redDays++;
        const recentHardSessions = progress.sessionHistory.filter(s =>
          Date.parse(completedAt) - Date.parse(s.completedAt) <= 7 * 86400000 &&
          WEEKLY_OBJECTIVES.some(o => o.id === s.objectiveId && o.fatigueCost >= 65)).length;
        const decision = buildDecision({ athlete, state, objectives: progress.objectives, trainingDebt: progress.trainingDebt, sessionHistory: progress.sessionHistory, evaluatedAt: completedAt, readinessOverride: readiness, recentHardSessions, consecutiveRedSessions });
        if (recentHardSessions >= 3 || (readiness.status === "red" && consecutiveRedSessions >= 1)) {
          expect(["develop_capacity", "improve_mobility", "restore_recovery"]).toContain(decision.chosenObjective.intent);
        }
        consecutiveRedSessions = readiness.status === "red" ? consecutiveRedSessions + 1 : 0;
        const mission = decision.chosenObjective;
        const { session } = buildSession({ athlete, state, mission, evaluatedAt: completedAt, objectives: progress.objectives,
          exercisePerformance: progress.exercisePerformance, sessionHistory: progress.sessionHistory,
          persistedDebt: progress.trainingDebt, learningProfile: progress.learning, readinessOverride: readiness });
        expect(Number.isFinite(session.duration)).toBe(true);
        expect(session.exercises.length).toBeGreaterThan(0);
        const setLogs: SessionSetLogs = {};
        for (const entry of session.exercises) {
          const rx = entry.prescription;
          const pattern = entry.exercise.movementPattern;
          exposure[pattern] = (exposure[pattern] ?? 0) + 1;
          if (scenario === "limited equipment") {
            expect(entry.exercise.equipment.some(e => athlete.equipmentAccess.includes(e)), `Unavailable equipment: ${entry.exercise.id} (${entry.exercise.equipment.join(", ")})`).toBe(true);
          }
          if (readiness.status === "red") {
            expect(["jump", "sprint"].includes(pattern)).toBe(false);
          }
          expect(rx.targetWeight === undefined || (Number.isFinite(rx.targetWeight) && rx.targetWeight >= 0)).toBe(true);
          setLogs[entry.id] = Array.from({ length: getSetCount(rx) }, (_, index) => ({
            setNumber: index + 1, quality: scenario === "interrupted training" && index % 3 === 2 ? "missed" as const : "good" as const, completedAt,
            targetWeight: rx.targetWeight, actualWeight: rx.targetWeight,
            targetRPE: rx.targetRPE, actualRPE: scenario === "performance plateau" ? Math.min(10, (rx.targetRPE ?? 5) + (week % 4 < 2 ? 2 : 0)) : rx.targetRPE ?? 5,
          }));
        }
        const result = { id: `journey-${week}-${day}`, completedAt, objectiveId: mission.id,
          objectiveName: mission.name, readinessStatus: readiness.status, session, setLogs, summary: summarizeSession(session, setLogs) };
        expect(result.summary.completionRate).toBeGreaterThanOrEqual(0);
        expect(result.summary.completionRate).toBeLessThanOrEqual(1);
        progress = processSessionCompletion(progress, result, { athlete, state }).progress;
        missions.add(mission.id);
        missionCounts[mission.id] = (missionCounts[mission.id] ?? 0) + 1;
        completedSessions++;
        expect(progress.learning?.sessionsProcessed).toBe(completedSessions);
        expect(progress.adaptation).toBeDefined();
        expect(progress.learning).toBeDefined();
        for (const dimension of Object.values(progress.adaptation!.dimensions)) {
          expect(dimension.score).toBeGreaterThanOrEqual(0);
          expect(dimension.score).toBeLessThanOrEqual(100);
        }
      }
    }
    console.info("ATHLETE_JOURNEY", JSON.stringify({ scenario, weeks, completedSessions, redDays, missionCounts, exposure,
      fatigue: progress.adaptation?.fatigue, recovery: progress.adaptation?.recovery,
      unresolvedDebt: progress.trainingDebt.filter(d => !d.resolved).length,
      learningSessions: progress.learning?.sessionsProcessed }));
    expect(missions.size).toBeGreaterThan(1);
    if (scenario === "consistent athlete") {
      for (const objective of progress.objectives) {
        expect(missionCounts[objective.id] ?? 0, `Neglected mission: ${objective.id}`).toBeGreaterThan(0);
      }
    }
    expect(progress.sessionHistory.length).toBeGreaterThan(0);
  }, 180000);
});
