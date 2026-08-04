# ATHLETE Master Exercise Database — Quality Audit Report

**Generated:** 2026-07-10  
**Audit script:** `scripts/audit-exercise-database.ts`  
**Validation score:** 100/100  
**Status:** ✅ PRODUCTION READY

---

## Executive Summary

| Metric | Value |
|--------|-------|
| **Total exercises** | 720 |
| **Errors** | 0 |
| **Warnings** | 0 |
| **Avg progression depth** | 3.01 |
| **Avg regression depth** | 5.27 |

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

## Movement Pattern Breakdown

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

## Sport Coverage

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

## Graph Connectivity

| Link type | Count |
|-----------|-------|
| Progressions | 767 |
| Regressions | 766 |
| Alternatives | 1231 |
| Prerequisites | 968 |

---

## Movement Ladder Audit

Every core movement pattern uses a chained progression tree in `data/exercises/trees/movementTrees.ts`.

| Ladder | Levels | In Database | Missing Nodes |
|--------|--------|-------------|---------------|
| Squat | 16 | 16 | 0 |
| Hinge | 16 | 16 | 0 |
| Push | 16 | 16 | 0 |
| Pull | 15 | 15 | 0 |
| Sprint | 12 | 12 | 0 |
| Jump | 12 | 12 | 0 |
| Olympic Lifts | 12 | 12 | 0 |
| Carry | 10 | 10 | 0 |
| Core | 15 | 15 | 0 |
| Core | 6 | 6 | 0 |
| Core | 6 | 6 | 0 |
| Core | 6 | 6 | 0 |
| Core | 6 | 6 | 0 |

### Ladder Structure (Beginner → Elite)

| Pattern | Beginner | Intermediate | Advanced | Athletic | Power | Elite |
|---------|----------|--------------|----------|----------|-------|-------|
| Squat | sit-to-stand | goblet-squat | front-squat | atg-split-squat | paused-squat | cyclist-squat |
| Hinge | hip-hinge-dowel | romanian-deadlift | conventional-deadlift | single-leg-rdl | good-morning | nordic-curl |
| Push | wall-push-up | push-up | bench-press | overhead-press | push-press | handstand-push-up |
| Pull | inverted-row | pull-up | barbell-row | weighted-pull-up | muscle-up | rope-climb |
| Carry | rack-march | farmer-carry | front-rack-carry | overhead-carry | yoke-carry | overhead-yoke-walk |
| Core | dead-bug | plank | pallof-press | ab-wheel-rollout | stir-the-pot | dragon-flag |
| Sprint | march-skip | a-skip | acceleration-sprint | 10m-sprint | 30m-sprint | flying-sprint |
| Jump | pogo-hop | squat-jump | box-jump | depth-jump | bounds | continuous-hurdle-hop |
| Olympic | hang-power-position | hang-clean | power-clean | hang-snatch | squat-clean | squat-snatch |

**Mobility / Conditioning / Robustness / Recovery** are covered across movement_prep (157), conditioning (71), and recovery (37) categories with dedicated batch catalogs (Batches 1 & 4).

---

## Field Compliance

| Requirement | Pass | Fail |
|-------------|------|------|
| Progression | 720 | 0 |
| Regression | 720 | 0 |
| Alternative | 720 | 0 |
| Prerequisite | 720 | 0 |
| Blueprint | 720 | 0 |
| Sport | 720 | 0 |
| Athletic quality | 720 | 0 |
| Joint stress | 720 | 0 |
| Coaching cues | 720 | 0 |
| Common mistakes | 720 | 0 |
| Contraindications | 720 | 0 |
| Fatigue cost | 720 | 0 |
| Recovery cost | 720 | 0 |
| Transfer score | 720 | 0 |

---

## Batch Catalog Summary

| Batch | Focus | Exercises |
|-------|-------|-----------|
| Batch 1 | Movement prep & recovery | 120 |
| Batch 2 | Strength & upper body | 150 |
| Batch 3 | Power, speed & agility | 113 |
| Batch 4 | Core, conditioning & robustness | 110 |
| **Authoritative overrides** | | **493** |
| **Total database** | | **720** |

---

## Missing Tree Exercises

_None — all movement tree nodes are materialized._

---

## Errors (0)

_None._


---

## Warnings (0)

_None._


---

## Recommended Future Additions

- conditioning-circuit-base — beginner conditioning entry
- recovery-breath-reset — nervous system recovery ladder entry

---

## Rebuild

```bash
npx tsx scripts/audit-exercise-database.ts
npx tsx scripts/build-exercise-database.ts
npm run build
```
