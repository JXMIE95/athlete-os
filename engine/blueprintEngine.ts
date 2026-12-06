import type { Athlete, Goal, TrainingAge } from "../types/athlete";
import type { AthleteState } from "../types/state";
import type {
  BlueprintAssignment,
  BlueprintDecisionInput,
  BlueprintDecisionReason,
  BlueprintExpressionLevel,
  BlueprintPriorityScores,
  BlueprintReadinessStatus,
  BlueprintSport,
  BlueprintSwitchRecommendation,
  BlueprintSwitchTrigger,
} from "../types/blueprint";
import type { BlueprintId } from "../types/movement";
import type { AthleteOnboardingSnapshot } from "../types/athleteProgress";
import { shouldUseFoundationWeek } from "./foundationWeekProgress";
import { calculateReadiness } from "./readiness";

const ALL_BLUEPRINTS: BlueprintId[] = [
  "athletic-foundation",
  "strength",
  "hypertrophy",
  "hybrid",
  "performance",
  "running",
  "hyrox",
  "fat-loss",
  "longevity",
  "return-to-sport",
];

const GOAL_TO_CANDIDATE: Partial<Record<Goal, BlueprintId>> = {
  mobility: "athletic-foundation",
  lose_fat: "fat-loss",
  build_muscle: "hypertrophy",
  athletic_performance: "performance",
  conditioning: "hybrid",
};

const DOWNGRADE_CHAIN: Partial<Record<BlueprintId, BlueprintId>> = {
  performance: "hybrid",
  hyrox: "hybrid",
  hybrid: "strength",
  hypertrophy: "strength",
  strength: "athletic-foundation",
  running: "athletic-foundation",
  "fat-loss": "strength",
};

const HIGH_DEMAND_BLUEPRINTS: BlueprintId[] = [
  "performance",
  "hyrox",
  "hybrid",
  "strength",
];

const PERFORMANCE_TIER: BlueprintId[] = ["performance", "hyrox"];

function maxPainSeverity(state: AthleteState): number {
  return Math.max(
    0,
    ...Object.values(state.pain).map((p) => (p.hasPain ? p.severity : 0))
  );
}

function hasActivePain(state: AthleteState, threshold = 4): boolean {
  return maxPainSeverity(state) >= threshold;
}

function pushReason(
  reasons: BlueprintDecisionReason[],
  messages: string[],
  trigger: BlueprintSwitchTrigger,
  message: string
): void {
  reasons.push({ trigger, message });
  messages.push(message);
}

function goalCandidate(
  athlete: Athlete,
  sport: BlueprintSport
): BlueprintId {
  if (sport === "hyrox") return "hyrox";
  if (sport === "running") return "running";
  if (sport === "field") return "performance";

  const primary = athlete.goals[0];
  if (primary && GOAL_TO_CANDIDATE[primary]) {
    return GOAL_TO_CANDIDATE[primary]!;
  }

  if (athlete.trainingAge === "advanced") return "hybrid";
  if (athlete.trainingAge === "intermediate") return "strength";
  return "athletic-foundation";
}

function isRecoveryLimited(input: BlueprintDecisionInput): boolean {
  const { athlete, state } = input;
  return (
    athlete.age >= 50 ||
    state.stress > 7 ||
    state.sleepHours < 6 ||
    state.energy < 5 ||
    (input.consecutiveRedSessions ?? 0) >= 2
  );
}

function expressionLevel(
  readiness: BlueprintReadinessStatus,
  downgraded: boolean
): BlueprintExpressionLevel {
  if (downgraded) return "downgraded";
  if (readiness === "red") return "red";
  if (readiness === "amber") return "amber";
  return "full";
}

function downgradeOne(
  blueprintId: BlueprintId,
  reasons: BlueprintDecisionReason[],
  messages: string[],
  trigger: BlueprintSwitchTrigger,
  message: string
): BlueprintId {
  const next = DOWNGRADE_CHAIN[blueprintId] ?? "athletic-foundation";
  pushReason(reasons, messages, trigger, message);
  return next;
}

function applyExperienceFloor(
  candidate: BlueprintId,
  trainingAge: TrainingAge,
  reasons: BlueprintDecisionReason[],
  messages: string[]
): BlueprintId {
  if (trainingAge === "beginner") {
    if (candidate !== "athletic-foundation" && candidate !== "return-to-sport") {
      pushReason(
        reasons,
        messages,
        "experience_floor",
        "Beginner — Athletic Foundation builds competency before specialisation."
      );
      return "athletic-foundation";
    }
  }

  if (trainingAge === "beginner" || trainingAge === "intermediate") {
    if (PERFORMANCE_TIER.includes(candidate)) {
      pushReason(
        reasons,
        messages,
        "experience_floor",
        "Performance-tier strategies require sufficient training age — routed to Hybrid."
      );
      return "hybrid";
    }
    if (candidate === "hyrox") {
      pushReason(
        reasons,
        messages,
        "hyrox_prerequisite",
        "Hyrox requires established capacity — build Hybrid base first."
      );
      return "hybrid";
    }
  }

  return candidate;
}

function applyJointCapacityGate(
  candidate: BlueprintId,
  input: BlueprintDecisionInput,
  reasons: BlueprintDecisionReason[],
  messages: string[]
): BlueprintId {
  const jointPass = input.movementQuality?.jointCapacityPass;
  if (jointPass !== false) return candidate;
  if (!HIGH_DEMAND_BLUEPRINTS.includes(candidate)) return candidate;

  const downgraded = downgradeOne(
    candidate,
    reasons,
    messages,
    "joint_capacity_fail",
    "Joint capacity below standard — stepping down strategy while building tissue tolerance."
  );
  return downgraded;
}

function applyHyroxPrerequisites(
  candidate: BlueprintId,
  input: BlueprintDecisionInput,
  reasons: BlueprintDecisionReason[],
  messages: string[]
): BlueprintId {
  if (candidate !== "hyrox") return candidate;

  const hasCapacity =
    (input.hasRunBase && input.hasHybridCapacity) ||
    (input.athlete.trainingAge === "advanced" &&
      input.athlete.goals.includes("conditioning"));

  if (hasCapacity) return candidate;

  if (input.hasRunBase) {
    pushReason(
      reasons,
      messages,
      "hyrox_prerequisite",
      "Hyrox needs mixed-modal capacity — Hybrid strategy until station capacity is established."
    );
    return "hybrid";
  }

  pushReason(
    reasons,
    messages,
    "hyrox_prerequisite",
    "Hyrox requires a run base — Running strategy comes first."
  );
  return "running";
}

function applyPerformanceGuard(
  candidate: BlueprintId,
  input: BlueprintDecisionInput,
  readiness: BlueprintReadinessStatus,
  pain: number,
  reasons: BlueprintDecisionReason[],
  messages: string[]
): { blueprintId: BlueprintId; downgradedFrom?: BlueprintId } {
  if (candidate !== "performance") {
    return { blueprintId: candidate };
  }

  const movementPass = input.movementQuality?.overallPass !== false;
  const painOk = pain < 4;
  const readinessOk = readiness === "green";

  if (painOk && readinessOk && movementPass && input.athlete.trainingAge === "advanced") {
    return { blueprintId: candidate };
  }

  let result: BlueprintId = candidate;
  let downgradedFrom: BlueprintId | undefined;

  if (!painOk || !readinessOk || !movementPass) {
    downgradedFrom = candidate;
    result = "hybrid";
    pushReason(
      reasons,
      messages,
      "performance_guard",
      "Performance requires green readiness, low pain, and movement quality — expressing through Hybrid today."
    );
  }

  if (
    input.consecutiveRedSessions !== undefined &&
    input.consecutiveRedSessions >= 3
  ) {
    downgradedFrom = result;
    result = downgradeOne(
      result,
      reasons,
      messages,
      "fatigue_downgrade",
      "Sustained low readiness — temporary downgrade protects longevity."
    );
  }

  return { blueprintId: result, downgradedFrom };
}

function applyReadinessDowngrade(
  candidate: BlueprintId,
  input: BlueprintDecisionInput,
  readiness: BlueprintReadinessStatus,
  reasons: BlueprintDecisionReason[],
  messages: string[]
): { blueprintId: BlueprintId; downgradedFrom?: BlueprintId } {
  if (readiness !== "red") {
    return { blueprintId: candidate };
  }

  if (candidate === "athletic-foundation" || candidate === "return-to-sport") {
    return { blueprintId: candidate };
  }

  const downgraded = DOWNGRADE_CHAIN[candidate] ?? "athletic-foundation";
  pushReason(
    reasons,
    messages,
    "readiness_downgrade",
    "Low readiness — strategy expression reduced while preserving training continuity."
  );
  return { blueprintId: downgraded, downgradedFrom: candidate };
}

function applyFatigueDowngrade(
  candidate: BlueprintId,
  input: BlueprintDecisionInput,
  reasons: BlueprintDecisionReason[],
  messages: string[]
): { blueprintId: BlueprintId; downgradedFrom?: BlueprintId } {
  const highFatigue =
    input.state.soreness > 7 ||
    input.state.energy < 4 ||
    (input.consecutiveRedSessions ?? 0) >= 3;

  if (!highFatigue || candidate !== "performance") {
    return { blueprintId: candidate };
  }

  pushReason(
    reasons,
    messages,
    "fatigue_downgrade",
    "High fatigue — Performance downgraded to Hybrid until recovery improves."
  );
  return { blueprintId: "hybrid", downgradedFrom: candidate };
}

function applyTimeConstraints(
  candidate: BlueprintId,
  input: BlueprintDecisionInput,
  reasons: BlueprintDecisionReason[],
  messages: string[]
): BlueprintId {
  const days = input.athlete.availableDays;
  const minutes = input.state.availableMinutes;

  if (days <= 3 || minutes < 45) {
    if (candidate === "hyrox" || candidate === "performance") {
      const next = downgradeOne(
        candidate,
        reasons,
        messages,
        "time_constraint",
        "Limited time or frequency — sustainable strategy selected."
      );
      return next;
    }
  }

  return candidate;
}

function applyLongevityModifier(
  candidate: BlueprintId,
  input: BlueprintDecisionInput,
  readiness: BlueprintReadinessStatus,
  reasons: BlueprintDecisionReason[],
  messages: string[]
): BlueprintId {
  if (!isRecoveryLimited(input)) return candidate;

  if (candidate === "performance" || candidate === "hyrox") {
    if (readiness === "red" || input.athlete.age >= 55) {
      pushReason(
        reasons,
        messages,
        "longevity_modifier",
        "Recovery capacity limited — Longevity rhythm prioritised over peak expression."
      );
      return "longevity";
    }
    pushReason(
      reasons,
      messages,
      "longevity_modifier",
      "Recovery signals elevated — Hybrid sustains output without shock."
    );
    return "hybrid";
  }

  if (input.athlete.age >= 55 && candidate === "hypertrophy") {
    pushReason(
      reasons,
      messages,
      "longevity_modifier",
      "Longevity strategy suits recovery profile and training horizon."
    );
    return "longevity";
  }

  return candidate;
}

function applyCompetitionPrep(
  candidate: BlueprintId,
  input: BlueprintDecisionInput,
  sport: BlueprintSport,
  reasons: BlueprintDecisionReason[],
  messages: string[]
): BlueprintId {
  const weeks = input.competitionWeeksAway;
  if (weeks === undefined || weeks >= 12) return candidate;

  if (candidate === "hypertrophy") {
    const prep: BlueprintId =
      sport === "hyrox" ? "hyrox" : sport === "running" ? "running" : "performance";
    pushReason(
      reasons,
      messages,
      "competition_prep",
      `Competition in ${weeks} weeks — expression strategy overrides hypertrophy block.`
    );
    return prep;
  }

  return candidate;
}

function applyFatLossPreservation(
  candidate: BlueprintId,
  athlete: Athlete,
  reasons: BlueprintDecisionReason[],
  messages: string[],
  warnings: string[]
): BlueprintId {
  if (candidate !== "fat-loss" && !athlete.goals.includes("lose_fat")) {
    return candidate;
  }

  if (athlete.goals.includes("lose_fat")) {
    pushReason(
      reasons,
      messages,
      "fat_loss_preservation",
      "Fat-loss strategy — conditioning supports composition while strength and movement quality are preserved."
    );
    warnings.push(
      "Strength minimum effective volume maintained — do not eliminate force work during deficit."
    );
    return "fat-loss";
  }

  return candidate;
}

function resolveCandidate(input: BlueprintDecisionInput): {
  candidate: BlueprintId;
  reasons: BlueprintDecisionReason[];
  messages: string[];
  warnings: string[];
} {
  const { athlete, state } = input;
  const reasons: BlueprintDecisionReason[] = [];
  const messages: string[] = [];
  const warnings: string[] = [];
  const readinessStatus = input.readinessStatus ?? calculateReadiness(state).status;
  const pain = maxPainSeverity(state);
  const sport = input.sport ?? "none";

  // GATE 1 — Pain override
  if (hasActivePain(state, 4)) {
    pushReason(
      reasons,
      messages,
      "pain_override",
      pain >= 7
        ? `Significant pain (${pain}/10) — Return to Sport adapts training while preserving continuity.`
        : "Active pain — Return to Sport strategy preserves training with adaptation."
    );
    return {
      candidate: "return-to-sport",
      reasons,
      messages,
      warnings,
    };
  }

  // GATE 2 — Movement quality floor
  if (input.movementQuality?.overallPass === false) {
    pushReason(
      reasons,
      messages,
      "movement_quality_fail",
      "Movement quality below standard — Athletic Foundation builds competency first."
    );
    return {
      candidate: "athletic-foundation",
      reasons,
      messages,
      warnings,
    };
  }

  let candidate = input.foundationBlueprintId ?? goalCandidate(athlete, sport);

  if (athlete.goals.includes("lose_fat") && (!input.foundationBlueprintId || candidate === "fat-loss")) {
    candidate = applyFatLossPreservation(
      "fat-loss",
      athlete,
      reasons,
      messages,
      warnings
    );
  } else {
    pushReason(
      reasons,
      messages,
      "goal_routing",
      `${input.foundationBlueprintId ? "Foundation Week" : "Primary goal"} routes to ${candidate.replace(/-/g, " ")} strategy.`
    );
  }

  candidate = applyCompetitionPrep(candidate, input, sport, reasons, messages);
  candidate = applyExperienceFloor(candidate, athlete.trainingAge, reasons, messages);
  candidate = applyJointCapacityGate(candidate, input, reasons, messages);
  candidate = applyHyroxPrerequisites(candidate, input, reasons, messages);

  const perfResult = applyPerformanceGuard(
    candidate,
    input,
    readinessStatus,
    pain,
    reasons,
    messages
  );
  candidate = perfResult.blueprintId;

  const fatigueResult = applyFatigueDowngrade(candidate, input, reasons, messages);
  if (fatigueResult.downgradedFrom) {
    candidate = fatigueResult.blueprintId;
  }

  const readinessResult = applyReadinessDowngrade(
    candidate,
    input,
    readinessStatus,
    reasons,
    messages
  );
  candidate = readinessResult.blueprintId;

  candidate = applyLongevityModifier(
    candidate,
    input,
    readinessStatus,
    reasons,
    messages
  );
  candidate = applyTimeConstraints(candidate, input, reasons, messages);

  // Hybrid default for capable generalists without explicit goal
  if (
    !input.foundationBlueprintId &&
    athlete.goals.length === 0 &&
    athlete.trainingAge === "advanced" &&
    candidate === "strength"
  ) {
    pushReason(
      reasons,
      messages,
      "hybrid_default",
      "Capable generalist — Hybrid balances strength and work capacity."
    );
    candidate = "hybrid";
  }

  if (athlete.age >= 55 && candidate === "performance" && readinessStatus !== "green") {
    candidate = "longevity";
    pushReason(
      reasons,
      messages,
      "longevity_modifier",
      "Low readiness with performance ambition — Longevity strategy protects the long arc."
    );
  }

  return { candidate, reasons, messages, warnings };
}

function computeConfidence(
  assignment: BlueprintId,
  scores: BlueprintPriorityScores,
  triggers: BlueprintSwitchTrigger[]
): number {
  const top = scores[assignment] ?? 50;
  const values = Object.values(scores).filter((v): v is number => v !== undefined);
  const max = values.length ? Math.max(...values) : top;
  const gap = max > 0 ? (top - (values.sort((a, b) => b - a)[1] ?? 0)) / max : 0.5;

  let confidence = 0.55 + gap * 0.35;
  if (triggers.includes("pain_override")) confidence = 0.92;
  if (triggers.includes("movement_quality_fail")) confidence = 0.88;
  if (triggers.includes("experience_floor")) confidence = 0.85;
  return Math.min(0.98, Math.max(0.45, confidence));
}

export function getBlueprintPriorityScores(
  input: BlueprintDecisionInput
): BlueprintPriorityScores {
  const { athlete, state } = input;
  const readinessStatus = input.readinessStatus ?? calculateReadiness(state).status;
  const pain = maxPainSeverity(state);
  const sport = input.sport ?? "none";

  const scores: BlueprintPriorityScores = {};

  for (const id of ALL_BLUEPRINTS) {
    scores[id] = 10;
  }

  const primary = athlete.goals[0];
  if (primary && GOAL_TO_CANDIDATE[primary]) {
    scores[GOAL_TO_CANDIDATE[primary]!] = (scores[GOAL_TO_CANDIDATE[primary]!] ?? 0) + 40;
  }

  if (sport === "hyrox") scores.hyrox = (scores.hyrox ?? 0) + 50;
  if (sport === "running") scores.running = (scores.running ?? 0) + 50;

  if (athlete.trainingAge === "beginner") {
    scores["athletic-foundation"] = (scores["athletic-foundation"] ?? 0) + 60;
    scores.performance = (scores.performance ?? 0) - 40;
    scores.hyrox = (scores.hyrox ?? 0) - 40;
  }

  if (athlete.trainingAge === "advanced") {
    scores.hybrid = (scores.hybrid ?? 0) + 25;
    scores.performance = (scores.performance ?? 0) + 15;
  }

  if (pain >= 4) {
    scores["return-to-sport"] = (scores["return-to-sport"] ?? 0) + 80;
    for (const id of PERFORMANCE_TIER) {
      scores[id] = (scores[id] ?? 0) - 50;
    }
  }

  if (readinessStatus === "green") {
    scores.performance = (scores.performance ?? 0) + 20;
    scores.hybrid = (scores.hybrid ?? 0) + 10;
  } else if (readinessStatus === "red") {
    scores.longevity = (scores.longevity ?? 0) + 25;
    scores["athletic-foundation"] = (scores["athletic-foundation"] ?? 0) + 20;
    scores.performance = (scores.performance ?? 0) - 30;
  }

  if (athlete.goals.includes("lose_fat")) {
    scores["fat-loss"] = (scores["fat-loss"] ?? 0) + 45;
  }

  if (isRecoveryLimited(input)) {
    scores.longevity = (scores.longevity ?? 0) + 30;
  }

  if (input.movementQuality?.overallPass === false) {
    scores["athletic-foundation"] = (scores["athletic-foundation"] ?? 0) + 70;
  }

  if (input.movementQuality?.jointCapacityPass === false) {
    scores["athletic-foundation"] = (scores["athletic-foundation"] ?? 0) + 35;
    scores.strength = (scores.strength ?? 0) - 20;
  }

  if (state.availableMinutes < 45 || athlete.availableDays <= 3) {
    scores.longevity = (scores.longevity ?? 0) + 15;
    scores["athletic-foundation"] = (scores["athletic-foundation"] ?? 0) + 10;
    scores.hyrox = (scores.hyrox ?? 0) - 25;
  }

  return scores;
}

export function selectBlueprint(input: BlueprintDecisionInput): BlueprintAssignment {
  const readinessStatus = input.readinessStatus ?? calculateReadiness(input.state).status;
  const resolved = resolveCandidate(input);
  const candidateBeforeDowngrades = input.foundationBlueprintId ?? goalCandidate(
    input.athlete,
    input.sport ?? "none"
  );

  let downgradedFrom: BlueprintId | undefined;
  if (
    input.currentBlueprintId &&
    resolved.candidate !== input.currentBlueprintId &&
    resolved.reasons.some((r) =>
      ["readiness_downgrade", "fatigue_downgrade", "performance_guard", "joint_capacity_fail"].includes(
        r.trigger
      )
    )
  ) {
    downgradedFrom = input.currentBlueprintId;
  }

  const triggers = resolved.reasons.map((r) => r.trigger);
  const scores = getBlueprintPriorityScores(input);
  const confidence = computeConfidence(resolved.candidate, scores, triggers);

  const wasDowngraded =
    resolved.reasons.some((r) =>
      ["readiness_downgrade", "fatigue_downgrade", "performance_guard"].includes(r.trigger)
    ) && PERFORMANCE_TIER.includes(candidateBeforeDowngrades);

  if (wasDowngraded && !downgradedFrom) {
    downgradedFrom = candidateBeforeDowngrades;
  }

  return {
    blueprintId: resolved.candidate,
    confidence,
    reasons: resolved.messages,
    warnings: resolved.warnings,
    downgradedFrom,
    decisionReasons: resolved.reasons,
    candidateBlueprintId: candidateBeforeDowngrades,
    expressionLevel: expressionLevel(
      readinessStatus,
      Boolean(downgradedFrom || wasDowngraded)
    ),
  };
}

export function explainBlueprintSelection(
  input: BlueprintDecisionInput
): string[] {
  return selectBlueprint(input).reasons;
}

export function shouldSwitchBlueprint(
  input: BlueprintDecisionInput
): BlueprintSwitchRecommendation {
  const assignment = selectBlueprint(input);
  const current = input.currentBlueprintId;

  if (!current) {
    return {
      shouldSwitch: true,
      to: assignment.blueprintId,
      triggers: assignment.decisionReasons.map((r) => r.trigger),
      reasons: assignment.reasons,
    };
  }

  const shouldSwitch = current !== assignment.blueprintId;
  return {
    shouldSwitch,
    from: current,
    to: assignment.blueprintId,
    triggers: assignment.decisionReasons.map((r) => r.trigger),
    reasons: shouldSwitch
      ? [
          ...assignment.reasons,
          `Strategy change: ${current} → ${assignment.blueprintId}.`,
        ]
      : ["Current strategy remains appropriate for today's inputs."],
  };
}

export function buildBlueprintDecisionInput(
  athlete: Athlete,
  state: AthleteState,
  overrides?: Partial<Omit<BlueprintDecisionInput, "athlete" | "state">>
): BlueprintDecisionInput {
  return {
    athlete,
    state,
    sport: "none",
    ...overrides,
  };
}

export function selectTrainingBlueprint(
  athlete: Athlete,
  state: AthleteState,
  readinessStatus: BlueprintReadinessStatus,
  onboarding: AthleteOnboardingSnapshot | undefined,
  sessionsCompleted: number
): BlueprintAssignment {
  return selectBlueprint(buildBlueprintDecisionInput(athlete, state, {
    readinessStatus,
    foundationBlueprintId: shouldUseFoundationWeek(onboarding, sessionsCompleted)
      ? onboarding?.blueprintId
      : undefined,
  }));
}
