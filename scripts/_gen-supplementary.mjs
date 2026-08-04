import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { CATEGORY_DATA, EXPECTED_COUNTS } from "./_supplementary-data.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const outPath = path.join(__dirname, "supplementary-catalog.ts");

const existing = new Set();
const exDir = path.join(root, "data/exercises");
for (const f of fs.readdirSync(exDir).filter((x) => x.endsWith(".ts"))) {
  const t = fs.readFileSync(path.join(exDir, f), "utf8");
  for (const m of t.matchAll(/id: "([^"]+)"/g)) existing.add(m[1]);
}
for (const f of ["trees/movementTrees.ts"]) {
  const t = fs.readFileSync(path.join(exDir, f), "utf8");
  for (const m of t.matchAll(/id: "([^"]+)"/g)) existing.add(m[1]);
}

/** @param {import('../types/masterExercise').CompactExerciseInput} s */
function fromTuple(s, databaseCategory) {
  return {
    id: s[0],
    name: s[1],
    databaseCategory,
    subcategory: s[2],
    movementPattern: s[3],
    equipment: s[4],
    primaryGoal: s[5],
    movementIntent: s[6],
    difficulty: s[7],
    fatigueCost: s[8],
    recoveryCost: s[9],
    primaryMuscles: s[10],
    secondaryMuscles: s[11],
    contraindications: s[12],
    progressions: s[13],
    regressions: s[14],
    alternatives: s[15],
  };
}

const exercises = [];
for (const [cat, rows] of Object.entries(CATEGORY_DATA)) {
  for (const row of rows) exercises.push(fromTuple(row, cat));
}

const supplementaryIds = new Set(exercises.map((x) => x.id));
const allKnownIds = new Set([...existing, ...supplementaryIds]);
const issues = [];

for (const id of supplementaryIds) {
  if (existing.has(id)) issues.push(`duplicate existing id: ${id}`);
}

if (supplementaryIds.size !== exercises.length) {
  const seen = new Set();
  for (const ex of exercises) {
    if (seen.has(ex.id)) issues.push(`duplicate supplementary id: ${ex.id}`);
    seen.add(ex.id);
  }
}

const counts = {};
for (const ex of exercises) {
  counts[ex.databaseCategory] = (counts[ex.databaseCategory] ?? 0) + 1;
}
for (const [cat, expected] of Object.entries(EXPECTED_COUNTS)) {
  const got = counts[cat] ?? 0;
  if (got !== expected) issues.push(`count ${cat}: expected ${expected}, got ${got}`);
}

for (const ex of exercises) {
  if (!ex.movementIntent?.length) issues.push(`${ex.id}: missing movementIntent`);
  if (ex.difficulty < 1 || ex.difficulty > 5) issues.push(`${ex.id}: difficulty out of range`);
}

function fmtArr(arr, indent) {
  if (!arr.length) return "[]";
  return `[\n${arr.map((v) => `${indent}  ${JSON.stringify(v)}`).join(",\n")}\n${indent}]`;
}

function toTs(ex, indent = "  ") {
  const i2 = indent + "  ";
  return `${indent}{
${i2}id: ${JSON.stringify(ex.id)},
${i2}name: ${JSON.stringify(ex.name)},
${i2}databaseCategory: ${JSON.stringify(ex.databaseCategory)},
${i2}subcategory: ${JSON.stringify(ex.subcategory)},
${i2}movementPattern: ${JSON.stringify(ex.movementPattern)},
${i2}equipment: ${fmtArr(ex.equipment, i2)},
${i2}primaryGoal: ${JSON.stringify(ex.primaryGoal)},
${i2}movementIntent: ${fmtArr(ex.movementIntent, i2)},
${i2}difficulty: ${ex.difficulty},
${i2}fatigueCost: ${ex.fatigueCost},
${i2}recoveryCost: ${ex.recoveryCost},
${i2}primaryMuscles: ${fmtArr(ex.primaryMuscles, i2)},
${i2}secondaryMuscles: ${fmtArr(ex.secondaryMuscles, i2)},
${i2}contraindications: ${fmtArr(ex.contraindications, i2)},
${i2}progressions: ${fmtArr(ex.progressions, i2)},
${i2}regressions: ${fmtArr(ex.regressions, i2)},
${i2}alternatives: ${fmtArr(ex.alternatives, i2)},
${indent}}`;
}

const body = exercises.map((ex) => toTs(ex)).join(",\n");
const ts = `import { defineMaster } from "../data/exercises/_masterBuilder";
import type { CompactExerciseInput } from "../types/masterExercise";

export { defineMaster };

export function getSupplementaryExercises(): CompactExerciseInput[] {
  return SUPPLEMENTARY_EXERCISES;
}

const SUPPLEMENTARY_EXERCISES: CompactExerciseInput[] = [
${body},
];
`;

fs.writeFileSync(outPath, ts, "utf8");

console.log("Wrote", outPath);
console.log("Total exercises:", exercises.length);
console.log("Counts:", counts);
console.log("Existing catalog ids:", existing.size);
if (issues.length) {
  console.error("Validation issues:");
  for (const i of issues) console.error(" -", i);
  process.exit(1);
}
console.log("Validation passed");
