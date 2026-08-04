import { MASTER_EXERCISES } from "../data/exercises/index";
import { validateExerciseDatabase } from "../data/exercises/validateDatabase";

const result = validateExerciseDatabase(MASTER_EXERCISES);
for (const w of result.warnings) console.log(w);
console.log(`\nTotal warnings: ${result.warnings.length}`);
