# Movement Tags

Vocabulary for classifying exercises by **how the body moves**, not which muscles work.

---

## Movement Pattern (`movementPattern`)

Canonical values from [types/movement.ts](../../types/movement.ts):

| Pattern | Description |
|---------|-------------|
| `squat` | Bilateral knee-dominant flexion |
| `hinge` | Hip-dominant flexion / extension |
| `lunge` | Split-stance / unilateral lower |
| `step` | Step-up, step-down patterns |
| `push` | Upper press |
| `pull` | Upper pull |
| `carry` | Loaded locomotion |
| `rotate` | Dynamic rotation |
| `anti_rotate` | Resist rotation |
| `anti_extension` | Resist extension |
| `anti_lateral_flexion` | Resist lateral flexion |
| `jump` | Takeoff / elastic |
| `land` | Landing mechanics |
| `sprint` | Acceleration / max velocity |
| `decelerate` | Braking |
| `change_direction` | COD |
| `throw` | Ballistic upper |
| `crawl` | Contralateral locomotion |
| `brace` | Trunk stiffness |
| `breathe` | Breath-led control |
| `locomotion` | Cyclical locomotion |
| `core` | Legacy → maps to `brace` |
| `mobility` | Tissue / ROM prep |

Use `canonicalPattern()` in engines for legacy alias resolution.

---

## Movement Intent (`movementIntent`)

Training intents from [types/intent.ts](../../types/intent.ts):

| Intent | Typical patterns |
|--------|------------------|
| `develop_lower_force` | squat, hinge, lunge |
| `develop_upper_force` | push, pull |
| `develop_power` | jump, throw, sprint |
| `develop_capacity` | locomotion, carry |
| `improve_mobility` | mobility, breathe |
| `improve_skill` | sprint, jump, crawl |
| `build_muscle` | squat, hinge, push, pull |
| `restore_recovery` | mobility, breathe |

An exercise may carry **multiple intents** — primary selection uses best match to mission.

---

## Movement Complexity (`movementComplexity`)

| Level | Meaning |
|-------|---------|
| 1 | Stable, low coordination |
| 2 | Basic technique |
| 3 | Moderate technique under load |
| 4 | High skill demand |
| 5 | Advanced expression / competition |

Distinct from `difficulty` (overall challenge including load and fatigue).

---

## Skill Requirement (`skillRequirement`)

| Level | Meaning |
|-------|---------|
| 1 | No timing requirement |
| 2 | Basic timing |
| 3 | Moderate coordination |
| 4 | Athletic skill |
| 5 | Elite skill (OLY, sprint mechanics) |

Fresh-required power slots should prefer `skillRequirement` ≤ athlete progression cap.
