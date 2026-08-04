import { ALL_MOVEMENT_TREES, type MovementTreeNode } from "../data/exercises/trees/movementTrees";
import type { TrainingAge } from "../types/athlete";
import type { ProgressionLevel } from "../types/movement";

const TREE_POSITIONS = new Map<string, MovementTreeNode>();

for (const tree of ALL_MOVEMENT_TREES) {
  for (const node of tree) {
    TREE_POSITIONS.set(node.id, node);
  }
}

export function getTreePosition(exerciseId: string): MovementTreeNode | undefined {
  return TREE_POSITIONS.get(exerciseId);
}

/** Cap tree level during foundation week — beginners stay on early rungs */
export function foundationWeekTreeLevelCap(trainingAge: TrainingAge): ProgressionLevel {
  if (trainingAge === "beginner") return 3;
  if (trainingAge === "intermediate") return 4;
  return 5;
}

export function isExerciseWithinTreeCap(
  exerciseId: string,
  cap: ProgressionLevel
): boolean {
  const node = getTreePosition(exerciseId);
  if (!node) return true;
  return node.level <= cap;
}

export function getNextProgression(exerciseId: string): string | undefined {
  return getTreePosition(exerciseId)?.progressions[0];
}

export function getTreeLevel(exerciseId: string): number | undefined {
  return getTreePosition(exerciseId)?.level;
}
