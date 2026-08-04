# ATHLETE Master Exercise Database

> Definitive performance exercise library for all coaching engines.

**Total exercises:** 720  
**Generated:** 2026-07-10  
**Build:** `npx tsx scripts/build-exercise-database.ts`

---

## Category Breakdown

| Database Category | Count |
|-------------------|-------|
| movement_prep | 157 |
| lower_body | 108 |
| upper_body | 104 |
| power | 102 |
| speed | 75 |
| conditioning | 71 |
| core | 66 |
| recovery | 37 |

---

## Movement Pattern Coverage

| Pattern | Count |
|---------|-------|
| mobility | 137 |
| locomotion | 110 |
| hinge | 75 |
| squat | 60 |
| push | 57 |
| pull | 43 |
| jump | 29 |
| sprint | 25 |
| carry | 24 |
| throw | 23 |
| change_direction | 22 |
| rotate | 20 |
| lunge | 18 |
| core | 18 |
| anti_extension | 12 |
| breathe | 9 |
| step | 8 |
| anti_lateral_flexion | 7 |
| anti_rotate | 7 |
| brace | 6 |
| decelerate | 5 |
| land | 5 |

---

## Blueprint Coverage

| Blueprint | Exercises |
|-----------|-----------|
| hybrid | 720 |
| performance | 720 |
| running | 720 |
| athletic-foundation | 649 |
| strength | 649 |
| longevity | 543 |
| hyrox | 349 |
| fat-loss | 344 |
| hypertrophy | 278 |
| return-to-sport | 199 |

---

## Sports Coverage

| Sport Tag | Exercises |
|-----------|-----------|
| general | 720 |
| field | 390 |
| running | 306 |
| team | 287 |
| court | 116 |
| olympic | 101 |
| hyrox | 69 |
| combat | 15 |

---

## Movement Graph

| Link type | Count |
|-----------|-------|
| Progressions | 767 |
| Regressions | 766 |
| Alternatives | 1231 |
| Prerequisites | 968 |

---

## Movement Trees

Complete progression ladders in `data/exercises/trees/movementTrees.ts`:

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

✅ **PASSED**

Errors: 0  
Warnings: 0

---

## Architecture

```
data/exercises/
  entries/{category}/{id}.ts   # One file per exercise (MasterExercise)
  trees/movementTrees.ts       # Progression ladders
  _masterBuilder.ts            # defineMaster() + legacy bridge
  validateDatabase.ts          # CI validation
  index.ts                     # AUTO-GENERATED registry
```

Each `MasterExercise` includes: identity, movement, athletic qualities, programming, body stress, recovery cost, blueprint/sport compatibility, coaching content, safety modifiers, and movement graph links (progressions, regressions, alternatives, prerequisites).

Legacy `Exercise` type consumed by engines via `mastersToExerciseRecord()`.

---

## Philosophy

- Quality over quantity — no bodybuilding fluff
- Every exercise has a purpose
- No dead ends — full progression graph
- ATG + FBB + Hunter + Olympic + Sprint synthesis
