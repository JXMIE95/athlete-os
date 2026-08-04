/**
 * Builds the ATHLETE Master Exercise Database.
 * Run: npx tsx scripts/build-exercise-database.ts
 */
import * as fs from "fs";
import * as path from "path";
import { STRENGTH_EXERCISES } from "../data/exercises/strength";
import { SPRINT_EXERCISES } from "../data/exercises/sprint";
import { PLYOMETRICS_EXERCISES } from "../data/exercises/plyometrics";
import { MOBILITY_EXERCISES } from "../data/exercises/mobility";
import { CONDITIONING_EXERCISES } from "../data/exercises/conditioning";
import { CARRIES_EXERCISES } from "../data/exercises/carries";
import { CORE_EXERCISES } from "../data/exercises/core";
import { ROBUSTNESS_EXERCISES } from "../data/exercises/robustness";
import { ATHLETIC_EXERCISES } from "../data/exercises/athletic";
import {
  defineMaster,
  legacyToCompact,
  masterToRecordKey,
  mastersToExerciseRecord,
} from "../data/exercises/_masterBuilder";
import type { Exercise } from "../types/exercise";
import type {
  CompactExerciseInput,
  DatabaseCategory,
  MasterExercise,
} from "../types/masterExercise";
import { ALL_MOVEMENT_TREES } from "../data/exercises/trees/movementTrees";
import {
  formatValidationReport,
  validateExerciseDatabase,
} from "../data/exercises/validateDatabase";
import { getSupplementaryExercises } from "./supplementary-catalog";
import { getLinkGapExercises } from "./link-gap-exercises";
import { getBatch1Exercises } from "./batch1-movement-prep-catalog";
import {
  validateBatch1Catalog,
  validateBatch1GraphLinks,
} from "../data/exercises/batches/batch1/validateBatch1";
import { getBatch2Exercises } from "./batch2-strength-catalog";
import {
  validateBatch2Catalog,
  validateBatch2GraphLinks,
} from "../data/exercises/batches/batch2/validateBatch2";
import { getBatch3Exercises } from "./batch3-power-speed-catalog";
import {
  validateBatch3Catalog,
  validateBatch3GraphLinks,
} from "../data/exercises/batches/batch3/validateBatch3";
import { getBatch4Exercises } from "./batch4-core-conditioning-catalog";
import {
  validateBatch4Catalog,
  validateBatch4GraphLinks,
} from "../data/exercises/batches/batch4/validateBatch4";

const ROOT = path.resolve(__dirname, "..");
const ENTRIES_DIR = path.join(ROOT, "data/exercises/entries");

function legacyCategory(exercise: Exercise): {
  databaseCategory: DatabaseCategory;
  subcategory: string;
} {
  const p = exercise.movementPattern;
  if (exercise.category === "mobility" || exercise.category === "warmup") {
    return {
      databaseCategory: exercise.id.includes("stretch") || exercise.id.includes("recovery")
        ? "recovery"
        : "movement_prep",
      subcategory: "Mobility",
    };
  }
  if (exercise.category === "conditioning") {
    return { databaseCategory: "conditioning", subcategory: "Conditioning" };
  }
  if (exercise.category === "skill") {
    return { databaseCategory: "speed", subcategory: "Sprint Drills" };
  }
  if (exercise.category === "power") {
    return { databaseCategory: "power", subcategory: "Power" };
  }
  if (p === "push") {
    return {
      databaseCategory: "upper_body",
      subcategory: exercise.id.includes("landmine") || exercise.name.toLowerCase().includes("overhead")
        ? "Vertical Push"
        : "Horizontal Push",
    };
  }
  if (p === "pull") {
    return { databaseCategory: "upper_body", subcategory: "Horizontal Pull" };
  }
  if (p === "squat" || p === "lunge" || p === "step") {
    return { databaseCategory: "lower_body", subcategory: "Squat" };
  }
  if (p === "hinge") {
    return { databaseCategory: "lower_body", subcategory: "Hinge" };
  }
  if (p === "carry" || p === "crawl" || p === "core" || p === "brace") {
    return { databaseCategory: "core", subcategory: "Core" };
  }
  if (p === "locomotion") {
    return { databaseCategory: "speed", subcategory: "Locomotion" };
  }
  if (p === "jump" || p === "land" || p === "throw") {
    return { databaseCategory: "power", subcategory: "Plyometrics" };
  }
  if (exercise.primaryGoal === "tendon_capacity") {
    return { databaseCategory: "movement_prep", subcategory: "Activation" };
  }
  return { databaseCategory: "movement_prep", subcategory: "Prep" };
}

function loadLegacyCompacts(): CompactExerciseInput[] {
  const legacyDefs = [
    ...STRENGTH_EXERCISES,
    ...SPRINT_EXERCISES,
    ...PLYOMETRICS_EXERCISES,
    ...MOBILITY_EXERCISES,
    ...CONDITIONING_EXERCISES,
    ...CARRIES_EXERCISES,
    ...CORE_EXERCISES,
    ...ROBUSTNESS_EXERCISES,
    ...ATHLETIC_EXERCISES,
  ];

  return legacyDefs.map(({ key: _key, ...exercise }) => {
    const cat = legacyCategory(exercise);
    return legacyToCompact(exercise, cat.databaseCategory, cat.subcategory);
  });
}

function treeToCompact(
  node: (typeof ALL_MOVEMENT_TREES)[number][number]
): CompactExerciseInput {
  const isPower = node.databaseCategory === "power";
  const isSpeed = node.databaseCategory === "speed";
  const isCore = node.databaseCategory === "core";

  return {
    id: node.id,
    name: node.name,
    databaseCategory: node.databaseCategory,
    subcategory: node.subcategory,
    movementPattern: node.pattern,
    equipment: ["bodyweight"],
    primaryGoal: isPower ? "power" : isSpeed ? "skill" : isCore ? "strength" : "strength",
    movementIntent: isPower
      ? ["develop_power"]
      : isSpeed
        ? ["improve_skill", "develop_power"]
        : ["develop_lower_force"],
    difficulty: Math.min(5, Math.max(1, Math.ceil(node.level / 3))),
    fatigueCost: 20 + node.level * 4,
    recoveryCost: 15 + node.level * 3,
    primaryMuscles: ["quads"],
    secondaryMuscles: ["core"],
    contraindications: ["knee"],
    progressions: node.progressions,
    regressions: node.regressions,
    alternatives: node.alternatives.length ? node.alternatives : node.regressions,
    prerequisites: node.prerequisites,
    category: isPower ? "power" : isSpeed ? "skill" : isCore ? "accessory" : "strength",
  };
}

function mergeCatalog(): MasterExercise[] {
  const byId = new Map<string, CompactExerciseInput>();

  for (const compact of loadLegacyCompacts()) {
    byId.set(compact.id, compact);
  }

  for (const tree of ALL_MOVEMENT_TREES) {
    for (const node of tree) {
      if (!byId.has(node.id)) {
        byId.set(node.id, treeToCompact(node));
      }
    }
  }

  for (const compact of getSupplementaryExercises()) {
    if (!byId.has(compact.id)) {
      byId.set(compact.id, compact);
    }
  }

  for (const compact of getLinkGapExercises()) {
    if (!byId.has(compact.id)) {
      byId.set(compact.id, compact);
    }
  }

  // Batch 1 overrides — authoritative movement-prep authoring
  for (const compact of getBatch1Exercises()) {
    byId.set(compact.id, compact);
  }

  // Batch 2 overrides — authoritative strength authoring
  for (const compact of getBatch2Exercises()) {
    byId.set(compact.id, compact);
  }

  // Batch 3 overrides — authoritative power/speed authoring
  for (const compact of getBatch3Exercises()) {
    byId.set(compact.id, compact);
  }

  // Batch 4 overrides — authoritative core/conditioning/robustness authoring
  for (const compact of getBatch4Exercises()) {
    byId.set(compact.id, compact);
  }

  return [...byId.values()].map((c) => defineMaster(c));
}

function serializeMaster(ex: MasterExercise): string {
  return `import type { MasterExercise } from "../../../../types/masterExercise";

export const ${masterToRecordKey(ex.id)}: MasterExercise = ${JSON.stringify(ex, null, 2)} as MasterExercise;
`;
}

function writeEntryFiles(exercises: MasterExercise[]): void {
  if (fs.existsSync(ENTRIES_DIR)) {
    fs.rmSync(ENTRIES_DIR, { recursive: true });
  }

  for (const ex of exercises) {
    const dir = path.join(ENTRIES_DIR, ex.databaseCategory);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(
      path.join(dir, `${ex.id}.ts`),
      serializeMaster(ex),
      "utf8"
    );
  }
}

function writeIndex(exercises: MasterExercise[]): void {
  const imports = exercises
    .map(
      (ex) =>
        `import { ${masterToRecordKey(ex.id)} } from "./entries/${ex.databaseCategory}/${ex.id}";`
    )
    .join("\n");

  const array = exercises
    .map((ex) => `  ${masterToRecordKey(ex.id)}`)
    .join(",\n");

  const content = `/** AUTO-GENERATED — run: npx tsx scripts/build-exercise-database.ts */
import type { MasterExercise } from "../../types/masterExercise";
import type { Exercise } from "../../types/exercise";
import { mastersToExerciseRecord } from "./_masterBuilder";

${imports}

export const MASTER_EXERCISES: MasterExercise[] = [
${array},
];

export const EXERCISES = mastersToExerciseRecord(MASTER_EXERCISES);
export const EXERCISE_LIST = Object.values(EXERCISES);
export const EXERCISE_COUNT = MASTER_EXERCISES.length;
`;

  fs.writeFileSync(path.join(ROOT, "data/exercises/index.ts"), content, "utf8");
}

function writeDocs(exercises: MasterExercise[], validation: ReturnType<typeof validateExerciseDatabase>): void {
  const stats = validation.stats;
  const content = `# ATHLETE Master Exercise Database

> Definitive performance exercise library for all coaching engines.

**Total exercises:** ${stats.total}  
**Generated:** ${new Date().toISOString().slice(0, 10)}  
**Build:** \`npx tsx scripts/build-exercise-database.ts\`

---

## Category Breakdown

| Database Category | Count |
|-------------------|-------|
${Object.entries(stats.byDatabaseCategory)
  .sort((a, b) => b[1] - a[1])
  .map(([k, v]) => `| ${k} | ${v} |`)
  .join("\n")}

---

## Movement Pattern Coverage

| Pattern | Count |
|---------|-------|
${Object.entries(stats.byMovementPattern)
  .sort((a, b) => b[1] - a[1])
  .map(([k, v]) => `| ${k} | ${v} |`)
  .join("\n")}

---

## Blueprint Coverage

| Blueprint | Exercises |
|-----------|-----------|
${Object.entries(stats.byBlueprint)
  .sort((a, b) => b[1] - a[1])
  .map(([k, v]) => `| ${k} | ${v} |`)
  .join("\n")}

---

## Sports Coverage

| Sport Tag | Exercises |
|-----------|-----------|
${Object.entries(stats.bySport)
  .sort((a, b) => b[1] - a[1])
  .map(([k, v]) => `| ${k} | ${v} |`)
  .join("\n")}

---

## Movement Graph

| Link type | Count |
|-----------|-------|
| Progressions | ${stats.progressionLinks} |
| Regressions | ${stats.regressionLinks} |
| Alternatives | ${stats.alternativeLinks} |
| Prerequisites | ${stats.prerequisiteLinks} |

---

## Movement Trees

Complete progression ladders in \`data/exercises/trees/movementTrees.ts\`:

- Squat — 16 levels
- Hinge — 16 levels
- Push — 16 levels
- Pull — 15 levels
- Sprint — 12 levels
- Jump — 12 levels
- Olympic — 12 levels
- Carry — 10 levels
- Core — 15 levels

---

## Validation

${validation.valid ? "✅ **PASSED**" : "❌ **FAILED**"}

Errors: ${validation.errors.length}  
Warnings: ${validation.warnings.length}

---

## Architecture

\`\`\`
data/exercises/
  entries/{category}/{id}.ts   # One file per exercise (MasterExercise)
  trees/movementTrees.ts       # Progression ladders
  _masterBuilder.ts            # defineMaster() + legacy bridge
  validateDatabase.ts          # CI validation
  index.ts                     # AUTO-GENERATED registry
\`\`\`

Each \`MasterExercise\` includes: identity, movement, athletic qualities, programming, body stress, recovery cost, blueprint/sport compatibility, coaching content, safety modifiers, and movement graph links (progressions, regressions, alternatives, prerequisites).

Legacy \`Exercise\` type consumed by engines via \`mastersToExerciseRecord()\`.

---

## Philosophy

- Quality over quantity — no bodybuilding fluff
- Every exercise has a purpose
- No dead ends — full progression graph
- ATG + FBB + Hunter + Olympic + Sprint synthesis
`;

  fs.writeFileSync(path.join(ROOT, "docs/EXERCISE_DATABASE.md"), content, "utf8");
}

function main(): void {
  const batch1 = getBatch1Exercises();
  const batch1Validation = validateBatch1Catalog(batch1);
  if (!batch1Validation.valid) {
    console.error("# Batch 1 validation FAILED\n");
    for (const e of batch1Validation.errors) console.error(`- ${e}`);
    process.exit(1);
  }

  const batch2 = getBatch2Exercises();
  const batch2Validation = validateBatch2Catalog(batch2);
  if (!batch2Validation.valid) {
    console.error("# Batch 2 validation FAILED\n");
    for (const e of batch2Validation.errors.slice(0, 40)) console.error(`- ${e}`);
    if (batch2Validation.errors.length > 40) {
      console.error(`- ... and ${batch2Validation.errors.length - 40} more`);
    }
    process.exit(1);
  }

  const batch3 = getBatch3Exercises();
  const batch3Validation = validateBatch3Catalog(batch3);
  if (!batch3Validation.valid) {
    console.error("# Batch 3 validation FAILED\n");
    for (const e of batch3Validation.errors.slice(0, 40)) console.error(`- ${e}`);
    if (batch3Validation.errors.length > 40) {
      console.error(`- ... and ${batch3Validation.errors.length - 40} more`);
    }
    process.exit(1);
  }

  const batch4 = getBatch4Exercises();
  const batch4Validation = validateBatch4Catalog(batch4);
  if (!batch4Validation.valid) {
    console.error("# Batch 4 validation FAILED\n");
    for (const e of batch4Validation.errors.slice(0, 40)) console.error(`- ${e}`);
    if (batch4Validation.errors.length > 40) {
      console.error(`- ... and ${batch4Validation.errors.length - 40} more`);
    }
    process.exit(1);
  }

  const exercises = mergeCatalog();
  const allIds = new Set(exercises.map((e) => e.id));

  const batch1Graph = validateBatch1GraphLinks(batch1, allIds);
  if (!batch1Graph.valid) {
    console.error("# Batch 1 graph validation FAILED\n");
    for (const e of batch1Graph.errors.slice(0, 40)) console.error(`- ${e}`);
    process.exit(1);
  }

  const batch2Graph = validateBatch2GraphLinks(batch2, allIds);
  if (!batch2Graph.valid) {
    console.error("# Batch 2 graph validation FAILED\n");
    for (const e of batch2Graph.errors.slice(0, 40)) console.error(`- ${e}`);
    if (batch2Graph.errors.length > 40) {
      console.error(`- ... and ${batch2Graph.errors.length - 40} more`);
    }
    process.exit(1);
  }

  const batch3Graph = validateBatch3GraphLinks(batch3, allIds);
  if (!batch3Graph.valid) {
    console.error("# Batch 3 graph validation FAILED\n");
    for (const e of batch3Graph.errors.slice(0, 40)) console.error(`- ${e}`);
    if (batch3Graph.errors.length > 40) {
      console.error(`- ... and ${batch3Graph.errors.length - 40} more`);
    }
    process.exit(1);
  }

  const batch4Graph = validateBatch4GraphLinks(batch4, allIds);
  if (!batch4Graph.valid) {
    console.error("# Batch 4 graph validation FAILED\n");
    for (const e of batch4Graph.errors.slice(0, 40)) console.error(`- ${e}`);
    if (batch4Graph.errors.length > 40) {
      console.error(`- ... and ${batch4Graph.errors.length - 40} more`);
    }
    process.exit(1);
  }

  const validation = validateExerciseDatabase(exercises, {
    strictGraphLinks: true,
    production: true,
  });

  console.log(`# Batch 1: ${batch1.length} exercises (movement prep & recovery)`);
  console.log(`# Batch 2: ${batch2.length} exercises (strength & upper body)`);
  console.log(`# Batch 3: ${batch3.length} exercises (power, speed & agility)`);
  console.log(`# Batch 4: ${batch4.length} exercises (core, conditioning & robustness)`);
  console.log(formatValidationReport(validation));

  if (!validation.valid) {
    console.error("\nBuild aborted — fix validation errors.");
    process.exit(1);
  }

  writeEntryFiles(exercises);
  writeIndex(exercises);
  writeDocs(exercises, validation);
  writeBatch1Docs(batch1, exercises);
  writeBatch2Docs(batch2, exercises);
  writeBatch3Docs(batch3, exercises);
  writeBatch4Docs(batch4, exercises);

  console.log(`\n✓ Materialized ${exercises.length} exercises to data/exercises/entries/`);
  console.log("✓ Updated data/exercises/index.ts");
  console.log("✓ Updated docs/EXERCISE_DATABASE.md");
  console.log("✓ Updated docs/BATCH1_MOVEMENT_PREP.md");
  console.log("✓ Updated docs/BATCH2_STRENGTH.md");
  console.log("✓ Updated docs/BATCH3_POWER_SPEED.md");
  console.log("✓ Updated docs/BATCH4_CORE_CONDITIONING.md");
  console.log("✓ Run: npx tsx scripts/audit-exercise-database.ts → docs/EXERCISE_DATABASE_REPORT.md");
}

function writeBatch1Docs(
  batch1: ReturnType<typeof getBatch1Exercises>,
  all: MasterExercise[]
): void {
  const bySub: Record<string, number> = {};
  for (const ex of batch1) {
    bySub[ex.subcategory] = (bySub[ex.subcategory] ?? 0) + 1;
  }
  const batchIds = new Set(batch1.map((e) => e.id));
  const masters = all.filter((e) => batchIds.has(e.id));
  let prog = 0;
  let reg = 0;
  let alt = 0;
  let pre = 0;
  for (const m of masters) {
    prog += m.progressions.length;
    reg += m.regressions.length;
    alt += m.alternatives.length;
    pre += m.prerequisites.length;
  }

  const content = `# ATHLETE Batch 1 — Movement Prep & Recovery

**Exercises:** ${batch1.length}  
**Generated:** ${new Date().toISOString().slice(0, 10)}  
**Source:** \`scripts/batch1-movement-prep-catalog.ts\`  
**Authoring:** \`data/exercises/batches/batch1/authoring.ts\`

---

## Category Breakdown

| Subcategory | Count |
|-------------|-------|
${Object.entries(bySub)
  .sort((a, b) => b[1] - a[1])
  .map(([k, v]) => `| ${k} | ${v} |`)
  .join("\n")}

---

## Graph Connectivity (Batch 1)

| Link type | Count |
|-----------|-------|
| Progressions | ${prog} |
| Regressions | ${reg} |
| Alternatives | ${alt} |
| Prerequisites | ${pre} |

Every Batch 1 exercise includes:
- Complete \`MasterExercise\` definition
- 1+ progression, 1+ regression, 2+ alternatives
- Prerequisites, pain substitutions, equipment substitutions
- Coaching cues, common mistakes, contraindications, joint stress

---

## Build

\`\`\`bash
node scripts/_gen-batch1.mjs   # regenerate catalog from specs
npx tsx scripts/build-exercise-database.ts
\`\`\`

Batch 1 overrides existing IDs in the master merge (authoritative prep content).
`;

  fs.writeFileSync(path.join(ROOT, "docs/BATCH1_MOVEMENT_PREP.md"), content, "utf8");
}

function writeBatch2Docs(
  batch2: ReturnType<typeof getBatch2Exercises>,
  all: MasterExercise[]
): void {
  const bySub: Record<string, number> = {};
  for (const ex of batch2) {
    bySub[ex.subcategory] = (bySub[ex.subcategory] ?? 0) + 1;
  }
  const batchIds = new Set(batch2.map((e) => e.id));
  const masters = all.filter((e) => batchIds.has(e.id));
  let prog = 0;
  let reg = 0;
  let alt = 0;
  let pre = 0;
  for (const m of masters) {
    prog += m.progressions.length;
    reg += m.regressions.length;
    alt += m.alternatives.length;
    pre += m.prerequisites.length;
  }

  const content = `# ATHLETE Batch 2 — Strength & Upper Body

**Exercises:** ${batch2.length}  
**Generated:** ${new Date().toISOString().slice(0, 10)}  
**Source:** \`scripts/batch2-strength-catalog.ts\`  
**Authoring:** \`data/exercises/batches/batch2/authoring.ts\`

---

## Category Breakdown

| Subcategory | Count |
|-------------|-------|
${Object.entries(bySub)
  .sort((a, b) => b[1] - a[1])
  .map(([k, v]) => `| ${k} | ${v} |`)
  .join("\n")}

---

## Graph Connectivity (Batch 2)

| Link type | Count |
|-----------|-------|
| Progressions | ${prog} |
| Regressions | ${reg} |
| Alternatives | ${alt} |
| Prerequisites | ${pre} |

Every Batch 2 exercise includes regression ladder, progression ladder, alternatives, prerequisites, pain substitutions, and equipment substitutions.

---

## Build

\`\`\`bash
node scripts/_gen-batch2.mjs
npx tsx scripts/build-exercise-database.ts
\`\`\`

Batch 2 overrides existing IDs in the master merge (authoritative strength content).
`;

  fs.writeFileSync(path.join(ROOT, "docs/BATCH2_STRENGTH.md"), content, "utf8");
}

function writeBatch3Docs(
  batch3: ReturnType<typeof getBatch3Exercises>,
  all: MasterExercise[]
): void {
  const bySub: Record<string, number> = {};
  for (const ex of batch3) {
    bySub[ex.subcategory] = (bySub[ex.subcategory] ?? 0) + 1;
  }
  const batchIds = new Set(batch3.map((e) => e.id));
  const masters = all.filter((e) => batchIds.has(e.id));
  let prog = 0;
  let reg = 0;
  let alt = 0;
  let pre = 0;
  for (const m of masters) {
    prog += m.progressions.length;
    reg += m.regressions.length;
    alt += m.alternatives.length;
    pre += m.prerequisites.length;
  }

  const content = `# ATHLETE Batch 3 — Power, Speed & Agility

**Exercises:** ${batch3.length}  
**Generated:** ${new Date().toISOString().slice(0, 10)}  
**Source:** \`scripts/batch3-power-speed-catalog.ts\`  
**Authoring:** \`data/exercises/batches/batch3/authoring.ts\`

---

## Category Breakdown

| Subcategory | Count |
|-------------|-------|
${Object.entries(bySub)
  .sort((a, b) => b[1] - a[1])
  .map(([k, v]) => `| ${k} | ${v} |`)
  .join("\n")}

---

## Graph Connectivity (Batch 3)

| Link type | Count |
|-----------|-------|
| Progressions | ${prog} |
| Regressions | ${reg} |
| Alternatives | ${alt} |
| Prerequisites | ${pre} |

Every Batch 3 exercise includes teaching progression, regression ladder, advanced progression path, alternatives, pain substitutions, equipment substitutions, transfer score, and blueprint compatibility.

---

## Build

\`\`\`bash
node scripts/_gen-batch3.mjs
npx tsx scripts/build-exercise-database.ts
\`\`\`

Batch 3 overrides existing IDs in the master merge (authoritative power/speed content).
`;

  fs.writeFileSync(path.join(ROOT, "docs/BATCH3_POWER_SPEED.md"), content, "utf8");
}

function writeBatch4Docs(
  batch4: ReturnType<typeof getBatch4Exercises>,
  all: MasterExercise[]
): void {
  const bySub: Record<string, number> = {};
  for (const ex of batch4) {
    bySub[ex.subcategory] = (bySub[ex.subcategory] ?? 0) + 1;
  }
  const batchIds = new Set(batch4.map((e) => e.id));
  const masters = all.filter((e) => batchIds.has(e.id));
  let prog = 0;
  let reg = 0;
  let alt = 0;
  let pre = 0;
  for (const m of masters) {
    prog += m.progressions.length;
    reg += m.regressions.length;
    alt += m.alternatives.length;
    pre += m.prerequisites.length;
  }

  const content = `# ATHLETE Batch 4 — Core, Conditioning & Robustness

**Exercises:** ${batch4.length}  
**Generated:** ${new Date().toISOString().slice(0, 10)}  
**Source:** \`scripts/batch4-core-conditioning-catalog.ts\`  
**Authoring:** \`data/exercises/batches/batch4/authoring.ts\`

---

## Category Breakdown

| Subcategory | Count |
|-------------|-------|
${Object.entries(bySub)
  .sort((a, b) => b[1] - a[1])
  .map(([k, v]) => `| ${k} | ${v} |`)
  .join("\n")}

---

## Graph Connectivity (Batch 4)

| Link type | Count |
|-----------|-------|
| Progressions | ${prog} |
| Regressions | ${reg} |
| Alternatives | ${alt} |
| Prerequisites | ${pre} |

Every Batch 4 exercise includes complete ExerciseDefinition, joint stress, recovery cost, transfer score, regression, progression, alternative, prerequisite, pain replacement, equipment replacement, and graph links.

---

## Build

\`\`\`bash
node scripts/_gen-batch4.mjs
npx tsx scripts/build-exercise-database.ts
\`\`\`

Batch 4 overrides existing IDs in the master merge (authoritative core/conditioning/robustness content).
`;

  fs.writeFileSync(path.join(ROOT, "docs/BATCH4_CORE_CONDITIONING.md"), content, "utf8");
}

main();
