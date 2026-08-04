import { MASTER_EXERCISES } from "../data/exercises/index";
import {
  buildExerciseCatalog,
  resolveExerciseVideoId,
  EXERCISE_VIDEO_IDS,
} from "../data/exerciseVideoLibrary";

const catalog = buildExerciseCatalog(MASTER_EXERCISES);
const gold = MASTER_EXERCISES.filter((e) => e.coachingTier === "gold").sort((a, b) =>
  a.id.localeCompare(b.id)
);

const needsDirect: string[] = [];
const hasDirect: string[] = [];

for (const e of gold) {
  const { source } = resolveExerciseVideoId(e, catalog);
  if (source === "exercise") {
    hasDirect.push(e.id);
  } else {
    needsDirect.push(`${e.id}|${e.name}|${source}`);
  }
}

console.log(`Gold total: ${gold.length}`);
console.log(`Direct map: ${hasDirect.length}`);
console.log(`Needs direct: ${needsDirect.length}`);
console.log("\n--- HAS DIRECT ---");
for (const id of hasDirect) console.log(id);
console.log("\n--- NEEDS DIRECT ---");
for (const line of needsDirect) console.log(line);
