import type { Athlete } from "../types/athlete";
import type { TrainingObjective } from "../types/objectives";
import type { AthleteState } from "../types/state";

export type CoachDecision = {
  chosenObjective: TrainingObjective;
  reasons: string[];
};

type BuildDecisionInput = {
  athlete: Athlete;
  state: AthleteState;
  objectives: TrainingObjective[];
};

export function buildDecision({
  athlete,
  state,
  objectives,
}: BuildDecisionInput): CoachDecision {
  const pendingObjectives = objectives.filter(
    (objective) => objective.status === "pending"
  );

  const scoredObjectives = pendingObjectives.map((objective) => {
    let score = objective.priority + objective.urgency;

    if (state.readiness < 60) {
      score -= objective.fatigueCost;
    }

    if (state.availableMinutes < 60 && objective.fatigueCost > 70) {
      score -= 25;
    }

    if (
      state.pain.hip >= 5 &&
      objective.name.toLowerCase().includes("lower")
    ) {
      score -= 40;
    }

    return {
      objective,
      score,
    };
  });

  const chosen = scoredObjectives.sort((a, b) => b.score - a.score)[0];

  return {
    chosenObjective: chosen.objective,
    reasons: [
      `${chosen.objective.name} has the highest current score.`,
      `${athlete.name}'s readiness is ${state.readiness}/100.`,
      `${athlete.name} has ${state.availableMinutes} minutes available today.`,
    ],
  };
}