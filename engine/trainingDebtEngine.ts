import { missionCompletionRate } from "./sessionProgressUpdates";
import { isPreparationExercise, getSetCount, hasMovementBreakdown, setCompletionFraction } from "../lib/sessionSets";
import type { SessionComponentKind } from "../types/sessionBlueprint";
import type { Exercise } from "../types/exercise";
import { resolveExercise } from "./exerciseGraph";
import type {
  AthleticQuality,
  BlueprintId,
  MovementPattern,
  MovementPriorityRank,
  MovementRequirement,
} from "../types/movement";
import { canonicalPattern } from "../types/movement";
import type { TrainingObjective, ObjectiveIntent } from "../types/objectives";
import type { AthleteState } from "../types/state";
import type { CompletedSessionResult } from "../types/sessionResult";
import type {
  BlueprintDebt,
  DebtDimension,
  DebtMissionPriorityInput,
  DebtMovementPriorityInput,
  MovementPatternDebt,
  QualityDebt,
  SessionHistorySummary,
  TrainingDebt,
  TrainingDebtEntry,
  TrainingDebtInput,
  TrainingDebtReason,
  TrainingDebtSnapshot,
} from "../types/trainingDebt";

const LOOKBACK_SESSIONS = 8;
const STALENESS_DAYS_THRESHOLD = 10;
const MAX_DEBT = 100;

const LOWER_FORCE_PATTERNS: MovementPattern[] = ["squat", "hinge", "lunge"];
const POSTERIOR_CHAIN_PATTERNS: MovementPattern[] = ["hinge", "pull"];
const UNILATERAL_PATTERNS: MovementPattern[] = ["lunge", "step"];
const SPRINT_LOCOMOTION_PATTERNS: MovementPattern[] = [
  "sprint",
  "locomotion",
  "change_direction",
  "decelerate",
];
const POWER_PATTERNS: MovementPattern[] = ["jump", "throw", "sprint", "land"];
const MOBILITY_PATTERNS: MovementPattern[] = ["mobility", "breathe", "locomotion"];
const CONDITIONING_CATEGORIES = new Set(["conditioning", "locomotion"]);

const INTENT_QUALITY_MAP: Partial<
  Record<ObjectiveIntent, AthleticQuality[]>
> = {
  develop_force: ["strength"],
  develop_power: ["power", "speed", "elasticity"],
  build_muscle: ["strength"],
  develop_capacity: ["endurance", "work_capacity"],
  improve_mobility: ["mobility"],
  improve_skill: ["skill", "coordination", "speed"],
  restore_recovery: ["mobility", "robustness"],
};

const INTENT_PATTERN_MAP: Partial<
  Record<ObjectiveIntent, MovementPattern[]>
> = {
  develop_force: ["squat", "hinge", "lunge", "push", "pull"],
  develop_power: ["jump", "throw", "sprint", "land"],
  develop_capacity: ["locomotion", "carry"],
  improve_mobility: ["mobility", "breathe"],
  improve_skill: ["sprint", "jump", "change_direction"],
  restore_recovery: ["mobility", "breathe", "locomotion"],
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function maxPainSeverity(state: AthleteState): number {
  return Math.max(
    0,
    ...Object.values(state.pain).map((p) => (p.hasPain ? p.severity : 0))
  );
}

function daysSince(isoDate: string, now = Date.now()): number {
  const then = new Date(isoDate).getTime();
  if (Number.isNaN(then)) return STALENESS_DAYS_THRESHOLD + 1;
  return Math.floor((now - then) / (1000 * 60 * 60 * 24));
}

function addDebt(
  map: MovementPatternDebt,
  pattern: MovementPattern,
  amount: number
): void {
  const key = canonicalPattern(pattern);
  map[key] = clamp((map[key] ?? 0) + amount, 0, MAX_DEBT);
}

function addQualityDebt(
  map: QualityDebt,
  quality: AthleticQuality,
  amount: number
): void {
  map[quality] = clamp((map[quality] ?? 0) + amount, 0, MAX_DEBT);
}

function entryId(dimension: DebtDimension, key: string): string {
  return `debt-${dimension}-${key}`;
}

function makeEntry(params: {
  dimension: DebtDimension;
  key: string;
  amount: number;
  priority: number;
  reason: TrainingDebtReason;
  message: string;
  objectiveId?: string;
  createdWeek?: number;
  resolved?: boolean;
}): TrainingDebtEntry {
  return {
    id: entryId(params.dimension, params.key),
    dimension: params.dimension,
    key: params.key,
    amount: clamp(params.amount, 0, MAX_DEBT),
    priority: params.priority,
    reason: params.reason,
    message: params.message,
    resolved: params.resolved ?? false,
    createdWeek: params.createdWeek,
    objectiveId: params.objectiveId,
  };
}

function exercisePatterns(exercise: Exercise): MovementPattern[] {
  const patterns = new Set<MovementPattern>([
    canonicalPattern(exercise.movementPattern),
    exercise.movementPattern,
  ]);
  return [...patterns];
}

function sessionExposure(
  sessions: CompletedSessionResult[]
): {
  patterns: Set<MovementPattern>;
  qualities: Set<AthleticQuality>;
  lastQualityAt: Partial<Record<AthleticQuality, string>>;
  categories: Set<string>;
  lastPatternAt: Partial<Record<MovementPattern, string>>;
  mobilitySkipCount: number;
  reducedVolumeCount: number;
  readinessModifiedCount: number;
  painModifiedCount: number;
  highRpeCount: number;
} {
  const patterns = new Set<MovementPattern>();
  const qualities = new Set<AthleticQuality>();
  const lastQualityAt: Partial<Record<AthleticQuality, string>> = {};
  const creditQuality = (quality: AthleticQuality, date: string) => {
    qualities.add(quality);
    if (!lastQualityAt[quality] || Date.parse(date) > Date.parse(lastQualityAt[quality]!)) lastQualityAt[quality] = date;
  };
  const categories = new Set<string>();
  const lastPatternAt: Partial<Record<MovementPattern, string>> = {};
  let mobilitySkipCount = 0;
  let reducedVolumeCount = 0;
  let readinessModifiedCount = 0;
  let painModifiedCount = 0;
  let highRpeCount = 0;

  for (const result of sessions) {
    const completedAt = result.completedAt;

    if (missionCompletionRate(result) < 0.7) {
      reducedVolumeCount += 1;
    }
    if (result.summary.averageRPE !== undefined && result.summary.averageRPE >= 8.5) {
      highRpeCount += 1;
    }

    for (const sessionExercise of result.session.exercises) {
      const ex = sessionExercise.exercise;
      // Count delivered training, not merely prescribed exercises or warm-up exposure.
      const expectedSets = getSetCount(sessionExercise.prescription);
      const validLogs = new Map((result.setLogs[sessionExercise.id] ?? [])
        .filter(l => Number.isInteger(l.setNumber) && l.setNumber >= 1 && l.setNumber <= expectedSets)
        .map(l => [l.setNumber, l]));
      const completedSets = [...validLogs.values()].filter(l => !hasMovementBreakdown([l])).reduce((sum, log) => sum + setCompletionFraction(log, sessionExercise.prescription), 0);
      if (!isPreparationExercise(sessionExercise) && !hasMovementBreakdown([...validLogs.values()]) && completedSets >= expectedSets * 0.7) {
        // A movement pattern alone does not establish its training stimulus.
        const graph = resolveExercise(ex).graph;
        creditQuality(graph.primaryAthleticQuality, completedAt);
        // Secondary qualities are not automatically credited as a full training stimulus.
        if (graph.primaryAthleticQuality === "endurance" && ex.category === "conditioning") {
          creditQuality("work_capacity", completedAt);
        }
        categories.add(ex.category);
        categories.add(canonicalPattern(ex.movementPattern));
        for (const pattern of exercisePatterns(ex)) {
          patterns.add(pattern);
          if (!lastPatternAt[pattern] || Date.parse(completedAt) > Date.parse(lastPatternAt[pattern]!)) {
            lastPatternAt[pattern] = completedAt;
          }
        }
      }

      if (ex.category === "mobility" || ex.movementPattern === "mobility") {
        const logs = result.setLogs[sessionExercise.id] ?? [];
        const expected = sessionExercise.prescription.sets ?? 1;
        const missed =
          logs.filter((l) => l.quality === "missed").length +
          Math.max(0, expected - logs.length);
        if (missed > 0 || result.summary.completionRate < 0.6) {
          mobilitySkipCount += 1;
        }
      }

      const notes = [
        sessionExercise.prescription.notes,
        sessionExercise.prescription.coachingNotes,
        sessionExercise.selectionReason,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      if (notes.includes("recovery") || notes.includes("readiness")) {
        readinessModifiedCount += 1;
      }
      if (notes.includes("pain")) {
        painModifiedCount += 1;
      }
    }
  }

  return {
    patterns,
    qualities,
    lastQualityAt,
    categories,
    lastPatternAt,
    mobilitySkipCount,
    reducedVolumeCount,
    readinessModifiedCount,
    painModifiedCount,
    highRpeCount,
  };
}

function stalenessDebt(
  pattern: MovementPattern,
  lastPatternAt: Partial<Record<MovementPattern, string>>,
  now = Date.now()
): number {
  const last = lastPatternAt[pattern] ?? lastPatternAt[canonicalPattern(pattern)];
  if (!last) return 20;
  const days = daysSince(last, now);
  if (days <= STALENESS_DAYS_THRESHOLD) return 0;
  return clamp((days - STALENESS_DAYS_THRESHOLD) * 3, 0, 35);
}

function aggregateSpecialtyDebts(
  movementDebt: MovementPatternDebt,
  qualityDebt: QualityDebt
): Pick<
  TrainingDebtSnapshot,
  | "strengthDebt"
  | "powerDebt"
  | "mobilityDebt"
  | "conditioningDebt"
  | "unilateralDebt"
  | "posteriorChainDebt"
  | "sprintLocomotionDebt"
  | "recoveryDebt"
> {
  const strengthDebt = clamp(
    (qualityDebt.strength ?? 0) +
      LOWER_FORCE_PATTERNS.reduce((s, p) => s + (movementDebt[p] ?? 0), 0) * 0.25,
    0,
    MAX_DEBT
  );

  const powerDebt = clamp(
    (qualityDebt.power ?? 0) +
      POWER_PATTERNS.reduce((s, p) => s + (movementDebt[p] ?? 0), 0) * 0.3,
    0,
    MAX_DEBT
  );

  const mobilityDebt = clamp(
    (qualityDebt.mobility ?? 0) +
      MOBILITY_PATTERNS.reduce((s, p) => s + (movementDebt[p] ?? 0), 0) * 0.35,
    0,
    MAX_DEBT
  );

  const conditioningDebt = clamp(
    (qualityDebt.endurance ?? 0) +
      (qualityDebt.work_capacity ?? 0) * 0.5 +
      (movementDebt.locomotion ?? 0) * 0.4 +
      (movementDebt.carry ?? 0) * 0.2,
    0,
    MAX_DEBT
  );

  const unilateralDebt = clamp(
    UNILATERAL_PATTERNS.reduce((s, p) => s + (movementDebt[p] ?? 0), 0),
    0,
    MAX_DEBT
  );

  const posteriorChainDebt = clamp(
    POSTERIOR_CHAIN_PATTERNS.reduce((s, p) => s + (movementDebt[p] ?? 0), 0),
    0,
    MAX_DEBT
  );

  const sprintLocomotionDebt = clamp(
    SPRINT_LOCOMOTION_PATTERNS.reduce((s, p) => s + (movementDebt[p] ?? 0), 0),
    0,
    MAX_DEBT
  );

  const recoveryDebt = clamp(qualityDebt.robustness ?? 0, 0, MAX_DEBT);

  return {
    strengthDebt,
    powerDebt,
    mobilityDebt,
    conditioningDebt,
    unilateralDebt,
    posteriorChainDebt,
    sprintLocomotionDebt,
    recoveryDebt,
  };
}

function buildEntriesFromSnapshot(
  snapshot: Omit<TrainingDebtSnapshot, "entries" | "ranked" | "explanations">
): TrainingDebtEntry[] {
  const entries: TrainingDebtEntry[] = [];

  for (const [key, amount] of Object.entries(snapshot.movementDebt)) {
    if (!amount || amount <= 0) continue;
    entries.push(
      makeEntry({
        dimension: "movement_pattern",
        key,
        amount,
        priority: Math.round(amount),
        reason: "under_served",
        message: `${key} pattern under-served (${amount}).`,
      })
    );
  }

  for (const [key, amount] of Object.entries(snapshot.qualityDebt)) {
    if (!amount || amount <= 0) continue;
    entries.push(
      makeEntry({
        dimension: "athletic_quality",
        key,
        amount,
        priority: Math.round(amount),
        reason: "under_served",
        message: `${key} quality under-served (${amount}).`,
      })
    );
  }

  const specialty: Array<[DebtDimension, number, string]> = [
    ["strength", snapshot.strengthDebt, "Strength exposure"],
    ["power", snapshot.powerDebt, "Power exposure"],
    ["mobility", snapshot.mobilityDebt, "Mobility exposure"],
    ["conditioning", snapshot.conditioningDebt, "Conditioning exposure"],
    ["unilateral", snapshot.unilateralDebt, "Unilateral work"],
    ["posterior_chain", snapshot.posteriorChainDebt, "Posterior chain work"],
    ["sprint_locomotion", snapshot.sprintLocomotionDebt, "Sprint / locomotion"],
    ["recovery", snapshot.recoveryDebt, "Recovery emphasis"],
  ];

  for (const [dimension, amount, label] of specialty) {
    if (amount <= 0) continue;
    entries.push(
      makeEntry({
        dimension,
        key: dimension,
        amount,
        priority: Math.round(amount),
        reason: "under_served",
        message: `${label} debt at ${amount}.`,
      })
    );
  }

  for (const debt of snapshot.objectiveDebt) {
    if (debt.resolved) continue;
    entries.push(
      makeEntry({
        dimension: "blueprint",
        key: debt.objectiveId,
        amount: debt.amount,
        priority: debt.priority,
        reason: debt.reason,
        message: `Objective ${debt.objectiveId} carries debt (${debt.amount}).`,
        objectiveId: debt.objectiveId,
        createdWeek: debt.createdWeek,
      })
    );
  }

  return entries;
}

export function calculateObjectiveDebt(
  objectives: TrainingObjective[],
  persistedDebt: TrainingDebt[] = []
): TrainingDebt[] {
  const unresolved = persistedDebt.filter((entry) => !entry.resolved);
  return [...unresolved, ...objectives
    .filter(
      (objective) =>
        objective.status === "pending" || objective.status === "deferred"
    )
    .filter((objective) => objective.canCarryForward && !unresolved.some(d => d.objectiveId === objective.id))
    .map((objective) => ({
      id: `debt-${objective.id}-carry`,
      objectiveId: objective.id,
      amount: Math.round(objective.priority * 0.25),
      priority: objective.priority,
      createdWeek: 1,
      reason: "carried_forward" as const,
      resolved: false,
    }))];
}

export function calculateMovementDebt(
  history: SessionHistorySummary,
  requirements: MovementRequirement[] = [],
  blueprintId: BlueprintId
): MovementPatternDebt {
  const sessions = [...history.completedSessions].filter(s => Number.isFinite(Date.parse(s.completedAt)) && (!history.evaluatedAt || !Number.isFinite(Date.parse(history.evaluatedAt)) || Date.parse(s.completedAt) <= Date.parse(history.evaluatedAt))).sort((a,b) => Date.parse(b.completedAt) - Date.parse(a.completedAt)).slice(0, LOOKBACK_SESSIONS);
  const exposure = sessionExposure(sessions);
  const movementDebt: MovementPatternDebt = {};

  for (const missed of history.missedSessions ?? []) {
    const amount = missed.objectiveIntent === "develop_force" ? 30 : 22;
    for (const pattern of INTENT_PATTERN_MAP[missed.objectiveIntent] ?? []) {
      addDebt(movementDebt, pattern, amount);
    }
    if (missed.objectiveIntent === "develop_force") {
      for (const pattern of LOWER_FORCE_PATTERNS) {
        addDebt(movementDebt, pattern, 18);
      }
    }
  }

  const requiredPatterns = new Set<MovementPattern>();
  for (const req of requirements) {
    requiredPatterns.add(canonicalPattern(req.pattern));
    requiredPatterns.add(req.pattern);
  }

  if (requiredPatterns.size === 0) {
    for (const req of requirements) {
      addDebt(movementDebt, req.pattern, 5);
    }
  }

  for (const pattern of requiredPatterns) {
    const stale = stalenessDebt(pattern, exposure.lastPatternAt, history.evaluatedAt && Number.isFinite(Date.parse(history.evaluatedAt)) ? Date.parse(history.evaluatedAt) : sessions.length ? Date.parse(sessions[0].completedAt) : Date.now());
    if (stale > 0) addDebt(movementDebt, pattern, stale);
  }

  if (!exposure.patterns.has("squat") && !exposure.patterns.has("hinge")) {
    for (const pattern of LOWER_FORCE_PATTERNS) {
      addDebt(movementDebt, pattern, sessions.length === 0 ? 15 : 22);
    }
  }

  if (exposure.mobilitySkipCount >= 2) {
    for (const pattern of MOBILITY_PATTERNS) {
      addDebt(movementDebt, pattern, 12 * exposure.mobilitySkipCount);
    }
  }

  const hasPower = POWER_PATTERNS.some((p) => exposure.patterns.has(p));
  if (!hasPower && blueprintId !== "longevity" && blueprintId !== "return-to-sport") {
    for (const pattern of POWER_PATTERNS) {
      addDebt(movementDebt, pattern, sessions.length === 0 ? 10 : 18);
    }
  }

  const hasUnilateral = UNILATERAL_PATTERNS.some((p) => exposure.patterns.has(p));
  if (!hasUnilateral) {
    for (const pattern of UNILATERAL_PATTERNS) {
      addDebt(movementDebt, pattern, 16);
    }
  }

  const hasSprintLoco = SPRINT_LOCOMOTION_PATTERNS.some((p) =>
    exposure.patterns.has(p)
  );
  if (!hasSprintLoco) {
    for (const pattern of SPRINT_LOCOMOTION_PATTERNS) {
      addDebt(movementDebt, pattern, 14);
    }
  }

  const hasPosterior = POSTERIOR_CHAIN_PATTERNS.some((p) =>
    exposure.patterns.has(p)
  );
  if (!hasPosterior) {
    for (const pattern of POSTERIOR_CHAIN_PATTERNS) {
      addDebt(movementDebt, pattern, 12);
    }
  }

  const hasConditioning = [...exposure.categories].some((c) =>
    CONDITIONING_CATEGORIES.has(c)
  );
  if (!hasConditioning) {
    addDebt(movementDebt, "locomotion", 18);
    addDebt(movementDebt, "carry", 8);
  }

  return movementDebt;
}

export function calculateQualityDebt(
  history: SessionHistorySummary,
  movementDebt: MovementPatternDebt
): QualityDebt {
  const sessions = [...history.completedSessions].filter(s => Number.isFinite(Date.parse(s.completedAt)) && (!history.evaluatedAt || !Number.isFinite(Date.parse(history.evaluatedAt)) || Date.parse(s.completedAt) <= Date.parse(history.evaluatedAt))).sort((a,b) => Date.parse(b.completedAt) - Date.parse(a.completedAt)).slice(0, LOOKBACK_SESSIONS);
  const exposure = sessionExposure(sessions);
  const qualityDebt: QualityDebt = {};
  if (sessions.length > 0) {
    for (const quality of ["strength", "power", "endurance", "mobility"] as const) {
      const last = exposure.lastQualityAt[quality];
      const reference = history.evaluatedAt && Number.isFinite(Date.parse(history.evaluatedAt)) ? Date.parse(history.evaluatedAt) : Date.parse(sessions[0].completedAt);
      if (!last) addQualityDebt(qualityDebt, quality, 20);
      else addQualityDebt(qualityDebt, quality, clamp((daysSince(last, reference) - STALENESS_DAYS_THRESHOLD) * 3, 0, 35));
    }
  }

  for (const missed of history.missedSessions ?? []) {
    for (const quality of INTENT_QUALITY_MAP[missed.objectiveIntent] ?? []) {
      addQualityDebt(qualityDebt, quality, 25);
    }
  }

  for (const result of sessions) {
    if (missionCompletionRate(result) < 0.5) {
      const objective = result.objectiveId;
      if (objective.toLowerCase().includes("lower")) {
        addQualityDebt(qualityDebt, "strength", 15);
      }
      if (objective.toLowerCase().includes("power")) {
        addQualityDebt(qualityDebt, "power", 15);
      }
    }
    if (missionCompletionRate(result) < 0.7 && missionCompletionRate(result) >= 0.4) {
      addQualityDebt(qualityDebt, "work_capacity", 8);
    }
  }

  if (exposure.readinessModifiedCount >= 2) {
    addQualityDebt(qualityDebt, "robustness", 12);
  }
  if (exposure.painModifiedCount >= 1) {
    addQualityDebt(qualityDebt, "mobility", 10);
    addQualityDebt(qualityDebt, "robustness", 8);
  }
  if (exposure.highRpeCount >= 2) {
    addQualityDebt(qualityDebt, "robustness", 20);
  }

  if ((movementDebt.squat ?? 0) + (movementDebt.hinge ?? 0) > 30) {
    addQualityDebt(qualityDebt, "strength", 15);
  }
  if ((movementDebt.jump ?? 0) + (movementDebt.throw ?? 0) > 20) {
    addQualityDebt(qualityDebt, "power", 18);
  }
  if ((movementDebt.mobility ?? 0) > 25) {
    addQualityDebt(qualityDebt, "mobility", 20);
  }
  if ((movementDebt.locomotion ?? 0) > 20) {
    addQualityDebt(qualityDebt, "endurance", 15);
    addQualityDebt(qualityDebt, "work_capacity", 10);
  }

  return qualityDebt;
}

export function calculateTrainingDebt(input: TrainingDebtInput): TrainingDebtSnapshot {
  const history: SessionHistorySummary = input.history ?? {
    completedSessions: [],
    missedSessions: [],
    persistedDebt: [],
  };

  const requirements = input.movementRequirements ?? [];
  const objectiveDebt = calculateObjectiveDebt(
    input.objectives,
    history.persistedDebt ?? []
  );

  const movementDebt = calculateMovementDebt(
    history,
    requirements,
    input.blueprintId
  );
  const qualityDebt = calculateQualityDebt(history, movementDebt);

  const blueprintDebt: BlueprintDebt = {};
  blueprintDebt[input.blueprintId] = 0;
  for (const debt of objectiveDebt) {
    blueprintDebt[input.blueprintId] =
      (blueprintDebt[input.blueprintId] ?? 0) + debt.amount * 0.1;
  }

  let safetyCapped = false;
  const cappedMovement = { ...movementDebt };
  const cappedQuality = { ...qualityDebt };

  const pain = maxPainSeverity(input.state);
  if (pain >= 4) {
    addQualityDebt(cappedQuality, "robustness", pain * 2);
  }

  if (input.readiness.status === "red" || input.readiness.status === "amber") {
    addQualityDebt(
      cappedQuality,
      "robustness",
      input.readiness.status === "red" ? 25 : 12
    );
  }

  if (input.readiness.status === "red" || pain >= 6) {
    safetyCapped = true;
    for (const pattern of POWER_PATTERNS) {
      if ((cappedMovement[pattern] ?? 0) > 8) {
        cappedMovement[pattern] = 8;
      }
    }
    for (const pattern of SPRINT_LOCOMOTION_PATTERNS) {
      if ((cappedMovement[pattern] ?? 0) > 6) {
        cappedMovement[pattern] = 6;
      }
    }
    cappedQuality.power = Math.min(cappedQuality.power ?? 0, 10);
    cappedQuality.speed = Math.min(cappedQuality.speed ?? 0, 8);
  }

  const partial: Omit<TrainingDebtSnapshot, "entries" | "ranked" | "explanations"> = {
    blueprintDebt,
    movementDebt: cappedMovement,
    qualityDebt: cappedQuality,
    objectiveDebt,
    safetyCapped,
    ...aggregateSpecialtyDebts(cappedMovement, cappedQuality),
  };

  const entries = buildEntriesFromSnapshot(partial);
  const ranked = rankTrainingDebt(entries);
  const explanations = explainTrainingDebt({
    ...partial,
    entries,
    ranked,
    explanations: [],
  });

  return {
    ...partial,
    entries,
    ranked,
    explanations,
  };
}

export function rankTrainingDebt(entries: TrainingDebtEntry[]): TrainingDebtEntry[] {
  return [...entries]
    .filter((e) => !e.resolved && e.amount > 0)
    .sort((a, b) => b.priority - a.priority || b.amount - a.amount);
}

export function explainTrainingDebt(snapshot: TrainingDebtSnapshot): string[] {
  const lines: string[] = [];

  if (snapshot.ranked.length === 0) {
    lines.push("Training debt is balanced — no major under-served qualities.");
    return lines;
  }

  const top = snapshot.ranked.slice(0, 3);
  lines.push(
    `Training debt (coaching memory): ${top.map((e) => `${e.message}`).join(" ")}`
  );

  if (snapshot.strengthDebt >= 25) {
    lines.push(
      "Lower-force work is under-served — squat, hinge, and lunge priority increased."
    );
  }
  if (snapshot.powerDebt >= 20) {
    lines.push("Power exposure is behind — low-fatigue power work favoured when readiness allows.");
  }
  if (snapshot.mobilityDebt >= 20) {
    lines.push("Mobility has been skipped — mobility slots move earlier in the session.");
  }
  if (snapshot.conditioningDebt >= 20) {
    lines.push("Conditioning is behind — low-interference aerobic work added where possible.");
  }
  if (snapshot.unilateralDebt >= 18) {
    lines.push("Unilateral work is missing — lunge and step patterns prioritised.");
  }
  if (snapshot.sprintLocomotionDebt >= 18) {
    lines.push("Sprint and locomotion exposure is behind — mechanics before intensity.");
  }
  if (snapshot.recoveryDebt >= 25) {
    lines.push("Recovery debt is elevated — intensity reduced, mobility and flush work emphasised.");
  }
  if (snapshot.safetyCapped) {
    lines.push(
      "Debt boosts capped — safety and readiness take priority over debt resolution."
    );
  }

  return lines;
}

function debtBoostForPattern(
  pattern: MovementPattern,
  snapshot: TrainingDebtSnapshot
): number {
  const key = canonicalPattern(pattern);
  const movement = snapshot.movementDebt[key] ?? snapshot.movementDebt[pattern] ?? 0;

  let boost = movement * 0.35;

  if (LOWER_FORCE_PATTERNS.includes(key)) {
    boost += snapshot.strengthDebt * 0.2;
  }
  if (POWER_PATTERNS.includes(key)) {
    boost += snapshot.powerDebt * 0.15;
  }
  if (MOBILITY_PATTERNS.includes(key)) {
    boost += snapshot.mobilityDebt * 0.25;
  }
  if (UNILATERAL_PATTERNS.includes(key)) {
    boost += snapshot.unilateralDebt * 0.3;
  }
  if (POSTERIOR_CHAIN_PATTERNS.includes(key)) {
    boost += snapshot.posteriorChainDebt * 0.25;
  }
  if (SPRINT_LOCOMOTION_PATTERNS.includes(key)) {
    boost += snapshot.sprintLocomotionDebt * 0.2;
  }
  if (key === "locomotion" || key === "carry") {
    boost += snapshot.conditioningDebt * 0.2;
  }

  return boost;
}

export function applyDebtToMovementPriority(
  requirements: MovementPriorityRank[],
  snapshot: TrainingDebtSnapshot,
  context: DebtMovementPriorityInput
): MovementPriorityRank[] {
  const pain = context.maxPainSeverity ?? maxPainSeverity(context.state);
  const readiness = context.readiness.status;

  const adjusted = requirements.map((req) => {
    const score = req.score;
    const pattern = canonicalPattern(req.pattern);
    let boost = debtBoostForPattern(pattern, snapshot);

    for (const quality of req.qualities) {
      boost += (snapshot.qualityDebt[quality] ?? 0) * 0.15;
    }

    if (readiness === "red") {
      boost *= 0.25;
      if (req.freshRequired || POWER_PATTERNS.includes(pattern)) {
        boost = Math.min(boost, 5);
      }
      if (SPRINT_LOCOMOTION_PATTERNS.includes(pattern) && pattern === "sprint") {
        boost = 0;
      }
    } else if (readiness === "amber") {
      boost *= 0.6;
      if (POWER_PATTERNS.includes(pattern)) {
        boost = Math.min(boost, 12);
      }
    }

    if (pain >= 6) {
      if (["jump", "sprint", "lunge", "squat", "hinge"].includes(pattern)) {
        boost *= 0.2;
      }
    }

    if (snapshot.recoveryDebt >= 30) {
      if (pattern === "mobility" || pattern === "breathe" || pattern === "locomotion") {
        boost += 15;
      } else if (req.freshRequired) {
        boost *= 0.5;
      }
    }

    return { ...req, score: score + boost };
  });

  const sorted = adjusted.sort((a, b) => b.score - a.score);

  if (snapshot.mobilityDebt >= 20) {
    const mobilityIdx = sorted.findIndex(
      (r) => r.pattern === "mobility" || r.qualities.includes("mobility")
    );
    if (mobilityIdx > 0) {
      const [mobility] = sorted.splice(mobilityIdx, 1);
      sorted.unshift(mobility);
    }
  }

  return sorted;
}

export function applyDebtToMissionPriority(
  snapshot: TrainingDebtSnapshot,
  context: DebtMissionPriorityInput
): { boost: number; reasons: string[] } {
  const reasons: string[] = [];
  let boost = 0;

  for (const debt of snapshot.objectiveDebt) {
    if (!debt.resolved && debt.objectiveId === context.missionId) {
      boost += debt.amount * 0.45;
      reasons.push(
        `Mission carries training debt (${debt.amount}) — coaching memory preserved.`
      );
    }
  }

  const intentBoost: Partial<Record<ObjectiveIntent, number>> = {
    develop_force: snapshot.strengthDebt * 0.15,
    develop_power: snapshot.powerDebt * 0.2,
    develop_capacity: snapshot.conditioningDebt * 0.15,
    improve_mobility: snapshot.mobilityDebt * 0.2,
    restore_recovery: snapshot.recoveryDebt * 0.25,
  };

  boost += intentBoost[context.missionIntent] ?? 0;

  if (context.readiness.status === "red") {
    boost *= 0.3;
    reasons.push("Readiness is red — debt boosts reduced; recovery emphasis.");
  } else if (context.readiness.status === "amber") {
    boost *= 0.65;
  }

  const pain = maxPainSeverity(context.state);
  if (pain >= 6) {
    boost *= 0.5;
    reasons.push("Pain flagged — debt cannot override safety constraints.");
  }

  return { boost, reasons };
}

/** Legacy helpers used by decision engine */
export function debtBoostForObjective(
  objectiveId: string,
  debt: TrainingDebt[]
): number {
  return debt
    .filter((entry) => !entry.resolved && entry.objectiveId === objectiveId)
    .reduce((sum, entry) => sum + entry.amount * 0.45, 0);
}

export function highestDebtObjective(
  debt: TrainingDebt[],
  objectives: TrainingObjective[]
): { objective?: TrainingObjective; amount: number } {
  const unresolved = debt.filter((entry) => !entry.resolved);
  if (unresolved.length === 0) return { amount: 0 };

  const totals = new Map<string, number>();
  for (const entry of unresolved) {
    totals.set(entry.objectiveId, (totals.get(entry.objectiveId) ?? 0) + entry.amount);
  }

  let topObjectiveId = "";
  let topAmount = 0;
  for (const [objectiveId, amount] of totals) {
    if (amount > topAmount) {
      topAmount = amount;
      topObjectiveId = objectiveId;
    }
  }

  return {
    objective: objectives.find((item) => item.id === topObjectiveId),
    amount: topAmount,
  };
}

export function getUnresolvedDebt(debt: TrainingDebt[]): TrainingDebt[] {
  return debt.filter((entry) => !entry.resolved);
}

/** Filler component kinds to prioritise when specific debt is high */
export function debtFillerPriorities(
  snapshot: TrainingDebtSnapshot,
  readiness: TrainingDebtInput["readiness"]
): SessionComponentKind[] {
  const kinds: SessionComponentKind[] = [];

  if (snapshot.mobilityDebt >= 15) kinds.push("mobility");
  if (snapshot.conditioningDebt >= 15) kinds.push("conditioning");
  if (snapshot.powerDebt >= 18 && readiness.status === "green") kinds.push("power");
  if (snapshot.unilateralDebt >= 15) kinds.push("single_leg");
  if (snapshot.posteriorChainDebt >= 15) kinds.push("posterior_chain");
  if (snapshot.recoveryDebt >= 20) kinds.push("mobility", "warmup");

  return kinds;
}
