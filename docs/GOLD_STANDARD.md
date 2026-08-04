# Gold Standard Sprint

Depth-over-breadth upgrade: 100 ranked exercises get rich coaching, engine priority, and transfer recalibration. No new exercises added.

## Tiers

| Tier | Count | Engine bias | Coaching |
|------|-------|-------------|----------|
| `gold` | 100 | +35 selection score | Pattern or hand-authored setup/execution + assessment protocol |
| `standard` | ~600 | neutral | Template coaching |
| `extended` | 20 | −40 selection score | Niche drills, exotic ergs, ladder work |

## Top 10 (by programming frequency)

1. `movement-prep` — session entry screen
2. `hip-hinge-dowel` — hinge pattern before load
3. `glute-bridge` — hip activation
4. `dead-bug` — core anti-extension screen
5. `plank` — bracing baseline
6. `goblet-squat` — primary squat teacher
7. `bodyweight-squat` — pattern ownership
8. `romanian-deadlift` — primary hinge
9. `push-up` — upper push baseline
10. `inverted-row` — horizontal pull baseline

Full ranked list: `data/exercises/goldStandard/ids.ts`

## Engine wiring

- `engine/exerciseSelector.ts` — gold +35 / extended −40 in `scoreExercise()`
- `engine/exerciseGraph.ts` — passes `coachingTier` and master `transferScore` through graph nodes
- Speed/locomotion transfer baseline lowered from 88 → 72 (non-gold exercises)

## Onboarding

`completeOnboarding()` now returns `starterProgram` — 4-day gold-standard first week with equipment/injury-aware substitutions (e.g. bike-zone2 instead of zone2-run).

## Movement trees (new)

Four 6-level ladders in `data/exercises/trees/movementTrees.ts`:

- **Mobility** — cat-cow → couch-stretch-prep
- **Conditioning** — recovery-walk → sled-push-conditioning
- **Robustness** — tibialis-raise → copenhagen-plank
- **Recovery** — box-breathing → cat-cow

## Taxonomy patches (no new exercises)

- `decelerate` pattern on COD/landing drills
- `combat` + `court` sport tags on agility work
- `work_capacity` / `balance` primary qualities on conditioning and balance exercises

## Rebuild

```bash
npx tsx scripts/build-exercise-database.ts
npx tsx scripts/audit-exercise-database.ts
npm run build
```
