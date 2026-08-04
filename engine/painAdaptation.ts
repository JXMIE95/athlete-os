import { EXERCISES } from "../data/exerciseLibrary";
import {
  MODERATE_ACTIVATION_COUNT,
  MODERATE_PAIN_THRESHOLD,
  PAIN_ACTIVATION_PROTOCOLS,
  SEVERE_ACTIVATION_COUNT,
  SEVERE_PAIN_THRESHOLD,
} from "../data/painActivation";
import type { Athlete } from "../types/athlete";
import type { Exercise, Equipment } from "../types/exercise";
import type { Prescription } from "../types/prescription";
import type { SessionExercise } from "../types/sessionExercise";
import type { AthleteState, PainArea } from "../types/state";
import type { Contraindication } from "../types/exercise";

export type ActivePain = {
  area: PainArea;
  severity: number;
  severe: boolean;
};

export function getActivePainAreas(state: AthleteState): ActivePain[] {
  return (Object.keys(state.pain) as PainArea[])
    .map((area) => {
      const pain = state.pain[area];
      if (!pain.hasPain || pain.severity < MODERATE_PAIN_THRESHOLD) {
        return null;
      }

      return {
        area,
        severity: pain.severity,
        severe: pain.severity >= SEVERE_PAIN_THRESHOLD,
      };
    })
    .filter((entry): entry is ActivePain => entry !== null)
    .sort((a, b) => b.severity - a.severity);
}

export function isSeverePain(severity: number): boolean {
  return severity >= SEVERE_PAIN_THRESHOLD;
}

function hasEquipment(
  exercise: Exercise,
  availableEquipment: Equipment[]
): boolean {
  return exercise.equipment.some((item) => availableEquipment.includes(item));
}

function selectTherapeuticExercises({
  area,
  severe,
  availableEquipment,
  excludeIds,
  limit,
}: {
  area: PainArea;
  severe: boolean;
  availableEquipment: Equipment[];
  excludeIds: Set<string>;
  limit: number;
}): Exercise[] {
  const protocol = PAIN_ACTIVATION_PROTOCOLS[area];
  const candidates = severe ? protocol.severe : protocol.moderate;

  return candidates
    .map((id) => EXERCISES[id])
    .filter((exercise): exercise is Exercise => Boolean(exercise))
    .filter((exercise) => !excludeIds.has(exercise.id))
    .filter((exercise) => hasEquipment(exercise, availableEquipment))
    .slice(0, limit);
}

function activationPrescription(exercise: Exercise): Prescription {
  const isometric =
    exercise.name.toLowerCase().includes("isometric") ||
    exercise.id.includes("isometric") ||
    exercise.id.includes("cars") ||
    exercise.id.includes("hold");

  if (isometric || exercise.primaryGoal === "mobility") {
    return {
      sets: 2,
      duration: "45 sec",
      rest: "30 sec",
      notes: "Slow, controlled activation. Stop before pain increases.",
    };
  }

  if (exercise.primaryGoal === "tendon_capacity") {
    return {
      sets: 2,
      reps: "12-15",
      rest: "45 sec",
      targetRPE: 4,
      notes: "Light activation work. Quality and blood flow, not fatigue.",
    };
  }

  return {
    sets: 2,
    reps: "10-12",
    rest: "45 sec",
    targetRPE: 5,
    notes: "Activation set. Move well, stay submaximal.",
  };
}

export function buildPainActivationBlock({
  state,
  athlete,
}: {
  state: AthleteState;
  athlete: Athlete;
}): { exercises: SessionExercise[]; reasons: string[] } {
  const activePain = getActivePainAreas(state);
  if (activePain.length === 0) {
    return { exercises: [], reasons: [] };
  }

  const reasons: string[] = [];
  const selected: SessionExercise[] = [];
  const usedIds = new Set<string>();

  for (const pain of activePain) {
    const limit = pain.severe
      ? SEVERE_ACTIVATION_COUNT
      : MODERATE_ACTIVATION_COUNT;

    const matches = selectTherapeuticExercises({
      area: pain.area,
      severe: pain.severe,
      availableEquipment: athlete.equipmentAccess,
      excludeIds: usedIds,
      limit,
    });

    if (matches.length === 0) continue;

    const protocol = PAIN_ACTIVATION_PROTOCOLS[pain.area];

    if (pain.severe) {
      reasons.push(
        `Severe ${protocol.label} pain (${pain.severity}/10) — added targeted activation before training.`
      );
    } else {
      reasons.push(
        `Moderate ${protocol.label} pain (${pain.severity}/10) — added thorough activation and rehab prep.`
      );
    }

    for (const exercise of matches) {
      usedIds.add(exercise.id);

      selected.push({
        id: `${exercise.id}-activation-${pain.area}`,
        exercise,
        prescription: activationPrescription(exercise),
        selectionReason: pain.severe
          ? `Activation for ${protocol.label} pain — prepare tissue before loading.`
          : `Rehab prep for ${protocol.label} — moderate pain reported, training continues with care.`,
      });
    }
  }

  if (selected.length > 0) {
    reasons.push(
      "Pain is information — we adapted today's plan instead of skipping training."
    );
  }

  return { exercises: selected, reasons };
}

export function painAreasForJointStress(
  state: AthleteState
): Partial<Record<"shoulder" | "hip" | "lowerBack" | "knee" | "ankle", number>> {
  return {
    shoulder: Math.max(
      state.pain.shoulder.hasPain ? state.pain.shoulder.severity : 0,
      state.pain.upperBack.hasPain ? state.pain.upperBack.severity : 0
    ),
    hip: state.pain.hip.hasPain ? state.pain.hip.severity : 0,
    lowerBack: state.pain.lowerBack.hasPain ? state.pain.lowerBack.severity : 0,
    knee: state.pain.knee.hasPain ? state.pain.knee.severity : 0,
    ankle: state.pain.ankle.hasPain ? state.pain.ankle.severity : 0,
  };
}

export function shouldReduceVolumeForPain(
  exercise: Exercise,
  state: AthleteState
): boolean {
  const painByJoint = painAreasForJointStress(state);

  for (const [joint, severity] of Object.entries(painByJoint)) {
    if (severity < MODERATE_PAIN_THRESHOLD || severity >= SEVERE_PAIN_THRESHOLD) {
      continue;
    }

    const stress = exercise.jointStress[joint as keyof typeof exercise.jointStress];
    if (stress === "moderate" || stress === "high") {
      return true;
    }
  }

  return false;
}

export function painContraindications(state: AthleteState): Contraindication[] {
  const areas: Array<{
    key: keyof AthleteState["pain"];
    value: Contraindication;
  }> = [
    { key: "shoulder", value: "shoulder" },
    { key: "hip", value: "hip" },
    { key: "lowerBack", value: "lower_back" },
    { key: "knee", value: "knee" },
    { key: "ankle", value: "ankle" },
  ];

  return areas
    .filter(({ key }) => {
      const pain = state.pain[key];
      return pain.hasPain && pain.severity >= SEVERE_PAIN_THRESHOLD;
    })
    .map(({ value }) => value);
}

export function formatActivePainSummary(state: AthleteState): string[] {
  return getActivePainAreas(state).map((pain) => {
    const label = PAIN_ACTIVATION_PROTOCOLS[pain.area].label;
    return `${label} pain ${pain.severity}/10`;
  });
}
