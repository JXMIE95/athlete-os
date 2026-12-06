import type { Athlete, Goal, TrainingAge } from "../types/athlete";
import type { Exercise, ExerciseCategory } from "../types/exercise";
import type {
  LoadStrategy,
  Prescription,
  PrescriptionDensity,
  PrescriptionDeterminants,
  PrescriptionExerciseInput,
  PrescriptionReadinessTier,
  PrescriptionSessionInput,
  PrescriptionSessionOutput,
} from "../types/prescription";
import type { CompetitionPhase } from "../types/competition";
import type { BlueprintId } from "../types/movement";
import type { TrainingIntent } from "../types/intent";
import type { SessionExercise } from "../types/sessionExercise";
import type { AthleteState } from "../types/state";
import { PRESCRIPTION_TEMPLATES } from "../data/prescriptionDefaults";
import { estimatePrescriptionMinutes } from "../lib/sessionSets";
import { prescribeWeight, workingWeightFromHistory } from "../lib/progression";
import { shouldReduceVolumeForPain } from "./painAdaptation";
import type { ReadinessReport } from "./readiness";
import { enrichSessionExercises } from "./sessionCoaching";
import { resolveExercise, getPrescriptionGraphProfile } from "./exerciseGraph";
import type { PrescriptionGraphProfile } from "../types/exerciseGraph";

type BlueprintRxProfile = {
  strengthReps: string;
  powerReps: string;
  accessoryReps: string;
  defaultReps: string;
  loadStrategy: LoadStrategy;
  coachingNote: string;
  progressionNote: string;
  regressionNote: string;
  setsOffset: number;
  rpeOffset: number;
};

const BLUEPRINT_PROFILES: Record<BlueprintId, BlueprintRxProfile> = {
  "athletic-foundation": {
    strengthReps: "6-8",
    powerReps: "3-4",
    accessoryReps: "8-10",
    defaultReps: "8",
    loadStrategy: "technique",
    coachingNote: "Submaximal loading — own positions before chasing load.",
    progressionNote: "Progress ROM and control before adding load.",
    regressionNote: "Reduce load or use regression variant — same movement lesson.",
    setsOffset: 0,
    rpeOffset: -1,
  },
  strength: {
    strengthReps: "4-6",
    powerReps: "2-4",
    accessoryReps: "6-10",
    defaultReps: "5",
    loadStrategy: "autoregulated",
    coachingNote: "Control the eccentric. Leave 1-2 reps in reserve.",
    progressionNote: "Add load when all sets match target RPE with identical reps.",
    regressionNote: "Drop load 5-10% — preserve sets and intent.",
    setsOffset: 0,
    rpeOffset: 0,
  },
  hypertrophy: {
    strengthReps: "6-8",
    powerReps: "3",
    accessoryReps: "10-12",
    defaultReps: "10",
    loadStrategy: "autoregulated",
    coachingNote: "Controlled tempo — every rep should look identical.",
    progressionNote: "Add reps in range before load increases.",
    regressionNote: "Reduce accessory sets first; keep primary movement quality.",
    setsOffset: 1,
    rpeOffset: 0.5,
  },
  hybrid: {
    strengthReps: "5-8",
    powerReps: "3",
    accessoryReps: "8-12",
    defaultReps: "8",
    loadStrategy: "autoregulated",
    coachingNote: "Sustainable session — quality survives the full blueprint.",
    progressionNote: "Progress density only when recovery stays green.",
    regressionNote: "Trim accessories before primary intent.",
    setsOffset: 0,
    rpeOffset: 0,
  },
  performance: {
    strengthReps: "3-5",
    powerReps: "2-3",
    accessoryReps: "6-8",
    defaultReps: "4",
    loadStrategy: "explosive",
    coachingNote: "Express intent while fresh — stop before output drops.",
    progressionNote: "Velocity and quality gate load — not ego.",
    regressionNote: "Submax intent; extend rest between efforts.",
    setsOffset: -1,
    rpeOffset: 0,
  },
  running: {
    strengthReps: "6-8",
    powerReps: "3",
    accessoryReps: "8-12",
    defaultReps: "8",
    loadStrategy: "submaximal",
    coachingNote: "Run-supporting strength — low soreness, no DOMS tomorrow.",
    progressionNote: "Maintain strength; running volume is primary stress.",
    regressionNote: "Reduce lower-body load if next run quality suffers.",
    setsOffset: -1,
    rpeOffset: -0.5,
  },
  hyrox: {
    strengthReps: "6-10",
    powerReps: "3",
    accessoryReps: "10-15",
    defaultReps: "10",
    loadStrategy: "submaximal",
    coachingNote: "Station-repeatable form — last rep matches first.",
    progressionNote: "Build station density gradually across weeks.",
    regressionNote: "Reduce rounds before sacrificing movement standard.",
    setsOffset: 0,
    rpeOffset: -0.5,
  },
  "fat-loss": {
    strengthReps: "6-8",
    powerReps: "3",
    accessoryReps: "10-12",
    defaultReps: "8",
    loadStrategy: "autoregulated",
    coachingNote: "Strength MEV maintained — muscle signalling during deficit.",
    progressionNote: "Hold load; progress conditioning duration before strength jumps.",
    regressionNote: "Cut conditioning volume before cutting strength sets.",
    setsOffset: -1,
    rpeOffset: -0.5,
  },
  longevity: {
    strengthReps: "8-10",
    powerReps: "3",
    accessoryReps: "10-12",
    defaultReps: "10",
    loadStrategy: "submaximal",
    coachingNote: "Decades, not weeks — submaximal, repeatable, enjoyable.",
    progressionNote: "Monthly load micro-progressions only when form is perfect.",
    regressionNote: "Always regress to technique emphasis — never grind.",
    setsOffset: -1,
    rpeOffset: -1,
  },
  "return-to-sport": {
    strengthReps: "6-10",
    powerReps: "3",
    accessoryReps: "10-12",
    defaultReps: "8",
    loadStrategy: "technique",
    coachingNote: "Pain-free ROM only — quality and blood flow, not fatigue.",
    progressionNote: "Earn next regression tier with 2 pain-free sessions.",
    regressionNote: "Step back one level immediately if pain increases.",
    setsOffset: -2,
    rpeOffset: -2,
  },
};

function maxPainSeverity(state: AthleteState): number {
  return Math.max(
    0,
    ...Object.values(state.pain).map((p) => (p.hasPain ? p.severity : 0))
  );
}

export function buildPrescriptionDeterminants(
  input: PrescriptionExerciseInput
): PrescriptionDeterminants {
  return {
    blueprintId: input.blueprintId,
    movementIntent: input.requirement.intent,
    readinessTier: input.readiness.status,
    readinessScore: input.readiness.score,
    deloadRequired: input.readiness.deloadRequired || input.state.deloadRequested,
    trainingAge: input.athlete.trainingAge,
    painSeverity: maxPainSeverity(input.state),
    soreness: input.state.soreness,
    energy: input.state.energy,
    stress: input.state.stress,
    availableMinutes: input.state.availableMinutes,
    previousSessionCount: input.performance?.sessionCount ?? 0,
    lastRPE: input.performance?.lastRPE,
    lastTargetRPE: input.performance?.lastTargetRPE,
    primaryGoal: input.athlete.goals[0],
    competitionPhase: input.competitionPhase,
    componentKind: input.requirement.componentKind,
    backToBackVolumeTrim: input.backToBackVolumeTrim,
  };
}

function profileFor(blueprintId: BlueprintId): BlueprintRxProfile {
  return BLUEPRINT_PROFILES[blueprintId];
}

function rxGraph(exercise: Exercise): PrescriptionGraphProfile {
  return getPrescriptionGraphProfile(resolveExercise(exercise).graph);
}

const FLOW_PREP_IDS = new Set([
  "movement-prep",
  "box-breathing-recovery",
  "recovery-walk",
]);

function baseSets(category: ExerciseCategory): number {
  return PRESCRIPTION_TEMPLATES[category].sets ?? 2;
}

export function determineSets(
  exercise: Exercise,
  d: PrescriptionDeterminants
): number {
  const profile = profileFor(d.blueprintId);
  const graph = rxGraph(exercise);
  let sets = baseSets(graph.category) + profile.setsOffset;

  if (d.availableMinutes < 45 && sets > 2) {
    sets = Math.max(2, sets - 1);
  }

  if (d.readinessTier === "red") {
    sets = Math.max(2, sets - 1);
    if (graph.isPowerSlot || graph.isConditioningSlot) {
      sets = Math.max(2, sets - 1);
    }
  }

  if (d.readinessTier === "amber") {
    if (graph.category === "accessory" || graph.isConditioningSlot) {
      sets = Math.max(2, sets - 1);
    }
    if (graph.isPowerSlot && sets > 3) {
      sets = 3;
    }
  }

  if (d.painSeverity >= 4 && sets > 2) {
    sets = Math.max(2, sets - 1);
  }

  if (d.soreness > 7 && !graph.isMobilitySlot && sets > 2) {
    sets = Math.max(2, sets - 1);
  }

  if (graph.fatigueCost > 75 && d.readinessTier !== "green" && sets > 2) {
    sets = Math.max(2, sets - 1);
  }

  if (d.backToBackVolumeTrim && !graph.isMobilitySlot && sets > 2) {
    sets = Math.max(2, sets - 1);
  }

  return Math.max(1, sets);
}

export function determineReps(
  exercise: Exercise,
  d: PrescriptionDeterminants
): string {
  const profile = profileFor(d.blueprintId);
  const graph = rxGraph(exercise);
  const template = PRESCRIPTION_TEMPLATES[graph.category];

  if (FLOW_PREP_IDS.has(exercise.id)) {
    return template.reps ?? "";
  }

  if (template.duration && !template.sets) {
    return template.reps ?? "";
  }

  if (graph.isPowerSlot) return profile.powerReps;
  if (graph.category === "strength") return profile.strengthReps;
  if (graph.category === "accessory") return profile.accessoryReps;

  if (d.movementIntent === "build_muscle") return profile.accessoryReps;
  if (d.movementIntent === "develop_power") return profile.powerReps;
  if (
    d.movementIntent === "develop_lower_force" ||
    d.movementIntent === "develop_upper_force"
  ) {
    return profile.strengthReps;
  }

  return template.reps ?? profile.defaultReps;
}

export function determineTempo(
  exercise: Exercise,
  d: PrescriptionDeterminants
): string | undefined {
  const graph = rxGraph(exercise);
  const template = PRESCRIPTION_TEMPLATES[graph.category];
  if (
    !template.tempo &&
    graph.category !== "strength" &&
    graph.category !== "accessory"
  ) {
    return undefined;
  }

  if (graph.isPowerSlot) return "X";

  if (d.blueprintId === "return-to-sport" || d.blueprintId === "athletic-foundation") {
    return "41X1";
  }

  if (d.readinessTier === "red" && graph.category === "strength") {
    return "41X1";
  }

  if (d.blueprintId === "hypertrophy" && graph.category === "accessory") {
    return "31X1";
  }

  return template.tempo ?? "31X1";
}

export function determineRest(
  exercise: Exercise,
  d: PrescriptionDeterminants
): string | undefined {
  const graph = rxGraph(exercise);
  const template = PRESCRIPTION_TEMPLATES[graph.category];
  if (!template.rest) return undefined;

  if (graph.isPowerSlot) {
    if (d.readinessTier === "red") return "2 min";
    return d.blueprintId === "performance" ? "2-3 min" : template.rest;
  }

  if (graph.category === "strength") {
    if (d.blueprintId === "strength" || d.blueprintId === "performance") {
      return "2-3 min";
    }
    if (d.readinessTier === "red") return "90 sec";
    return template.rest;
  }

  if (d.readinessTier === "red") return "60 sec";

  return template.rest;
}

export function determineRPE(
  exercise: Exercise,
  d: PrescriptionDeterminants
): number | undefined {
  const graph = rxGraph(exercise);
  if (graph.isMobilitySlot) {
    return undefined;
  }

  const profile = profileFor(d.blueprintId);
  let rpe: number;

  if (graph.primaryQuality === "power") {
    rpe = d.readinessTier === "red" ? 5 : 6;
  } else if (graph.primaryQuality === "strength") {
    rpe = d.trainingAge === "beginner" ? 6 : 7;
    if (d.blueprintId === "hypertrophy" && graph.category === "accessory") {
      rpe = 8;
    }
  } else if (graph.primaryQuality === "endurance") {
    rpe = 6;
  } else if (graph.primaryQuality === "mobility" || graph.primaryQuality === "skill") {
    rpe = 5;
  } else {
    rpe = 7;
  }

  rpe += profile.rpeOffset;

  if (d.readinessTier === "amber") rpe -= 0.5;
  if (d.readinessTier === "red") rpe -= 1;

  if (d.trainingAge === "beginner") rpe = Math.min(rpe, 6.5);
  if (d.painSeverity >= 4) rpe = Math.min(rpe, 6);
  if (d.blueprintId === "return-to-sport") rpe = Math.min(rpe, 6);

  if (
    d.lastRPE !== undefined &&
    d.lastTargetRPE !== undefined &&
    d.lastRPE < d.lastTargetRPE - 1 &&
    d.readinessTier === "green" && !d.deloadRequired && d.competitionPhase !== "taper" && d.painSeverity < 4
  ) {
    rpe += 0.5;
  }

  return Math.round(rpe * 2) / 2;
}

export function determineLoadStrategy(
  exercise: Exercise,
  d: PrescriptionDeterminants
): LoadStrategy {
  const profile = profileFor(d.blueprintId);
  const graph = rxGraph(exercise);

  if (graph.isMobilitySlot) {
    return "technique";
  }

  if (graph.isPowerSlot) return "explosive";

  if (graph.isBodyweight) {
    return "bodyweight";
  }

  if (d.readinessTier === "red") return "recovery";

  if (graph.primaryQuality === "strength" || graph.loadBearing) {
    if (d.blueprintId === "athletic-foundation" || d.blueprintId === "return-to-sport") {
      return "technique";
    }
    return profile.loadStrategy === "explosive" ? "autoregulated" : profile.loadStrategy;
  }

  return profile.loadStrategy;
}

export function determineDensity(
  exercise: Exercise,
  d: PrescriptionDeterminants
): PrescriptionDensity {
  const graph = rxGraph(exercise);
  if (d.readinessTier === "red") return "low";
  if (d.availableMinutes < 45) return "low";
  if (d.readinessTier === "amber") return "moderate";
  if (graph.isConditioningSlot && d.blueprintId === "fat-loss") {
    return "moderate";
  }
  if (d.blueprintId === "hypertrophy" && graph.category === "accessory") {
    return "high";
  }
  return "moderate";
}

const GOAL_PROFILE_DELTAS: Partial<
  Record<Goal, { setsOffset?: number; rpeOffset?: number }>
> = {
  build_muscle: { setsOffset: 1, rpeOffset: 0.5 },
  lose_fat: { setsOffset: -1, rpeOffset: -0.5 },
  athletic_performance: { setsOffset: 0, rpeOffset: 0 },
  mobility: { setsOffset: -1, rpeOffset: -1 },
  conditioning: { setsOffset: 0, rpeOffset: -0.5 },
};

function applyGoalPrescriptionOverrides(
  exercise: Exercise,
  prescription: Prescription,
  d: PrescriptionDeterminants
): Prescription {
  const graph = rxGraph(exercise);
  const next = { ...prescription };

  if (exercise.movementPattern === "sprint" || d.componentKind === "sprint") {
    if (d.primaryGoal === "athletic_performance") {
      next.sets = d.readinessTier === "red" ? 3 : 4;
      next.reps = d.competitionPhase === "peak" ? "30m" : "20m";
      next.rest = "2-3 min";
      next.loadStrategy = "explosive";
      next.coachingNotes =
        "Full recovery between reps — quality of acceleration matters more than volume.";
    } else if (d.primaryGoal === "lose_fat" || d.primaryGoal === "conditioning") {
      next.sets = 6;
      next.reps = "20s";
      next.rest = "40s";
      next.duration = undefined;
      next.coachingNotes = "Interval sprint — stay tall and relaxed at speed.";
    }
    next.estimatedMinutes = (next.sets ?? 4) * 2;
    return next;
  }

  if (
    d.componentKind === "agility" ||
    exercise.movementPattern === "change_direction"
  ) {
    if (d.primaryGoal === "athletic_performance") {
      next.sets = 4;
      next.reps = "3-4 cuts";
      next.rest = "90 sec";
      next.coachingNotes = "Sharp decel and re-accel — hips low, eyes up.";
    }
    return next;
  }

  if (graph.isConditioningSlot) {
    if (d.primaryGoal === "lose_fat") {
      next.duration = d.readinessTier === "red" ? "15 min steady" : "8 × 1 min on / 1 min off";
      next.sets = undefined;
      next.reps = undefined;
      next.density = "high";
      next.coachingNotes = "Sustainable pace — finish feeling worked, not wrecked.";
    } else if (d.primaryGoal === "conditioning") {
      next.duration = "20-30 min zone 2";
      next.coachingNotes = "Nasal breathing where possible — build aerobic base.";
    } else if (d.competitionPhase === "peak") {
      next.duration = "Race-pace intervals — 4 × 3 min @ target effort";
      next.coachingNotes = "Rehearse race rhythm and pacing discipline.";
    }
    return next;
  }

  if (
    d.primaryGoal === "build_muscle" &&
    (graph.category === "accessory" || graph.category === "strength")
  ) {
    next.tempo = next.tempo ?? "31X1";
    next.targetRPE = Math.min(9, (next.targetRPE ?? 7.5) + 0.5);
    next.coachingNotes = `${next.coachingNotes ?? ""} Leave 1-2 reps in reserve on accessories.`.trim();
    if (graph.category === "accessory") {
      next.reps = "10-12";
    }
    return next;
  }

  if (d.primaryGoal === "mobility" && graph.isMobilitySlot) {
    next.duration = next.duration ?? "2 min per side";
    next.rest = "20 sec";
    next.targetRPE = 3;
    return next;
  }

  if (d.primaryGoal === "athletic_performance" && graph.isPowerSlot) {
    next.rest = "2-3 min";
    next.reps = next.reps ?? "2-3";
    next.coachingNotes =
      "Max intent each rep — stop the set when bar speed or jump height drops.";
    return next;
  }

  return next;
}

function loadPercentFor(
  exercise: Exercise,
  d: PrescriptionDeterminants
): number | undefined {
  const graph = rxGraph(exercise);
  if (graph.primaryQuality !== "strength" && !graph.loadBearing) return undefined;
  if (determineLoadStrategy(exercise, d) === "technique") {
    return d.trainingAge === "beginner" ? 0.5 : 0.55;
  }
  if (determineLoadStrategy(exercise, d) === "recovery") {
    return 0.45;
  }

  const base: Record<TrainingAge, number> = {
    beginner: 0.55,
    intermediate: 0.6,
    advanced: 0.65,
  };

  let pct = base[d.trainingAge];
  if (d.readinessTier === "amber") pct -= 0.05;
  if (d.readinessTier === "red") pct -= 0.15;
  if (d.painSeverity >= 4) pct -= 0.1;
  if (d.blueprintId === "athletic-foundation" || d.blueprintId === "longevity") {
    pct -= 0.05;
  }

  return Math.max(0.4, pct);
}

const estimateMinutes = estimatePrescriptionMinutes;

function baselineForExercise(
  athlete: Athlete,
  exerciseId: string
): number | undefined {
  return athlete.baselineLifts.find((lift) => lift.exerciseId === exerciseId)?.value;
}

function buildCoachingNotes(
  exercise: Exercise,
  d: PrescriptionDeterminants,
  profile: BlueprintRxProfile
): string {
  const parts: string[] = [];
  const graph = rxGraph(exercise);
  const template = PRESCRIPTION_TEMPLATES[graph.category];
  const node = resolveExercise(exercise).graph;

  if (profile.coachingNote) parts.push(profile.coachingNote);
  if (template.notes) parts.push(template.notes);
  if (node.coachingCues[0]) parts.push(node.coachingCues[0]);

  if (d.readinessTier === "red") {
    parts.push("Recovery priority — movement quality over load today.");
  } else if (d.readinessTier === "amber") {
    parts.push("Volume trimmed — same intent, sustainable pace.");
  }

  if (d.painSeverity >= 4) {
    parts.push("Pain reported — stay pain-free; regress if needed.");
  }

  return parts.join(" ");
}

export function prescribeExercise(input: PrescriptionExerciseInput): SessionExercise {
  const d = buildPrescriptionDeterminants(input);
  const profile = profileFor(d.blueprintId);
  const goalDelta = d.primaryGoal ? GOAL_PROFILE_DELTAS[d.primaryGoal] : undefined;
  const graphMeta = rxGraph(input.exercise);
  const template = PRESCRIPTION_TEMPLATES[graphMeta.category];
  const graphNode = resolveExercise(input.exercise).graph;

  let sets = determineSets(input.exercise, d);
  if (goalDelta?.setsOffset) {
    sets = Math.max(1, sets + goalDelta.setsOffset);
  }
  const loadStrategy = determineLoadStrategy(input.exercise, d);
  const loadPercent = loadPercentFor(input.exercise, d);
  const baseline = baselineForExercise(input.athlete, input.exercise.id);

  const coachingNotes = buildCoachingNotes(input.exercise, d, profile);
  const progressionNotes = profile.progressionNote;
  let regressionNotes = profile.regressionNote;

  if (d.painSeverity >= 4) {
    const regression = graphNode.regressionOptions[0];
    regressionNotes = regression
      ? `${regressionNotes} Consider regression: ${regression}.`
      : `${regressionNotes} Swap to regression option if pain exceeds 3/10.`;
  }

  let prescription: Prescription = {
    sets,
    reps: determineReps(input.exercise, d) || template.reps,
    duration: template.duration,
    tempo: determineTempo(input.exercise, d),
    rest: determineRest(input.exercise, d),
    targetRPE: determineRPE(input.exercise, d),
    loadStrategy,
    density: determineDensity(input.exercise, d),
    coachingNotes,
    progressionNotes,
    regressionNotes,
    notes: coachingNotes,
  };

  if (goalDelta?.rpeOffset && prescription.targetRPE !== undefined) {
    prescription.targetRPE = Math.round((prescription.targetRPE + goalDelta.rpeOffset) * 2) / 2;
  }

  prescription = applyGoalPrescriptionOverrides(input.exercise, prescription, d);

  if (FLOW_PREP_IDS.has(input.exercise.id)) {
    prescription.duration =
      input.exercise.id === "movement-prep" ? "5 min" : "3 min";
    prescription.sets = undefined;
    prescription.reps = undefined;
    prescription.targetRPE = 3;
    prescription.estimatedMinutes =
      input.exercise.id === "movement-prep" ? 5 : 3;
  } else if (graphMeta.category === "warmup" || graphMeta.isMobilitySlot) {
    prescription.duration = undefined;
    prescription.rest = prescription.rest ?? "30 sec";
    prescription.targetRPE = prescription.targetRPE ?? 3;
    prescription.estimatedMinutes = estimateMinutes(prescription);
  }

  const fallbackWeight =
    baseline && loadPercent ? prescribeWeight(baseline, loadPercent) : undefined;

  let weightDecision = workingWeightFromHistory({
    lastWeight: input.performance?.lastWeight,
    lastTargetRPE: input.performance?.lastTargetRPE,
    lastRPE: input.performance?.lastRPE,
    fallbackWeight,
  });

  // RULE: PR-001, PR-006, PR-008 — readiness and pain override load progression.
  const rawPreviousWeight = input.performance?.lastWeight;
  const previousWeight = rawPreviousWeight !== undefined && Number.isFinite(rawPreviousWeight) && rawPreviousWeight >= 0 ? rawPreviousWeight : undefined;
  if (previousWeight !== undefined && weightDecision.weight !== undefined &&
      weightDecision.weight > previousWeight &&
      (d.readinessTier !== "green" || d.painSeverity >= 4)) {
    weightDecision = { ...weightDecision, weight: previousWeight, reason: "Load held — recovery or pain takes priority over progression." };
  }

  if (input.performance?.lastWorkIncomplete && previousWeight !== undefined &&
      weightDecision.weight !== undefined && weightDecision.weight >= previousWeight) {
    weightDecision = { weight: previousWeight, reason: "Load held because some working sets were missed or unlogged last time." };
  }
  if (input.performance?.lastFormBreakdown && previousWeight !== undefined &&
      weightDecision.weight !== undefined && weightDecision.weight >= previousWeight) {
    weightDecision = { weight: previousWeight, reason: "Load held because form broke down last time. Repeat with control before increasing weight." };
  }

  // RULE: PR-028 — maintain safe working load during a deload, never progress.
  if ((input.readiness.deloadRequired || input.state.deloadRequested || input.competitionPhase === "taper") &&
      previousWeight !== undefined && Number.isFinite(previousWeight) && previousWeight >= 0 &&
      weightDecision.weight !== undefined && weightDecision.weight > previousWeight) {
    weightDecision = { weight: previousWeight, reason: input.competitionPhase === "taper" ? "Taper — working load held; no progression." : "Deload — working load held; no progression." };
  }

  // RULE: PR-021 — power advances through velocity/complexity, not RPE load chasing.
  if (graphMeta.isPowerSlot && previousWeight !== undefined && weightDecision.weight !== undefined && weightDecision.weight > previousWeight) {
    weightDecision = { weight: previousWeight, reason: "Power load held — preserve explosive output rather than adding load from RPE undershoot." };
  }
  if (graphMeta.isPowerSlot && previousWeight !== undefined && (input.performance?.lastRPE ?? 0) > 6) {
    const reduced = Math.max(0, previousWeight - 2.5);
    weightDecision = { weight: Math.min(weightDecision.weight ?? reduced, reduced), reason: "Power effort exceeded RPE 6 — reduce load and preserve speed." };
  }

  // RULE: RG-014 — amber strength work uses controlled tempo and reduced load.
  if (graphMeta.category === "strength" && d.readinessTier === "amber") {
    prescription.tempo = "41X1";
    if (previousWeight !== undefined && weightDecision.weight !== undefined) {
      const cap = Math.floor(previousWeight * 0.95 / 2.5) * 2.5;
      if (weightDecision.weight > cap) {
        weightDecision = { weight: cap, reason: "Load reduced for amber readiness — controlled tempo and movement quality." };
      }
    }
  }
  // RULE: PR-003 — final cap after goal and history modifiers.
  if ((d.trainingAge === "beginner" || d.readinessTier === "amber") && graphMeta.category === "strength") {
    prescription.targetRPE = Math.min(prescription.targetRPE ?? 7, 7);
  }
  if (d.painSeverity >= 4 && (graphMeta.category === "strength" || graphMeta.category === "accessory")) {
    prescription.targetRPE = Math.min(prescription.targetRPE ?? 6, 6);
  }
  // RULE: RG-015 — final intensity cap after goal-specific adjustments.
  if (d.readinessTier === "red" && (graphMeta.category === "strength" || graphMeta.category === "accessory")) {
    prescription.targetRPE = Math.min(prescription.targetRPE ?? 6, 6);
  }

  if (weightDecision.weight !== undefined) {
    prescription.targetWeight = weightDecision.weight;
  } else if (graphMeta.category === "strength" || graphMeta.category === "accessory") {
    prescription.notes = `${prescription.notes ?? ""} Establish working weight from RPE if external load is required.`.trim();
  }

  if (weightDecision.reason) {
    prescription.loadReason = weightDecision.reason;
    prescription.progressionNotes = `${prescription.progressionNotes ?? ""} ${weightDecision.reason}`.trim();
    prescription.notes = `${prescription.notes ?? ""} ${weightDecision.reason}`.trim();
  }

  if (d.availableMinutes < 45 && sets <= 2) {
    prescription.notes = `${prescription.notes ?? ""} Volume reduced because time is limited.`.trim();
  }

  if (d.readinessTier === "red" && sets <= 2) {
    prescription.notes = `${prescription.notes ?? ""} Volume reduced because recovery is limited.`.trim();
  }

  if (
    shouldReduceVolumeForPain(input.exercise, input.state) &&
    prescription.sets &&
    prescription.sets > 2
  ) {
    prescription.sets = Math.max(2, prescription.sets - 1);
    prescription.notes = `${prescription.notes ?? ""} Volume reduced around reported pain — quality over quantity.`.trim();
  }

  // M048–M050: specific observed quality issues require a prescription response.
  const issues = input.performance?.lastMovementIssues ?? [];
  if (issues.length > 0) {
    if (graphMeta.category === "strength" || graphMeta.category === "accessory") {
      prescription.targetRPE = Math.min(prescription.targetRPE ?? 6, 6);
      if (issues.includes("control") || issues.includes("position") || issues.includes("stability")) {
        prescription.tempo = "3111";
      }
    }
    if (issues.includes("repeatability") && prescription.sets !== undefined && prescription.sets > 1) {
      prescription.sets = Math.max(1, prescription.sets - 1);
    }
    if (issues.includes("range_of_motion")) {
      prescription.notes = `${prescription.notes ?? ""} Use only controlled, comfortable range; do not force depth.`.trim();
    }
    if (issues.includes("pain_free")) {
      prescription.notes = `${prescription.notes ?? ""} Pain was reported last time; stop if pain returns or increases, and choose a comfortable regression.`.trim();
    }
    prescription.notes = `${prescription.notes ?? ""} Prior movement-quality issue — restore control before progressing.`.trim();
  }

  // RULE: MB-016 — mobility is controlled, never explosive.
  if (graphMeta.category === "mobility") {
    if (prescription.tempo?.includes("X")) prescription.tempo = "3111";
    prescription.notes = `${prescription.notes ?? ""} Move slowly through comfortable, controlled range.`.trim();
  }

  // RULE: CD-001, CD-004, CD-006, CD-007, CD-015 — steady aerobic work is
  // one timed block, not several repetitions of the entire duration.
  if (graphMeta.isConditioningSlot && !graphMeta.isPowerSlot) {
    const capacityMission = input.mission?.intent === "develop_capacity" ||
      input.requirement.intent === "develop_capacity";
    if (capacityMission || d.readinessTier !== "green" || input.readiness.deloadRequired || input.state.deloadRequested) {
      const normalMinutes = Number(template.duration?.match(/^(\d+)\s*min$/i)?.[1] ?? 20);
      const readinessMultiplier = d.readinessTier === "red" ? 0.7 : d.readinessTier === "amber" ? 0.75 : 1;
      let minutes = Math.max(1, Math.round(normalMinutes * readinessMultiplier));
      if (d.availableMinutes < 60) minutes = Math.min(minutes, Math.max(1, Math.floor(d.availableMinutes * 0.35)));
      prescription.duration = `${minutes} min`;
      const recoveryCap = d.readinessTier === "red" || d.deloadRequired ? 4 : 6;
      prescription.targetRPE = Math.min(prescription.targetRPE ?? 5, recoveryCap);
      prescription.density = "low";
      prescription.coachingNotes = "Steady aerobic pace. Stay in zone 2; reduce effort if breathing becomes strained.";
      prescription.notes = `${prescription.notes ?? ""} ${prescription.coachingNotes}`.trim();
    }
    if (prescription.duration) {
      prescription.sets = undefined;
      prescription.reps = undefined;
      prescription.estimatedMinutes = estimateMinutes(prescription);
    }
  }

  // RULE: PW-006, PW-007, PW-020 — enforce after all goal overrides.
  if (d.soreness > 7 && /^[4-9]/.test(prescription.tempo ?? "")) {
    prescription.tempo = "3" + prescription.tempo!.slice(1);
    prescription.notes = `${prescription.notes ?? ""} Eccentric duration limited due to high soreness.`.trim();
  }
  if (graphMeta.isPowerSlot) {
    prescription.targetRPE = Math.min(prescription.targetRPE ?? 5, d.readinessTier === "green" ? 6 : 5);
    // Preserve longer recovery already prescribed for performance work.
    const rest = prescription.rest ?? "";
    const minimumSeconds = d.readinessTier === "green" ? 90 : 120;
    const firstNumber = Number(rest.match(/\d+/)?.[0] ?? 0);
    const seconds = rest.includes("min") ? firstNumber * 60 : firstNumber;
    if (seconds < minimumSeconds) prescription.rest = d.readinessTier === "green" ? "90 sec" : "2 min";
    if (d.readinessTier === "amber" && prescription.sets !== undefined) prescription.sets = Math.min(3, prescription.sets);
    prescription.estimatedMinutes = estimateMinutes(prescription);
  }

  // RULE: PR-028. Reduce working sets after goal-specific overrides, without
  // undoing stronger pain or recovery limits. Preparation remains intact.
  if ((input.readiness.deloadRequired || input.state.deloadRequested || input.competitionPhase === "taper") &&
      graphMeta.category !== "warmup" && input.requirement.componentKind !== "warmup" &&
      !FLOW_PREP_IDS.has(input.exercise.id)) {
    if (prescription.sets !== undefined) {
      prescription.sets = Math.max(1, Math.round(prescription.sets * 0.7));
    } else {
      const minutes = prescription.duration?.match(/^(\d+)\s*min$/i);
      if (minutes) prescription.duration = `${Math.max(1, Math.round(Number(minutes[1]) * 0.7))} min`;
    }
    const reducedPhase = input.competitionPhase === "taper" ? "Competition taper" : "Deload";
    prescription.progressionNotes = `${reducedPhase} — no progression today. Pain and excessive effort may require further regression.`;
    prescription.notes = `${prescription.notes ?? ""} ${reducedPhase}: working volume reduced by approximately 30% (whole sets); safety limits take priority.`.trim();
    prescription.estimatedMinutes = estimateMinutes(prescription);
  }

  if (input.competitionPhase === "taper" && ["strength", "accessory", "skill"].includes(graphMeta.category)) {
    prescription.targetRPE = Math.min(prescription.targetRPE ?? 6, 7);
  }

  // RULE: PR-007 — when another prescription variable changes, hold load.
  // A safer prescription can change multiple variables; never restore an old
  // unsafe volume or rest interval just to enable a weight increase.
  const previousPrescription = input.performance?.lastPrescription;
  if (previousWeight !== undefined && prescription.targetWeight !== undefined &&
      prescription.targetWeight > previousWeight) {
    const changedVariable = previousPrescription && (["sets", "reps", "tempo", "duration", "rest"] as const)
      .find(key => previousPrescription[key] !== prescription[key]);
    if (changedVariable) {
      prescription.targetWeight = previousWeight;
      const priorReason = prescription.loadReason;
      prescription.loadReason = `Load held — ${changedVariable} changed; progress one variable at a time.`;
      prescription.progressionNotes = `${profile.progressionNote} ${prescription.loadReason}`;
      prescription.notes = `${priorReason ? (prescription.notes ?? "").replace(priorReason, "").trim() : prescription.notes ?? ""} ${prescription.loadReason}`.trim();
    } else if (previousPrescription?.targetRPE !== undefined && prescription.targetRPE !== undefined) {
      // Do not increase both the load and the intended effort target.
      prescription.targetRPE = Math.min(prescription.targetRPE, previousPrescription.targetRPE);
    }
  }

  // Recalculate after final volume, duration and rest mutations.
  prescription.estimatedMinutes = estimateMinutes(prescription);

  const missionLabel = input.mission?.name ?? input.requirement.intent;
  const selectionReason =
    input.selectionReason ??
    `Prescribed for ${missionLabel} — ${graphNode.movementPattern} (${d.blueprintId} strategy).`;

  return {
    id: `${input.exercise.id}-prescription`,
    exercise: input.exercise,
    prescription,
    selectionReason,
    preparation: input.requirement.componentKind === "warmup" || input.requirement.componentKind === "prep",
    slotPriority: input.requirement.priority === "optional" ? "optional" :
      ["strength", "upper_push", "upper_pull", "power", "sprint", "conditioning"].includes(input.requirement.componentKind ?? "") ? "primary" :
      ["accessory", "core", "carry", "single_leg"].includes(input.requirement.componentKind ?? "") ? "accessory" : "secondary",
  };
}

export function prescribeSession(
  input: PrescriptionSessionInput
): PrescriptionSessionOutput {
  const exercises: SessionExercise[] = [];
  const prescriptionReasons: string[] = [
    `Prescription engine: ${input.blueprintId} strategy, readiness ${input.readiness.status}.`,
  ];

  for (const slot of input.slots) {
    const entry = prescribeExercise({
      blueprintId: input.blueprintId,
      requirement: slot.requirement,
      exercise: slot.exercise,
      athlete: input.athlete,
      state: input.state,
      readiness: input.readiness,
      mission: input.mission,
      performance: input.exercisePerformance?.[slot.exercise.id],
      selectionReason: slot.selectionReason,
      competitionPhase: input.competitionPhase,
      backToBackVolumeTrim: input.backToBackVolumeTrim,
    });

    exercises.push(entry);
    prescriptionReasons.push(
      `${slot.exercise.name}: ${entry.prescription.sets ?? "—"} sets, RPE ${entry.prescription.targetRPE ?? "—"}, ${entry.prescription.loadStrategy ?? "—"} load.`
    );
  }

  return { exercises: enrichSessionExercises(exercises), prescriptionReasons };
}

/** Legacy adapter when blueprint/requirement context is unavailable */
export function prescribeExerciseLegacy({
  exercise,
  athlete,
  state,
  readiness,
  mission,
  performance,
  blueprintId = "strength",
  competitionPhase,
}: {
  exercise: Exercise;
  athlete: Athlete;
  state: AthleteState;
  readiness: ReadinessReport;
  mission?: PrescriptionExerciseInput["mission"];
  performance?: PrescriptionExerciseInput["performance"];
  blueprintId?: BlueprintId;
  competitionPhase?: PrescriptionExerciseInput["competitionPhase"];
}): SessionExercise {
  return prescribeExercise({
    blueprintId,
    requirement: {
      id: `legacy-${exercise.id}`,
      pattern: exercise.movementPattern,
      qualities: ["strength"],
      intent: (mission?.id as TrainingIntent) ?? exercise.intents[0] ?? "develop_lower_force",
      priority: "required",
      rationale: "Legacy prescription path",
    },
    exercise,
    athlete,
    state,
    readiness,
    mission,
    performance,
    competitionPhase,
  });
}
