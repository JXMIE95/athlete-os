# Movement Quality

> What "good movement" means in ATHLETE — and when the engine must stop, regress, or hold progression.

---

## Definition

Good movement is **repeatable, pain-free expression of a pattern** with control through full usable range, at the prescribed tempo and intent, in a stable position.

Quality is not aesthetic perfection on camera. It is **coaching-standard competence** — the athlete could reproduce the next rep identically.

---

## Quality Dimensions

| Dimension | Meaning | Engine signal |
|-----------|---------|---------------|
| **Range of motion** | Usable, active range for today's pattern | ROM meets pattern minimum; no compensation |
| **Control** | Eccentric and concentric ownership | No free-fall; no bounce out of bottom |
| **Tempo** | Prescribed speed honoured | Eccentric count within tolerance |
| **Position** | Joint stacking and alignment | Spine neutral; knee/hip/shoulder track |
| **Balance** | Centre of mass over base | No excessive wobble; single-leg competence |
| **Coordination** | Limbs and trunk timed correctly | Contralateral patterns synced |
| **Stability** | Trunk and joint control under load | No collapse; scapular/hip control |
| **Rhythm** | Smooth rep-to-rep timing | No rush; no stutter |
| **Intent** | Correct force or velocity expression | Grind vs explode matches prescription |
| **Pain-free** | No pain above threshold during or after | Severity ≤ 3/10 in target area |
| **Repeatability** | Rep N matches rep 1 | Last rep same standard as first |

Scores are **0–10** per dimension in `MovementAssessment.quality`.

---

## Quality Gates

Gates are **hard stops** for progression. Failure triggers regression or load reduction — not ignored reps.

### GATE Q1 — Pain threshold

```
IF movement pain > 3/10 in involved joint or pattern
THEN regress (preserve intent)
PRIORITY: Critical
```

Pain 1–3 may continue with monitoring and reduced stress. Pain > 3 → regression path.

### GATE Q2 — Eccentric control

```
IF athlete cannot control eccentric phase
THEN reduce load OR lengthen tempo OR regress variation
PRIORITY: Critical
```

Free-falling into bottom position fails this gate.

### GATE Q3 — Position loss

```
IF athlete loses position (spine, knee valgus, shoulder shrug, etc.)
THEN lower complexity OR reduce load
PRIORITY: Critical
```

### GATE Q4 — Repeatability

```
IF movement is not repeatable (last rep ≠ first rep quality)
THEN do not progress; reduce volume or load
PRIORITY: Critical
```

### GATE Q5 — Readiness

```
IF readiness = red AND pattern is high skill or high impact
THEN cap progression level at 2; defer power/speed max
PRIORITY: High
```

### GATE Q6 — Joint capacity

```
IF joint standard not met for pattern
THEN regress to capacity-appropriate variation
PRIORITY: High
```

### GATE Q7 — Skill demand

```
IF skill demand exceeds athlete progression level
THEN select lower rung on progression ladder
PRIORITY: High
```

---

## Quality → Prescription Interaction

| Quality state | Prescription action |
|---------------|---------------------|
| All gates pass, stable 2+ sessions | Eligible for progression |
| Eccentric fail | Tempo prescription lengthened; load −5–10% |
| Position fail | Complexity −1 level on ladder |
| Repeatability fail | Sets −1; same load |
| Pain 4–7 | Regression + activation prep |
| Pain 8+ | Return to sport pathway |
| Red readiness | Volume MEV; no power max |

---

## Coaching Voice

The engine should explain quality decisions:

- *"Eccentric control wasn't there — same intent, lighter load."*
- *"Last reps broke down — we're holding this level until every rep matches."*
- *"Pain above threshold — swapped to lower joint stress, same movement lesson."*

---

## Implementation

| Gate | `MovementGateId` | Module |
|------|------------------|--------|
| Pain | `pain_threshold` | `movementEngine.ts` → `evaluateMovementQuality` |
| Eccentric | `eccentric_control` | `movementEngine.ts` |
| Position | `position_loss` | `movementEngine.ts` |
| Repeatability | `repeatability` | `movementEngine.ts` |
| Readiness | `readiness` | `shouldRegressMovement` |
| Joint capacity | `joint_capacity` | Future assessment store |
| Skill | `skill_demand` | Exercise `difficulty` cap |

---

*See [movement-engine-rules.md](./movement-engine-rules.md) for full rule set.*
