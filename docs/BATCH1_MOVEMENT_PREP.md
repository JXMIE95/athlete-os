# ATHLETE Batch 1 — Movement Prep & Recovery

**Exercises:** 120  
**Generated:** 2026-07-10  
**Source:** `scripts/batch1-movement-prep-catalog.ts`  
**Authoring:** `data/exercises/batches/batch1/authoring.ts`

---

## Category Breakdown

| Subcategory | Count |
|-------------|-------|
| Hip Mobility | 12 |
| Soft Tissue | 10 |
| Activation | 10 |
| Dynamic Warm-up | 10 |
| Foot & Ankle | 10 |
| Thoracic Mobility | 10 |
| Shoulder Mobility | 10 |
| Breathing | 8 |
| Mobility | 8 |
| Joint Preparation | 8 |
| Recovery | 8 |
| Neck | 6 |
| Wrist | 6 |
| Reset Drills | 4 |

---

## Graph Connectivity (Batch 1)

| Link type | Count |
|-----------|-------|
| Progressions | 120 |
| Regressions | 120 |
| Alternatives | 240 |
| Prerequisites | 120 |

Every Batch 1 exercise includes:
- Complete `MasterExercise` definition
- 1+ progression, 1+ regression, 2+ alternatives
- Prerequisites, pain substitutions, equipment substitutions
- Coaching cues, common mistakes, contraindications, joint stress

---

## Build

```bash
node scripts/_gen-batch1.mjs   # regenerate catalog from specs
npx tsx scripts/build-exercise-database.ts
```

Batch 1 overrides existing IDs in the master merge (authoritative prep content).
