import { WEEKLY_OBJECTIVES } from "../data/objectives";
import type { CompletedSessionResult } from "../types/sessionResult";
import type { AthleteProgress, DailyReadinessObservation } from "../types/athleteProgress";
import { localDayKey, previousDayKey } from "../lib/dailyCheckIn";
import type { AthleteState, PainArea } from "../types/state";

export type RecoveryStatus = "green" | "amber" | "red";

export type ReadinessReport = {
  score: number;
  status: RecoveryStatus;
  limitingFactors: string[];
  deloadRequired?: boolean;
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

const painLabels: Record<PainArea, string> = {
  shoulder: "Shoulder pain",
  hip: "Hip pain",
  upperBack: "Upper back pain",
  lowerBack: "Lower back pain",
  neck: "Neck pain",
  knee: "Knee pain",
  ankle: "Ankle pain",
};

export type ReadinessContext = {
  sessionsLast7Days?: number;
  lowerBodySessionsLast3?: number;
  fatigueAccumulationRate?: number;
  accumulatedFatigue?: number;
};

export function calculateReadiness(state: AthleteState, context?: ReadinessContext): ReadinessReport {
  let score = 100;
  const limitingFactors: string[] = [];

  if (state.sleepHours < 6) {
    const penalty = (6 - state.sleepHours) * 8;
    score -= penalty;
    limitingFactors.push("Low sleep");
  }

  if (state.energy < 6) {
    score -= (6 - state.energy) * 6;
    limitingFactors.push("Low energy");
  }

  if (state.motivation < 5) {
    score -= (5 - state.motivation) * 4;
    limitingFactors.push("Low motivation");
  }

  if (state.stress > 6) {
    score -= (state.stress - 6) * 5;
    limitingFactors.push("High stress");
  }

  if (state.soreness > 6) {
    score -= (state.soreness - 6) * 5;
    limitingFactors.push("High soreness");
  }

  for (const [area, pain] of Object.entries(state.pain) as Array<[
    PainArea,
    AthleteState["pain"][PainArea]
  ]>) {
    if (pain.hasPain && pain.severity >= 4) {
      score -= pain.severity * 3;
      limitingFactors.push(painLabels[area]);
    }
  }

  // Observed recovery inputs use the existing check-in engine penalty rules.
  if (state.sleepQuality !== undefined && state.sleepQuality < 5) {
    score -= (5 - state.sleepQuality) * 6;
    limitingFactors.push("Poor sleep quality");
  }
  if (state.illnessSeverity !== undefined && state.illnessSeverity > 0) {
    score -= 20 + state.illnessSeverity * 4;
    limitingFactors.push("Illness reported");
  }
  if (state.hydration !== undefined && state.hydration < 5) {
    score -= (5 - state.hydration) * 3;
    limitingFactors.push("Low hydration");
  }
  if (state.workloadToday !== undefined && state.workloadToday >= 8) {
    score -= 10;
    limitingFactors.push("High non-training workload today");
  }

  // Historical fatigue signals follow the existing advanced check-in weights.
  let historicalFatigue = 0;
  if ((context?.lowerBodySessionsLast3 ?? 0) >= 2 && state.soreness >= 5) {
    historicalFatigue += 20;
    limitingFactors.push("Recent lower-body fatigue");
  }
  if ((context?.sessionsLast7Days ?? 0) >= 5 && state.energy <= 5) {
    historicalFatigue += 15;
    limitingFactors.push("High weekly frequency with low energy");
  }
  if ((context?.fatigueAccumulationRate ?? 0) > 0.65) {
    historicalFatigue += 8;
    limitingFactors.push("History suggests slower fatigue dissipation");
  }
  // Match the advanced readiness blend's fatigue contribution (0.15 × 0.7).
  score -= historicalFatigue * 0.105;

  // Existing adaptation thresholds: high accumulated fatigue limits readiness.
  if ((context?.accumulatedFatigue ?? 0) >= 70) {
    score = Math.min(score - 8, 74);
    limitingFactors.push("Accumulated training fatigue");
  }
  const fatigueDeload = (context?.accumulatedFatigue ?? 0) >= 75;
  if (fatigueDeload) limitingFactors.push("High accumulated fatigue — deload");
  const finalScore = Math.round(clamp(score, 0, 100));

  return {
    score: finalScore,
    status: finalScore >= 75 ? "green" : finalScore >= 55 ? "amber" : "red",
    limitingFactors,
    ...(state.deloadRequested || fatigueDeload ? { deloadRequired: true } : {}),
  };
}

/** Recovery observations available at the time today's coaching decision is made. */
export function trainingRecoveryContext(
  state: AthleteState,
  progress: Pick<AthleteProgress, "sessionHistory" | "adaptation" | "learning" | "dailyReadinessHistory">,
  now: Date
) {
  const dayMs = 86_400_000;
  const sessions = progress.sessionHistory
    .map(entry => ({ entry, age: now.getTime() - Date.parse(entry.completedAt) }))
    .filter(({ age }) => Number.isFinite(age) && age >= 0)
    .sort((a, b) => a.age - b.age);
  const recent = sessions.filter(({ age }) => age <= 7 * dayMs);
  const adaptedAt = Date.parse(progress.adaptation?.lastAdaptedAt ?? "");
  const adaptedAge = now.getTime() - adaptedAt;
  // An explicit snapshot timestamp must be valid and no later than the
  // evaluation. Only legacy undated snapshots may use session history.
  const hasSnapshotDate = progress.adaptation?.lastAdaptedAt !== undefined;
  const validSnapshot = !hasSnapshotDate || (Number.isFinite(adaptedAge) && adaptedAge >= 0);
  const daysSinceLatest = (hasSnapshotDate && validSnapshot ? adaptedAge : sessions[0]?.age ?? 0) / dayMs;
  const snapshotFatigue = progress.adaptation?.fatigue ?? 0;
  const accumulatedFatigue = validSnapshot && Number.isFinite(snapshotFatigue)
    ? Math.max(0, clamp(snapshotFatigue, 0, 100) - 4 * daysSinceLatest)
    : 0;
  let consecutiveRedSessions = 0;
  for (const { entry } of sessions) {
    if (entry.readinessStatus !== "red") break;
    consecutiveRedSessions++;
  }

  const observed = calculateReadiness(state, {
    sessionsLast7Days: recent.length,
    lowerBodySessionsLast3: sessions.slice(0, 3).filter(({ entry }) => entry.objectiveId === "lower-force").length,
    fatigueAccumulationRate: progress.learning?.recovery.fatigueAccumulationRate,
    accumulatedFatigue,
  });
  return {
    evaluatedAt: now.toISOString(),
    recentHardSessions: recent.filter(({ entry }) =>
      WEEKLY_OBJECTIVES.some(objective => objective.id === entry.objectiveId && objective.fatigueCost >= 65)
    ).length,
    consecutiveRedSessions,
    readinessOverride: applyDailyDeload(observed, progress.dailyReadinessHistory ?? [], now),
  };
}

function validObservations(history: DailyReadinessObservation[], now: Date) {
  return history.filter(entry => Number.isFinite(Date.parse(entry.recordedAt)) &&
    Date.parse(entry.recordedAt) <= now.getTime() &&
    /^\d{4}-\d{2}-\d{2}$/.test(entry.day) &&
    Number.isFinite(entry.score) && entry.score >= 0 && entry.score <= 100 &&
    ["green", "amber", "red"].includes(entry.status))
    .sort((a, b) => Date.parse(b.recordedAt) - Date.parse(a.recordedAt));
}

/** PR-028: two successive calendar days of observed red readiness. */
export function applyDailyDeload(report: ReadinessReport, history: DailyReadinessObservation[], now: Date): ReadinessReport {
  const yesterday = validObservations(history, now).find(entry => entry.day === previousDayKey(now));
  if (report.status !== "red" || yesterday?.status !== "red") return report;
  return { ...report, deloadRequired: true,
    limitingFactors: [...new Set([...report.limitingFactors, "Consecutive red daily check-ins — deload"])] };
}

/** Called only on explicit check-in submission, never on previews or session start. */
export function recordDailyReadiness(progress: AthleteProgress, state: AthleteState, now = new Date()): AthleteProgress {
  const report = trainingRecoveryContext(state, progress, now).readinessOverride;
  const day = localDayKey(now);
  const observation: DailyReadinessObservation = { day, recordedAt: now.toISOString(), score: report.score, status: report.status };
  const previous = validObservations(progress.dailyReadinessHistory ?? [], now).filter(entry => entry.day !== day);
  return { ...progress, dailyReadinessHistory: [observation, ...previous].slice(0, 60) };
}

/** FM-024: count the current red readiness plus the preceding real session.
 * PR-028 also allows an explicit athlete deload request.
 * Daily check-in evidence is applied separately by trainingRecoveryContext.
 */
export function resolveDeloadReadiness(
  readiness: ReadinessReport,
  state: AthleteState,
  history: CompletedSessionResult[] = [],
  evaluatedAt?: string,
  previousRedSessions = 0
): ReadinessReport {
  const evaluation = evaluatedAt ? Date.parse(evaluatedAt) : Date.now();
  const cutoff = Number.isFinite(evaluation) ? evaluation : Date.now();
  const latest = history.filter(entry => Number.isFinite(Date.parse(entry.completedAt)) &&
    Date.parse(entry.completedAt) <= cutoff).sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt))[0];
  const consecutiveRed = readiness.status === "red" &&
    (latest ? latest.readinessStatus === "red" : previousRedSessions >= 1);
  if (!readiness.deloadRequired && !state.deloadRequested && !consecutiveRed) return readiness;
  const reason = state.deloadRequested ? "Athlete requested a deload" : consecutiveRed ? "Consecutive red readiness — deload" : "Deload required by recovery assessment";
  return { ...readiness, deloadRequired: true,
    limitingFactors: [...new Set([...readiness.limitingFactors, reason])] };
}
