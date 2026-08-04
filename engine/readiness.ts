import type { AthleteState, PainArea } from "../types/state";

export type RecoveryStatus = "green" | "amber" | "red";

export type ReadinessReport = {
  score: number;
  status: RecoveryStatus;
  limitingFactors: string[];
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

export function calculateReadiness(state: AthleteState): ReadinessReport {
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

  const finalScore = Math.round(clamp(score, 0, 100));

  return {
    score: finalScore,
    status: finalScore >= 75 ? "green" : finalScore >= 55 ? "amber" : "red",
    limitingFactors,
  };
}
