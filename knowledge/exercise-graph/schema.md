# Exercise Graph Schema

Canonical metadata shape: `ExerciseGraphNode` in [types/exerciseGraph.ts](../../types/exerciseGraph.ts).

---

## Node Identity

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | yes | Stable exercise ID — matches `Exercise.id` |
| `name` | string | yes | Display name |
| `version` | number | yes | Schema version for migrations (currently `1`) |
| `source` | `"legacy"` \| `"graph"` | yes | `legacy` = auto-resolved; `graph` = hand-authored override |

---

## Movement Classification

| Field | Type | Description |
|-------|------|-------------|
| `movementPattern` | MovementPattern | Canonical ATHLETE pattern |
| `movementIntent` | TrainingIntent[] | Mission intents this exercise serves |
| `movementComplexity` | 1–5 | Technical demand independent of load |
| `skillRequirement` | 1–5 | Coordination / timing demand |
| `mobilityRequirements` | string[] | ROM or position prerequisites |

---

## Athletic Qualities

| Field | Type | Description |
|-------|------|-------------|
| `primaryAthleticQuality` | AthleticQuality | Dominant training effect |
| `secondaryAthleticQualities` | AthleticQuality[] | Supporting qualities (0–4) |
| `transferScore` | 0–100 | Athletic transfer vs isolation |

---

## Muscles

| Field | Type | Description |
|-------|------|-------------|
| `primaryMuscles` | MuscleGroup[] | Primary movers |
| `secondaryMuscles` | MuscleGroup[] | Supporting musculature |

---

## Stress & Safety

| Field | Type | Description |
|-------|------|-------------|
| `jointStress` | JointStressMap | Per-joint stress tier |
| `contraindications` | Contraindication[] | Hard exclusion tags |
| `painModifiers` | PainModifier[] | Soft adjustments under pain |

---

## Demand & Cost

| Field | Type | Description |
|-------|------|-------------|
| `fatigueCost` | 0–100 | Systemic fatigue per typical session dose |
| `recoveryCost` | 0–100 | Recovery demand (higher = more rest needed) |
| `timeRequirementMinutes` | number | Typical slot duration |
| `difficulty` | 1–5 | Overall exercise difficulty ceiling |

---

## Equipment & Session Fit

| Field | Type | Description |
|-------|------|-------------|
| `equipment` | Equipment[] | Required or typical equipment |
| `prescriptionCategory` | ExerciseCategory | Slot type for prescription templates |
| `blueprintCompatibility` | BlueprintId[] | Strategies where exercise is appropriate |
| `missionCompatibility` | TrainingIntent[] | Missions that may select this exercise |

---

## Progression Graph

| Field | Type | Description |
|-------|------|-------------|
| `progressionOptions` | string[] | Exercise IDs — harder variants |
| `regressionOptions` | string[] | Exercise IDs — easier variants |
| `alternatives` | string[] | Same-intent swaps |

---

## Coaching Content

| Field | Type | Description |
|-------|------|-------------|
| `coachingCues` | string[] | Primary coaching points |
| `commonErrors` | string[] | Typical breakdown patterns |

---

## Resolver Mapping (Legacy → Graph)

Until each exercise is authored in the graph, `resolveExerciseGraph()` maps:

| Legacy `Exercise` field | Graph field |
|-------------------------|-------------|
| `movementPattern` | `movementPattern` |
| `intents` | `movementIntent`, `missionCompatibility` |
| `primaryGoal` | `primaryAthleticQuality` (via goal map) |
| `category` | `prescriptionCategory` |
| `difficulty` | `difficulty`, `movementComplexity`, `skillRequirement` |
| `fatigueScore` | `fatigueCost` |
| `recoveryScore` | `recoveryCost` |
| `jointStress` | `jointStress` |
| `contraindications` | `contraindications` |
| `equipment` | `equipment` |
| `progressionOptions` | `progressionOptions` |
| `regressionOptions` | `regressionOptions` |
| `alternatives` | `alternatives` |
| `coachingCues` | `coachingCues` |

---

## Migration Steps

### Step 1 — Schema (done)

Types and tag vocabularies defined. No exercise data required.

### Step 2 — Auto-resolver (done)

All exercises in `data/exercises/` resolve to graph nodes at runtime via `resolveExerciseGraph()`.

### Step 3 — Engine consumption (done)

Exercise Selector, Movement Engine, and Prescription Engine read metadata through `getExerciseGraph()` / `resolveExerciseGraph()`.

### Step 4 — Per-exercise overrides (future)

Create `data/exerciseGraph/overrides.ts`:

```ts
export const EXERCISE_GRAPH_OVERRIDES: Record<string, Partial<ExerciseGraphNode>> = {
  "landmine-press": {
    source: "graph",
    painModifiers: [{ area: "shoulder", action: "prefer", severity: 4 }],
    transferScore: 72,
    commonErrors: ["Overarching lower back", "Pressing around pain"],
  },
};
```

### Step 5 — Full population (future)

Migrate each file in `data/exercises/` to export `ExerciseGraphNode` directly. Remove legacy-only fields when resolver is no longer needed.

### Step 6 — Validation (future)

Add CI check: every `Exercise.id` has a valid graph node; every `progressionOptions` / `regressionOptions` ID exists in registry.

---

## Validation Rules

- `difficulty`, `movementComplexity`, `skillRequirement` ∈ 1–5
- `fatigueCost`, `recoveryCost`, `transferScore` ∈ 0–100
- `progressionOptions` and `regressionOptions` must reference valid exercise IDs
- `blueprintCompatibility` must be non-empty for production exercises
- `painModifiers` never override `contraindications` — contraindications win
