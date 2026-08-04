# Fatigue Tags

Vocabulary for **fatigue cost**, **recovery cost**, and session density.

---

## Fatigue Cost (`fatigueCost`)

0–100 — systemic fatigue from a typical prescribed dose:

| Range | Label | Examples |
|-------|-------|----------|
| 0–30 | Low | mobility, band work |
| 31–50 | Moderate | accessories, bodyweight strength |
| 51–70 | High | compound strength |
| 71–90 | Very high | deadlift, heavy squat |
| 91–100 | Extreme | max effort singles, long metcon |

Maps from legacy `Exercise.fatigueScore`.

---

## Recovery Cost (`recoveryCost`)

0–100 — how much recovery the exercise demands before next quality session:

| Range | Label |
|-------|-------|
| 0–30 | Same-day repeat possible |
| 31–50 | 24h typical |
| 51–70 | 48h for same pattern |
| 71+ | 72h+ for heavy expressions |

Maps from legacy `Exercise.recoveryScore`.

---

## Time Requirement (`timeRequirementMinutes`)

Typical slot duration including rest:

| Category | Default minutes |
|----------|-----------------|
| warmup / mobility | 5–8 |
| power | 8–12 |
| strength | 12–18 |
| accessory | 8–10 |
| conditioning | 10–20 |
| skill | 10–15 |

Inferred from `prescriptionCategory` when not explicitly set.

---

## Engine Usage

| Engine | Field |
|--------|-------|
| Exercise Selector | `fatigueCost`, `recoveryCost` — readiness gating |
| Prescription Engine | `fatigueCost` — volume trimming under amber/red |
| Session Builder | `timeRequirementMinutes` — density fill |
| Training Debt | exposure tracking by cost tier |

---

## Density Work Tag

Exercises with high `fatigueCost` + long `timeRequirementMinutes` contribute to **density** stimulus in Learning/Adaptation profiles.
