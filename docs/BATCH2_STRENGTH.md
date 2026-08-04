# ATHLETE Batch 2 — Strength & Upper Body

**Exercises:** 150  
**Generated:** 2026-07-10  
**Source:** `scripts/batch2-strength-catalog.ts`  
**Authoring:** `data/exercises/batches/batch2/authoring.ts`

---

## Category Breakdown

| Subcategory | Count |
|-------------|-------|
| Push | 20 |
| Pull | 20 |
| Back Squat | 9 |
| Deadlift | 8 |
| Split Squat | 7 |
| Lunge | 7 |
| Romanian Deadlift | 7 |
| Front Squat | 6 |
| Single Leg | 6 |
| Hip Thrust | 6 |
| Shoulders | 6 |
| Squat | 5 |
| Goblet | 5 |
| ATG Split Squat | 5 |
| Step Up | 5 |
| Grip | 5 |
| Rotator Cuff | 5 |
| Good Morning | 4 |
| Nordic | 4 |
| Neck | 4 |
| Glute Bridge | 3 |
| Trap Bar | 3 |

---

## Graph Connectivity (Batch 2)

| Link type | Count |
|-----------|-------|
| Progressions | 150 |
| Regressions | 150 |
| Alternatives | 300 |
| Prerequisites | 150 |

Every Batch 2 exercise includes regression ladder, progression ladder, alternatives, prerequisites, pain substitutions, and equipment substitutions.

---

## Build

```bash
node scripts/_gen-batch2.mjs
npx tsx scripts/build-exercise-database.ts
```

Batch 2 overrides existing IDs in the master merge (authoritative strength content).
