import { describe, expect, it } from "vitest";
import { DEFAULT_ATHLETE } from "../data/athlete";
import { TODAY_STATE } from "../data/state";
import { ensureWeeklyObjectives } from "./objectivePlanner";
import { buildDecision } from "./decisionEngine";
import { buildSession } from "./sessionBuilder";
import { processSessionCompletion, summarizeSession } from "./sessionResults";
import { trainingRecoveryContext } from "./readiness";
import { estimateSessionMinutes } from "./sessionDensity";
import { getSetCount, isPreparationExercise } from "../lib/sessionSets";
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
    let deloadSessions = 0;
    let peakFatigue = 0;
    let deloadsWithLowerFatigue = 0;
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
        const recovery = trainingRecoveryContext(state, progress, new Date(completedAt));
        const decision = buildDecision({ ...recovery, athlete, state, objectives: progress.objectives, trainingDebt: progress.trainingDebt, sessionHistory: progress.sessionHistory });
        const readiness = decision.readiness;
        if (readiness.status === "red") redDays++;
        if (recovery.recentHardSessions >= 3 || (readiness.status === "red" && recovery.consecutiveRedSessions >= 1)) {
          expect(["develop_capacity", "improve_mobility", "restore_recovery"]).toContain(decision.chosenObjective.intent);
        }
        const mission = decision.chosenObjective;
        const { session } = buildSession({ athlete, state, mission, evaluatedAt: completedAt, objectives: progress.objectives,
          exercisePerformance: progress.exercisePerformance, sessionHistory: progress.sessionHistory,
          persistedDebt: progress.trainingDebt, learningProfile: progress.learning, readinessOverride: readiness });
        expect(Number.isFinite(session.duration)).toBe(true);
        expect(session.duration).toBe(estimateSessionMinutes(session.exercises));
        expect(session.duration).toBeLessThanOrEqual(state.availableMinutes);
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
          // Simulate harder working sets without making the warm-up harder or
          // supplying effort for blocks where the logging form has no RPE input.
          const plateauOvershoot = scenario === "performance plateau" && week % 4 < 2 && !isPreparationExercise(entry);
          const actualRPE = rx.targetRPE === undefined ? undefined : Math.min(10, rx.targetRPE + (plateauOvershoot ? 2 : 0));
          setLogs[entry.id] = Array.from({ length: getSetCount(rx) }, (_, index) => ({
            setNumber: index + 1, quality: scenario === "interrupted training" && index % 3 === 2 ? "missed" as const : "good" as const, completedAt,
            targetWeight: rx.targetWeight, actualWeight: rx.targetWeight,
            targetRPE: rx.targetRPE, actualRPE,
          }));
        }
        const result = { id: `journey-${week}-${day}`, completedAt, objectiveId: mission.id,
          objectiveName: mission.name, readinessStatus: readiness.status, session, setLogs, summary: summarizeSession(session, setLogs) };
        expect(result.summary.completionRate).toBeGreaterThanOrEqual(0);
        expect(result.summary.completionRate).toBeLessThanOrEqual(1);
        const previousFatigue = progress.adaptation?.fatigue;
        progress = processSessionCompletion(progress, result, { athlete, state }).progress;
        const currentFatigue = progress.adaptation?.fatigue ?? 0;
        peakFatigue = Math.max(peakFatigue, currentFatigue);
        if (session.isDeloadSession) {
          deloadSessions++;
          if (previousFatigue !== undefined && currentFatigue < previousFatigue) deloadsWithLowerFatigue++;
        }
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
    console.info("ATHLETE_JOURNEY", JSON.stringify({ scenario, weeks, completedSessions, redDays, deloadSessions, deloadsWithLowerFatigue, peakFatigue, missionCounts, exposure,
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
