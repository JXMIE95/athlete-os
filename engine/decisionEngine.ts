import { completedFoundationSessions } from "./foundationWeekProgress";
import { missionCompletionRate } from "./sessionProgressUpdates";
import { selectTrainingBlueprint } from "./blueprintEngine";
import type { AthleteOnboardingSnapshot } from "../types/athleteProgress";
import type { Athlete } from "../types/athlete";
import type { TrainingObjective } from "../types/objectives";
import type { AthleteState } from "../types/state";
import type { CompletedSessionResult } from "../types/sessionResult";
import { calculateTrainingDebt, applyDebtToMissionPriority } from "./trainingDebtEngine";
import type { TrainingDebt } from "../types/trainingDebt";
import { calculateReadiness, resolveDeloadReadiness, type ReadinessReport } from "./readiness";
import {
  debtBoostForObjective,
  highestDebtObjective,
} from "./trainingDebt";
import {
  formatActivePainSummary,
  getActivePainAreas,
} from "./painAdaptation";

export type CoachDecision = {
  chosenObjective: TrainingObjective;
  readiness: ReadinessReport;
  reasons: string[];
};

type BuildDecisionInput = {
  athlete: Athlete;
  state: AthleteState;
  objectives: TrainingObjective[];
  trainingDebt?: TrainingDebt[];
  readinessOverride?: ReadinessReport;
  onboarding?: AthleteOnboardingSnapshot;
  foundationSessionsCompleted?: number;
  sessionHistory?: CompletedSessionResult[];
  evaluatedAt?: string;
  recentHardSessions?: number;
  consecutiveRedSessions?: number;
};

function hasPainAtOrAbove(
  state: AthleteState,
  area: keyof AthleteState["pain"],
  severity: number
): boolean {
  const pain = state.pain[area];
  return pain.hasPain && pain.severity >= severity;
}

function activeObjectives(objectives: TrainingObjective[]): TrainingObjective[] {
  const pending = objectives.filter((objective) => objective.status === "pending");
  if (pending.length > 0) return pending;

  const deferred = objectives.filter((objective) => objective.status === "deferred");
  if (deferred.length > 0) return deferred;

  return [];
}

export function buildDecision({
  athlete,
  state,
  objectives,
  trainingDebt = [],
  readinessOverride,
  onboarding,
  sessionHistory = [],
  evaluatedAt,
  foundationSessionsCompleted = completedFoundationSessions(sessionHistory, evaluatedAt),
  recentHardSessions = 0,
  consecutiveRedSessions = 0,
}: BuildDecisionInput): CoachDecision {
  const readiness = resolveDeloadReadiness(readinessOverride ?? calculateReadiness(state), state, sessionHistory, evaluatedAt, consecutiveRedSessions);
  // RULE: FM-024, FM-033. Recovery takes priority over accumulated hard work.
  const recoveryRequired = recentHardSessions >= 3 || readiness.deloadRequired === true;
  const recoveryCandidates = objectives.filter(o => (o.status === "pending" || o.status === "deferred") &&
    (o.intent === "develop_capacity" || o.intent === "improve_mobility" || o.intent === "restore_recovery"));
  const candidates = recoveryRequired ? recoveryCandidates : activeObjectives(objectives);
  if (candidates.length === 0) {
    return {
      chosenObjective: {
        id: "recovery-movement", name: "Recovery and mobility", intent: "restore_recovery",
        priority: 1, urgency: 1, fatigueCost: 1, recoveryCost: 1,
        canMerge: false, canSplit: false, canCarryForward: false, status: "pending",
      },
      readiness,
      reasons: [
        ...(readiness.deloadRequired ? ["Deload — lower volume and no progression."] : []),
        recoveryRequired && activeObjectives(objectives).length > 0
          ? "Remaining training objectives are too demanding for current recovery — prioritising easy movement."
          : "No eligible training objectives remain — prioritising recovery rather than forcing additional training.",
        ...(readiness.limitingFactors.length ? [`Main limiting factors: ${readiness.limitingFactors.join(", ")}.`] : []),
      ],
    };
  }

  const parsedEvaluation = evaluatedAt ? Date.parse(evaluatedAt) : NaN;
  const cutoff = Number.isFinite(parsedEvaluation) ? parsedEvaluation : Date.now();
  const validHistory = sessionHistory.filter(s => Number.isFinite(Date.parse(s.completedAt)) && Date.parse(s.completedAt) <= cutoff).sort((a,b) => Date.parse(b.completedAt) - Date.parse(a.completedAt));
  const assignment = selectTrainingBlueprint(athlete, state, readiness.status, onboarding, foundationSessionsCompleted);
  const debtSnapshot = calculateTrainingDebt({ athlete, objectives, state, readiness, blueprintId: assignment.blueprintId, history: { completedSessions: validHistory, persistedDebt: trainingDebt, evaluatedAt } });
  const scoredObjectives = candidates.map((objective) => {
    let score = objective.priority + objective.urgency;
    score += debtBoostForObjective(objective.id, trainingDebt);
    // Keep quality-level debt supplementary to the established mission rotation.
    const objectiveBoost = applyDebtToMissionPriority({ ...debtSnapshot, objectiveDebt: [] }, { missionId: objective.id, missionIntent: objective.intent, readiness, state }).boost;
    score += Math.min(5, objectiveBoost);
    // DT-040: distinguish neglected missions even when their qualities overlap.
    if (validHistory.length > 0 && readiness.status === "green") {
      const latest = Number.isFinite(cutoff) ? cutoff : Date.parse(validHistory[0].completedAt);
      const last = validHistory.find(s => s.objectiveId === objective.id && missionCompletionRate(s) >= 0.7);
      const days = last ? Math.max(0, (latest - Date.parse(last.completedAt)) / 86400000) : 28;
      score += Math.min(60, Math.max(0, days - 7) * 3);
    }

    if (athlete.goals[0] === "lose_fat" && objective.id === "zone-2") {
      score += 20;
    }
    if (athlete.goals[0] === "build_muscle" && objective.id === "upper-strength") {
      score += 15;
    }
    if (athlete.goals[0] === "athletic_performance" && objective.id === "power") {
      score += 15;
    }
    if (athlete.goals[0] === "conditioning" && objective.id === "zone-2") {
      score += 20;
    }
    if (athlete.goals[0] === "mobility" && objective.id === "mobility") {
      score += 25;
    }

    if (readiness.score < 60) {
      score -= objective.fatigueCost;
    }

    if (state.availableMinutes < 60 && objective.fatigueCost > 70) {
      score -= 25;
    }

    if (
      (hasPainAtOrAbove(state, "hip", 5) ||
        hasPainAtOrAbove(state, "lowerBack", 5)) &&
      objective.name.toLowerCase().includes("lower")
    ) {
      score -= 40;
    }

    if (
      (hasPainAtOrAbove(state, "shoulder", 5) ||
        hasPainAtOrAbove(state, "upperBack", 5)) &&
      objective.name.toLowerCase().includes("upper")
    ) {
      score -= 35;
    }

    if (
      hasPainAtOrAbove(state, "knee", 5) &&
      objective.intent === "develop_power"
    ) {
      score -= 30;
    }

    return {
      objective,
      score,
    };
  });

  const chosen = scoredObjectives.sort((a, b) => b.score - a.score)[0];
  const debtLeader = highestDebtObjective(trainingDebt, objectives);
  const reasons: string[] = [];
  if (readiness.deloadRequired) reasons.push("Deload — lower volume, no progression, pain and safety first.");
  if (recoveryRequired) reasons.push(recentHardSessions >= 3
    ? "Recovery priority — recent hard sessions require lower-stress training."
    : "Recovery priority — current readiness requires lower-stress training.");

  if (
    debtLeader.objective &&
    chosen.objective.id === debtLeader.objective.id &&
    debtLeader.amount > 0
  ) {
    reasons.push(
      `We prioritised ${chosen.objective.name} because training debt is increasing (${debtLeader.amount}).`
    );
  } else {
    reasons.push(`${chosen.objective.name} is the highest-value mission today.`);
  }

  if (readiness.score < 60) {
    reasons.push(
      `Readiness is ${readiness.score}/100 — fatigue cost reduced high-stress options.`
    );
  } else {
    reasons.push(
      `${athlete.name}'s calculated readiness is ${readiness.score}/100 (${readiness.status}).`
    );
  }

  if (state.availableMinutes < 60) {
    reasons.push(
      `Only ${state.availableMinutes} minutes available — session density will adapt.`
    );
  }

  const activePain = getActivePainAreas(state);
  if (activePain.length > 0) {
    const summary = formatActivePainSummary(state).join(", ");
    const hasModerate = activePain.some((p) => !p.severe);
    const hasSevere = activePain.some((p) => p.severe);

    if (hasModerate && !hasSevere) {
      reasons.push(
        `${summary} reported — training continues with thorough activation and rehab prep for affected areas.`
      );
    } else if (hasSevere) {
      reasons.push(
        `${summary} reported — session includes targeted activation; high-stress work around painful joints is limited.`
      );
    }
  }

  if (
    (hasPainAtOrAbove(state, "hip", 5) ||
      hasPainAtOrAbove(state, "lowerBack", 5)) &&
    chosen.objective.name.toLowerCase().includes("lower")
  ) {
    reasons.push(
      "Lower-body pain flagged — load and joint stress will be managed carefully."
    );
  }

  if (
    (hasPainAtOrAbove(state, "shoulder", 5) ||
      hasPainAtOrAbove(state, "upperBack", 5)) &&
    chosen.objective.name.toLowerCase().includes("upper")
  ) {
    reasons.push(
      "Upper-body pain flagged — pressing volume and shoulder stress may reduce."
    );
  }

  if (readiness.limitingFactors.length > 0) {
    reasons.push(
      `Main limiting factors: ${readiness.limitingFactors.join(", ")}.`
    );
  }

  return {
    chosenObjective: chosen.objective,
    readiness,
    reasons,
  };
}

export function buildScheduledDecision({
  athlete,
  state,
  objectives,
  trainingDebt = [],
  readinessOverride,
  onboarding,
  sessionHistory = [],
  evaluatedAt,
  foundationSessionsCompleted = completedFoundationSessions(sessionHistory, evaluatedAt),
  recentHardSessions = 0,
  consecutiveRedSessions = 0,
  scheduledObjective,
  scheduleReasons = [],
}: BuildDecisionInput & {
  scheduledObjective: TrainingObjective;
  scheduleReasons?: string[];
}): CoachDecision {
  const base = buildDecision({ athlete, state, objectives, trainingDebt, readinessOverride, onboarding, sessionHistory, evaluatedAt, foundationSessionsCompleted, recentHardSessions, consecutiveRedSessions });

  const recoveryRequired = recentHardSessions >= 3 || base.readiness.deloadRequired === true;
  const recoveryIntent = ["develop_capacity", "improve_mobility", "restore_recovery"].includes(scheduledObjective.intent);
  if ((recoveryRequired && !recoveryIntent) || scheduledObjective.status === "completed" || scheduledObjective.status === "dropped" ||
      ((base.readiness.status === "red" || recentHardSessions >= 3) && scheduledObjective.fatigueCost > base.chosenObjective.fatigueCost)) {
    return { ...base, reasons: [`${scheduledObjective.name} deferred — current objective status or recovery takes priority.`, ...base.reasons] };
  }

  const reasons = [
    `${scheduledObjective.name} is on today's schedule.`,
    ...scheduleReasons.filter(
      (reason) => !reason.startsWith("Remaining week plan")
    ),
    ...base.reasons.filter(
      (reason) =>
        !reason.includes("highest-value mission") &&
        !reason.startsWith(`${scheduledObjective.name} is the highest`)
    ),
  ];

  return {
    chosenObjective: scheduledObjective,
    readiness: base.readiness,
    reasons,
  };
}
