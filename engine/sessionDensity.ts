import type { Athlete } from "../types/athlete";
import type { TrainingIntent } from "../types/intent";
import { isPreparationExercise, prescribedRestMinutes, estimatePrescriptionMinutes } from "../lib/sessionSets";
import type { SessionExercise } from "../types/sessionExercise";
import type { AthleteState } from "../types/state";
import type { SessionComponent } from "../types/sessionBlueprint";
import type { ExercisePerformanceRecord } from "../types/sessionResult";
import { findExercises, type ExerciseSearchCriteria } from "./exerciseSearch";
import { prescribeExercise } from "./prescription";
import type { ReadinessReport } from "./readiness";
import { painContraindications } from "./painAdaptation";
import { listedExerciseLookup } from "./exerciseLimits";
import { graphJointStressOk, graphHasContraindication, resolveExercise } from "./exerciseGraph";
import type { Contraindication } from "../types/exercise";

export function estimateSessionMinutes(exercises: SessionExercise[]): number {
  return exercises.reduce(
    (sum, entry) => sum + (entry.prescription.estimatedMinutes ?? estimatePrescriptionMinutes(entry.prescription)),
    0
  );
}

const FILLER_POOL: Record<TrainingIntent, SessionComponent[]> = {
  develop_lower_force: [
    { kind: "accessory", movementPattern: "mobility", category: "accessory", filler: true },
    { kind: "core", movementPattern: "core", category: "accessory", filler: true },
    { kind: "accessory", movementPattern: "pull", category: "accessory", filler: true },
  ],
  develop_upper_force: [
    { kind: "accessory", movementPattern: "rotate", category: "accessory", filler: true },
    { kind: "accessory", movementPattern: "pull", category: "accessory", filler: true },
    { kind: "core", movementPattern: "core", category: "accessory", filler: true },
  ],
  develop_power: [
    { kind: "accessory", movementPattern: "mobility", category: "accessory", filler: true },
    { kind: "core", movementPattern: "core", category: "accessory", filler: true },
    { kind: "accessory", movementPattern: "carry", category: "accessory", filler: true },
  ],
  develop_capacity: [
    { kind: "accessory", movementPattern: "carry", category: "accessory", filler: true },
    { kind: "accessory", movementPattern: "mobility", category: "accessory", filler: true },
    { kind: "core", movementPattern: "core", category: "accessory", filler: true },
  ],
  improve_mobility: [
    { kind: "mobility", movementPattern: "mobility", category: "mobility", filler: true },
    { kind: "accessory", movementPattern: "mobility", category: "accessory", filler: true },
    { kind: "core", movementPattern: "core", category: "accessory", filler: true },
  ],
  improve_skill: [
    { kind: "accessory", movementPattern: "mobility", category: "accessory", filler: true },
    { kind: "core", movementPattern: "core", category: "accessory", filler: true },
  ],
  build_muscle: [
    { kind: "accessory", movementPattern: "pull", category: "accessory", filler: true },
    { kind: "accessory", movementPattern: "push", category: "accessory", filler: true },
  ],
  restore_recovery: [
    { kind: "mobility", movementPattern: "mobility", category: "mobility", filler: true },
    { kind: "accessory", movementPattern: "mobility", category: "accessory", filler: true },
  ],
};

function buildBaseCriteria(
  state: AthleteState,
  athlete: Athlete,
  maxJointStress: ExerciseSearchCriteria["maxJointStress"],
  maxDifficulty: number | undefined
): Omit<ExerciseSearchCriteria, "intent" | "movementPattern" | "category"> {
  const injuryContraindications = athlete.injuries
    .filter((injury) => injury.severity >= 6)
    .map((injury) => injury.area as Contraindication);

  return {
    availableEquipment: athlete.equipmentAccess,
    maxJointStress,
    maxDifficulty,
    excludeContraindications: [
      ...painContraindications(state),
      ...injuryContraindications,
    ],
  };
}

type FillSessionInput = {
  exercises: SessionExercise[];
  state: AthleteState;
  athlete: Athlete;
  missionIntent: TrainingIntent;
  readiness: ReadinessReport;
  exercisePerformance: Record<string, ExercisePerformanceRecord>;
  maxJointStress: ExerciseSearchCriteria["maxJointStress"];
  maxDifficulty: number | undefined;
};

export function fillSessionToTimeBudget({
  exercises,
  state,
  athlete,
  missionIntent,
  readiness,
  exercisePerformance,
  maxJointStress,
  maxDifficulty,
}: FillSessionInput): { exercises: SessionExercise[]; reasons: string[] } {
  const reasons: string[] = [];

  if (readiness.status === "red" || readiness.deloadRequired || state.availableMinutes < 45) {
    return { exercises, reasons };
  }

  const targetMinutes = Math.round(state.availableMinutes * 0.85);
  const usedIds = new Set(exercises.map((entry) => entry.exercise.id));
  const current = [...exercises];
  let estimated = estimateSessionMinutes(current);

  if (estimated >= targetMinutes) {
    return { exercises: current, reasons };
  }

  const base = buildBaseCriteria(state, athlete, maxJointStress, maxDifficulty);
  const pool = FILLER_POOL[missionIntent] ?? FILLER_POOL.develop_lower_force;
  let fillersAdded = 0;
  const maxFillers = readiness.status === "amber" ? 2 : 4;

  for (const slot of pool) {
    if (estimated >= targetMinutes || fillersAdded >= maxFillers) break;

    const criteria: ExerciseSearchCriteria = {
      ...base,
      intent: slot.searchIntent ?? missionIntent,
      movementPattern: slot.movementPattern,
      category: slot.category,
    };

    const lookup = listedExerciseLookup(athlete, state, readiness);
    // RULE: ES-012, ES-024, ES-039. Search the remaining eligible pool instead
    // of abandoning the slot when the first candidate is already in the session.
    const eligible = (search: ExerciseSearchCriteria) => findExercises(search)
      .filter(exercise => !usedIds.has(exercise.id) && Boolean(lookup(exercise.id)))
      .filter(exercise => {
        const graph = resolveExercise(exercise).graph;
        return ["accessory", "mobility"].includes(graph.prescriptionCategory) &&
          graph.difficulty <= (maxDifficulty ?? 5) &&
          graphJointStressOk(graph, maxJointStress) &&
          !graphHasContraindication(graph, base.excludeContraindications) &&
          (readiness.status !== "amber" || graph.fatigueCost <= 50) &&
          !["sprint", "jump", "throw", "change_direction", "decelerate", "land"].includes(exercise.movementPattern);
      })
      .sort((a, b) => resolveExercise(a).graph.fatigueCost - resolveExercise(b).graph.fatigueCost || a.difficulty - b.difficulty);
    const attempts = [
      { criteria, relaxed: "" },
      { criteria: { ...criteria, intent: undefined }, relaxed: " (intent relaxed)" },
      { criteria: { ...criteria, intent: undefined, category: undefined }, relaxed: " (intent and category relaxed)" },
    ];
    let match: ReturnType<typeof findExercises>[number] | undefined;
    let relaxed = "";
    for (const attempt of attempts) {
      match = eligible(attempt.criteria)[0];
      if (match) { relaxed = attempt.relaxed; break; }
    }
    if (!match) continue;

    const prescribed = prescribeExercise({
      exercise: match,
      athlete,
      state,
      readiness,
      performance: exercisePerformance[match.id],
    });

    const addedMinutes = prescribed.prescription.estimatedMinutes ?? 5;
    if (estimated + addedMinutes > state.availableMinutes) continue;

    usedIds.add(match.id);
    current.push({
      ...prescribed,
      id: `${match.id}-filler-${fillersAdded}`,
      slotPriority: "filler",
      selectionReason: `Added to fill today's ${state.availableMinutes}-minute session — ${slot.kind} support work${relaxed}.`,
    });

    estimated += addedMinutes;
    fillersAdded += 1;
  }

  if (fillersAdded > 0) {
    reasons.push(
      `Added ${fillersAdded} support exercise${fillersAdded > 1 ? "s" : ""} to build a fuller session (~${estimated} min of work).`
    );
  }

  return { exercises: current, reasons };
}

/** FM-028, AD-024: remove surplus work before reducing the primary mission.
 * Preserve rest periods, preparation and ramp sets for retained lifts.
 */
export function fitSessionToTimeBudget(input: SessionExercise[], availableMinutes: number): { exercises: SessionExercise[]; reasons: string[] } {
  const limit = Math.max(0, Math.floor(Number.isFinite(availableMinutes) ? availableMinutes : 0));
  let exercises = input.map(entry => ({ ...entry, prescription: { ...entry.prescription } }));
  const reasons: string[] = [];
  const total = () => estimateSessionMinutes(exercises);
  const priority = (entry: SessionExercise) => entry.slotPriority ??
    (entry.id.includes("-filler-") ? "filler" : entry.exercise.category === "accessory" ? "accessory" :
      entry.exercise.category === "strength" || entry.exercise.category === "power" || entry.exercise.category === "conditioning" ? "primary" : "secondary");
  const remove = (entry: SessionExercise) => {
    exercises = exercises.filter(e => e.id !== entry.id && !(e.rampSet && e.exercise.id === entry.exercise.id && !entry.rampSet));
    reasons.push(`${entry.exercise.name} omitted to fit available time.`);
  };
  const trim = (entry: SessionExercise, floor: number) => {
    const p = entry.prescription;
    while (total() > limit && p.sets !== undefined && p.sets > floor) {
      const old = p.sets;
      p.sets--;
      const restMinutes = prescribedRestMinutes(p.rest, 0);
      const priorEstimate = p.estimatedMinutes ?? estimatePrescriptionMinutes({ ...p, sets: old });
      const setMinutes = Math.max(0.5, (priorEstimate - Math.max(0, old - 1) * restMinutes) / old);
      p.estimatedMinutes = Math.max(1, Math.min(priorEstimate, Math.ceil(p.sets * setMinutes + Math.max(0, p.sets - 1) * restMinutes)));
      p.notes = `${p.notes ?? ""} Volume reduced to fit available time.`.trim();
    }
    const minutes = p.duration?.match(/^(\d+)\s*min$/i);
    if (total() > limit && minutes && !p.sets) {
      const before = Number(minutes[1]);
      const after = Math.max(floor, before - (total() - limit));
      if (after < before) {
        p.duration = `${after} min`;
        p.estimatedMinutes = after;
        p.notes = `${p.notes ?? ""} Duration reduced to fit available time.`.trim();
      }
    }
  };
  if (total() <= limit) return { exercises, reasons };
  for (const role of ["filler", "optional", "accessory", "secondary", "primary"] as const) {
    for (const entry of [...exercises].reverse()) {
      if (total() <= limit) break;
      if (isPreparationExercise(entry) || priority(entry) !== role) continue;
      if (role === "filler" || role === "optional") { remove(entry); continue; }
      trim(entry, 2);
      if (total() > limit && role !== "primary" && exercises.filter(e => !isPreparationExercise(e)).length > 1) remove(entry);
    }
  }
  // If still over budget, reduce non-ramp preparation sets without eliminating
  // their phase. Do not shorten rest or remove ramps from a retained lift.
  for (const entry of [...exercises].reverse()) {
    if (total() <= limit) break;
    if (isPreparationExercise(entry) && !entry.rampSet) trim(entry, 1);
  }
  // Remove redundant general prep only after reducing surplus working
  // volume. Keep targeted pain activation and one drill in each prep phase.
  for (const entry of [...exercises].reverse()) {
    if (total() <= limit) break;
    if (!isPreparationExercise(entry) || entry.rampSet || entry.id.includes("-activation-")) continue;
    const phase = entry.sessionPhase ?? "activate";
    const count = exercises.filter(e => isPreparationExercise(e) && !e.rampSet &&
      (e.sessionPhase ?? "activate") === phase).length;
    if (count > 1) remove(entry);
  }
  for (const entry of [...exercises].reverse()) {
    if (total() <= limit) break;
    if (!isPreparationExercise(entry)) trim(entry, 1);
  }
  for (const entry of [...exercises].reverse()) {
    if (total() <= limit) break;
    if (!isPreparationExercise(entry) && exercises.filter(e => !isPreparationExercise(e)).length > 1) remove(entry);
  }
  // A session that cannot fit its minimum safe preparation and working
  // prescription must not pretend to be a complete mission.
  if (total() > limit) {
    return { exercises: [], reasons: [...reasons, "Available time is insufficient for the minimum prepared session; choose a shorter recovery session or allow more time."] };
  }
  reasons.push(`Session volume adjusted to ${total()} estimated minutes (available ${limit}).`);
  return { exercises, reasons };
}
