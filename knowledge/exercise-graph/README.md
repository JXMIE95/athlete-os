# ATHLETE Exercise Knowledge Graph

The **single source of truth** for exercise metadata in ATHLETE OS.

---

## Purpose

Most fitness software stores exercises as flat records. ATHLETE stores exercises as **nodes in a knowledge graph** — tagged, classified, and linked so every engine reasons from the same vocabulary.

The graph answers:

> *What is this exercise, what does it demand, and where does it belong in the coaching pipeline?*

Exercises are **not** workouts. The graph describes **tools** — engines assemble sessions from tools.

---

## Authority Order

1. [docs/ATHLETE_METHOD.md](../../docs/ATHLETE_METHOD.md)
2. [knowledge/engine-rules/](../engine-rules/)
3. [knowledge/movement-library/](../movement-library/)
4. **This folder** — exercise metadata vocabulary and schema
5. [types/exerciseGraph.ts](../../types/exerciseGraph.ts) — TypeScript schema
6. [engine/exerciseGraph.ts](../../engine/exerciseGraph.ts) — resolver and registry
7. [data/exercises/](../../data/exercises/) — exercise definitions (legacy flat fields)

When graph metadata and legacy `Exercise` fields disagree, **graph overrides win** once an exercise is registered in the graph.

---

## Pipeline Position

```
Exercise Knowledge Graph (metadata)
        ↓
Movement Engine (requirement ↔ exercise fit)
        ↓
Exercise Selector (rank tools)
        ↓
Prescription Engine (how to train the tool)
```

Adaptation and Learning engines consume session outcomes — they do not select exercises.

---

## Folder Contents

| File | Purpose |
|------|---------|
| [schema.md](./schema.md) | Complete `ExerciseGraphNode` field reference |
| [movement-tags.md](./movement-tags.md) | Movement pattern and intent vocabulary |
| [athletic-tags.md](./athletic-tags.md) | Athletic quality taxonomy |
| [joint-tags.md](./joint-tags.md) | Joint stress and pain modifier vocabulary |
| [equipment-tags.md](./equipment-tags.md) | Equipment requirements |
| [fatigue-tags.md](./fatigue-tags.md) | Fatigue and recovery cost scales |
| [progression-tags.md](./progression-tags.md) | Progression / regression linking rules |
| [contraindication-tags.md](./contraindication-tags.md) | Contraindication and safety gates |

---

## Design Rules

1. **Every exercise gets one graph node** — `id` matches `Exercise.id`.
2. **Tags are enumerable** — engines filter and score deterministically.
3. **No workout logic** — graph describes properties, not programmes.
4. **Slow migration** — legacy `Exercise` fields resolve into graph nodes automatically until each exercise is hand-tuned.
5. **Safety first** — contraindications and pain modifiers override preference and progression.

---

## Migration Status

| Phase | Status |
|-------|--------|
| Schema + tag vocabulary | Complete |
| TypeScript types | Complete |
| Auto-resolver from legacy `Exercise` | Complete |
| Exercise Selector integration | Complete |
| Prescription Engine integration | Complete |
| Movement Engine integration | Complete |
| Per-exercise graph overrides | Not started |
| Full library population | Not started |

See [schema.md](./schema.md) for step-by-step migration instructions.
