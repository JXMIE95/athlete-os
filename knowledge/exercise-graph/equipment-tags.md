# Equipment Tags

Vocabulary for **equipment requirements** and availability matching.

---

## Equipment (`equipment`)

From [types/exercise.ts](../../types/exercise.ts):

| Tag | Notes |
|-----|-------|
| `barbell` | Barbell movements |
| `dumbbell` | DB / uni-lateral tools |
| `kettlebell` | KB swings, goblet, etc. |
| `sled` | Push / pull sled |
| `rings` | Gymnastics rings |
| `cable` | Cable stack |
| `machine` | Pin-loaded machines |
| `medicine_ball` | Ballistic throws |
| `bodyweight` | No external load |
| `box` | Plyo box / step box |
| `bike` | Assault / air bike |
| `ski_erg` | Ski ergometer |
| `none` | No equipment (mobility, breathing) |

---

## Matching Rules

1. Exercise is eligible if **any** listed equipment item is in athlete `equipmentAccess`.
2. `bodyweight` exercises always eligible.
3. Missing equipment → large negative score in Exercise Selector (not hard exclude unless strict mode).
4. Equipment preferences learned by Learning Engine — separate from graph tags.

---

## Blueprint Equipment Constraints

Some blueprints implicitly filter equipment:

| Blueprint | Typical equipment bias |
|-----------|---------------------|
| `athletic-foundation` | bodyweight, dumbbell, kettlebell |
| `strength` | barbell, dumbbell |
| `hyrox` | sled, rower, ski_erg, dumbbell |
| `longevity` | dumbbell, bodyweight, machine |

Stored in `blueprintCompatibility` on each node — not inferred from equipment alone.
