# ATHLETE Movement Library

Internal knowledge base for **how ATHLETE thinks about movement** — before any exercise is selected.

---

## Purpose

Most fitness software asks:

> *What exercise should we do?*

ATHLETE asks:

> *What movement quality does this athlete need today?*

Exercises are **tools**. Movements are **requirements**. The Movement Library defines the layer between training strategy (blueprints) and exercise implementation (search, prescription).

---

## Pipeline Position

```
Blueprint (training strategy)
        ↓
Movement Requirements (what qualities, which patterns, today)
        ↓
Movement Patterns (squat, hinge, jump, sprint…)
        ↓
Exercise Taxonomy (classify tools by pattern, intent, stress, level)
        ↓
Progressions / Regressions (ladders and gates)
        ↓
Exercise Search (find the right tool)
        ↓
Prescription (sets, reps, RPE, tempo)
```

The **Movement Engine** (`engine/movementEngine.ts`) implements this pipeline in code. This folder is the **coaching intelligence** it encodes.

---

## Authority Order

1. [docs/ATHLETE_METHOD.md](../../docs/ATHLETE_METHOD.md)
2. [knowledge/blueprints/](../blueprints/)
3. [knowledge/engine-rules/](../engine-rules/)
4. **This folder**
5. [types/movement.ts](../../types/movement.ts) — TypeScript definitions

---

## Folder Contents

| File | Description |
|------|-------------|
| [movement-patterns.md](./movement-patterns.md) | Canonical patterns — purpose, progressions, joint demands |
| [exercise-taxonomy.md](./exercise-taxonomy.md) | How exercises are classified for search |
| [movement-quality.md](./movement-quality.md) | What "good movement" means; quality gates |
| [athletic-qualities.md](./athletic-qualities.md) | Strength, power, speed, mobility… definitions |
| [progressions.md](./progressions.md) | Pattern progression ladders and prerequisites |
| [regressions.md](./regressions.md) | Intent-preserving regression logic |
| [movement-engine-rules.md](./movement-engine-rules.md) | 75+ implementable Movement Engine rules |

---

## Core Beliefs

1. **Movement before exercise** — pattern and quality first; tool second.
2. **Intent persists** — regressions swap tools, not purpose.
3. **Quality gates progression** — load and complexity follow competence.
4. **Pain preserves intent** — adapt stress, keep the lesson.
5. **Readiness modulates expression** — same blueprint, different movement level.
6. **Athletic transfer is the filter** — gym movement must earn its place.

---

## Relationship to Exercise Library

The exercise library (`data/exerciseLibrary`) tags each exercise with `movementPattern`, `difficulty`, `jointStress`, and progression/regression chains. The Movement Library defines **what those tags mean** and **how the engine uses them**.

Legacy patterns in the exercise library:

| Legacy tag | Canonical family |
|------------|------------------|
| `core` | `brace` / trunk stability |
| `mobility` | `locomotion` / prep-mobility |

See `canonicalPattern()` in `types/movement.ts`.

---

## Implementation Status

| Component | Status |
|-----------|--------|
| Knowledge library | Complete |
| `types/movement.ts` | Complete |
| `engine/movementEngine.ts` | v1 — requirements, quality, progression/regression, ranking |
| Exercise search integration | Partial — movement priorities in session `reasons[]` |
| Movement assessment UI | Future |
| Full requirement → search bridge | Future |

---

*Do not store workouts in this folder. Movement intelligence only.*
