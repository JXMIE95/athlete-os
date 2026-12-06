import type { Athlete } from "../types/athlete";
import type { Prescription } from "../types/prescription";
import type { SessionExercise } from "../types/sessionExercise";
import type { AthleteState } from "../types/state";
import type { ReadinessReport } from "./readiness";

const BAR_WEIGHT_KG = 20;

function baselineForExercise(
  athlete: Athlete,
  exerciseId: string
): number | undefined {
  return athlete.baselineLifts.find((lift) => lift.exerciseId === exerciseId)
    ?.value;
}

function rampPrescription(
  label: string,
  reps: string,
  weight: number | undefined,
  notes: string
): Prescription {
  return {
    sets: 1,
    reps,
    rest: "60 sec",
    targetRPE: 3,
    targetWeight: weight,
    loadStrategy: "technique",
    notes: `${label} — ${notes}`,
    estimatedMinutes: 2,
  };
}

export function buildRampSetsForExercise(
  working: SessionExercise,
  athlete: Athlete,
  readiness: ReadinessReport
): SessionExercise[] {
  if (readiness.status === "red") return [];
  if (working.exercise.category !== "strength") return [];
  if (!working.exercise.equipment.includes("barbell")) return [];
  if (!athlete.equipmentAccess.includes("barbell")) return [];

  const baseline = baselineForExercise(athlete, working.exercise.id);
  const workingWeight = working.prescription.targetWeight;
  const validLoad = (weight: number | undefined): weight is number =>
    weight !== undefined && Number.isFinite(weight) && weight >= 0;
  const anchor = validLoad(workingWeight) ? workingWeight :
    validLoad(baseline) ? Math.round(baseline * 0.6) : undefined;
  // A standard 20 kg bar is not a universal minimum or safe starting load.
  // If the athlete's planned load is lower/unknown, ask for a suitable light
  // implement rather than prescribing a heavier warm-up than the working set.
  const knownStandardBar = anchor !== undefined && anchor >= BAR_WEIGHT_KG;

  const ramps: SessionExercise[] = [
    {
      id: `${working.exercise.id}-ramp-empty`,
      exercise: working.exercise,
      prescription: rampPrescription(
        "Ramp 1 — light bar",
        "8",
        knownStandardBar ? BAR_WEIGHT_KG : undefined,
        knownStandardBar ? "Own the pattern with a suitable empty bar." :
          "Choose a comfortable technique bar no heavier than working load; stop if none is suitable."
      ),
      selectionReason: `Barbell ramp before ${working.exercise.name} — groove the pattern.`,
      sessionPhase: "potentiate",
      rampSet: true,
    },
  ];

  if (anchor !== undefined && anchor > BAR_WEIGHT_KG + 5) {
    const forty = Math.max(
      BAR_WEIGHT_KG,
      Math.round(anchor * 0.4 / 2.5) * 2.5
    );
    const sixty = Math.max(
      BAR_WEIGHT_KG,
      Math.round(anchor * 0.6 / 2.5) * 2.5
    );

    if (forty > BAR_WEIGHT_KG && forty < anchor) ramps.push({
      id: `${working.exercise.id}-ramp-40`,
      exercise: working.exercise,
      prescription: rampPrescription(
        "Ramp 2 — 40%",
        "5",
        forty,
        "Feel the load. Stay crisp and controlled."
      ),
      selectionReason: "Progressive loading — wake up the nervous system.",
      sessionPhase: "potentiate",
      rampSet: true,
    });

    if (sixty > forty && sixty < anchor) ramps.push({
      id: `${working.exercise.id}-ramp-60`,
      exercise: working.exercise,
      prescription: rampPrescription(
        "Ramp 3 — 60%",
        "3",
        sixty,
        "Last ramp before working sets. Sharp but submaximal."
      ),
      selectionReason: "Final ramp — transition to working weight.",
      sessionPhase: "potentiate",
      rampSet: true,
    });
  }

  return ramps;
}

export function insertRampSets(
  exercises: SessionExercise[],
  athlete: Athlete,
  state: AthleteState,
  readiness: ReadinessReport
): { exercises: SessionExercise[]; reasons: string[] } {
  const reasons: string[] = [];
  const result: SessionExercise[] = [];
  let ramped = false;

  for (const entry of exercises) {
    if (
      !ramped &&
      entry.sessionPhase === "train" &&
      entry.exercise.category === "strength" &&
      entry.exercise.equipment.includes("barbell")
    ) {
      const ramps = buildRampSetsForExercise(entry, athlete, readiness);
      if (ramps.length > 0) {
        result.push(...ramps);
        reasons.push(
          `Barbell ramp sets added before ${entry.exercise.name} (${ramps.length} ramps).`
        );
        ramped = true;
      }
    }
    result.push(entry);
  }

  return { exercises: result, reasons };
}
