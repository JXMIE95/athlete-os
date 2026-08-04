# Athletic Tags

Vocabulary for **training effects** — what athletic quality an exercise develops.

---

## Athletic Quality (`primaryAthleticQuality` / `secondaryAthleticQualities`)

From [types/movement.ts](../../types/movement.ts) `AthleticQuality`:

| Quality | Graph use |
|---------|-----------|
| `strength` | Force production |
| `power` | Rate of force development |
| `speed` | Max velocity |
| `elasticity` | Stretch-shorten cycle |
| `acceleration` | First-step / drive |
| `deceleration` | Braking capacity |
| `change_of_direction` | COD |
| `mobility` | ROM / tissue capacity |
| `stability` | Joint / trunk control |
| `balance` | Single-leg / equilibrium |
| `coordination` | Multi-joint timing |
| `endurance` | Aerobic / sustained work |
| `work_capacity` | Repeatable output under fatigue |
| `robustness` | Tissue tolerance |
| `skill` | Technical mastery |
| `longevity` | Sustainable lifelong training |

---

## Legacy Goal → Quality Map

Used by `resolveExerciseGraph()`:

| `Exercise.primaryGoal` | `primaryAthleticQuality` |
|------------------------|--------------------------|
| `strength` | `strength` |
| `power` | `power` |
| `hypertrophy` | `strength` |
| `conditioning` | `endurance` |
| `mobility` | `mobility` |
| `skill` | `skill` |
| `tendon_capacity` | `robustness` |

Secondary qualities inferred from `movementPattern` and `prescriptionCategory`.

---

## Transfer Score (`transferScore`)

0–100 scale:

| Range | Meaning |
|-------|---------|
| 80–100 | High athletic transfer (squat, sprint, pull-up) |
| 50–79 | Moderate transfer |
| 20–49 | Support / accessory |
| 0–19 | Isolation / prep only |

Engines boost high-transfer exercises for advanced athletes with green readiness.
