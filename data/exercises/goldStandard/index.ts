import type { CoachingTier, MasterExercise } from "../../../types/masterExercise";
import {
  GOLD_STANDARD_SET,
  EXTENDED_LIBRARY_SET,
} from "./ids";
import { GOLD_TRANSFER_SCORES } from "./transferScores";
import {
  buildDefaultAssessment,
  buildPatternExecution,
  buildPatternSetup,
  GOLD_COACHING_OVERRIDES,
} from "./coaching";
import { TAXONOMY_PATCHES } from "./taxonomy";

function resolveCoachingTier(id: string): CoachingTier {
  if (GOLD_STANDARD_SET.has(id)) return "gold";
  if (EXTENDED_LIBRARY_SET.has(id)) return "extended";
  return "standard";
}

/** Post-process master record — tier, coaching depth, transfer recalibration */
export function applyGoldStandard(master: MasterExercise): MasterExercise {
  const coachingTier = resolveCoachingTier(master.id);
  const taxonomy = TAXONOMY_PATCHES[master.id];

  const result: MasterExercise = {
    ...master,
    coachingTier,
    ...(taxonomy ?? {}),
  };

  if (coachingTier === "gold") {
    const override = GOLD_COACHING_OVERRIDES[master.id];
    result.transferScore = GOLD_TRANSFER_SCORES[master.id] ?? master.transferScore;
    result.setup = override?.setup ?? buildPatternSetup(master);
    result.execution = override?.execution ?? buildPatternExecution(master);
    result.assessmentProtocol =
      override?.assessmentProtocol ?? buildDefaultAssessment(master);
  }

  return result;
}

export { GOLD_STANDARD_IDS, EXTENDED_LIBRARY_IDS, STARTER_WEEK_EXERCISES } from "./ids";
export { GOLD_TRANSFER_SCORES } from "./transferScores";
