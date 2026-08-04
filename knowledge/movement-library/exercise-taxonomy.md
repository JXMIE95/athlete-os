# Exercise Taxonomy

> How ATHLETE classifies every exercise in the library — and how classification drives Exercise Search.

Internal reference. Every curated exercise must carry complete taxonomy metadata. Incomplete metadata excludes an exercise from primary slot selection.

---

## Purpose

Exercise Search does not browse a catalogue. It **filters, ranks, and selects tools** that satisfy a movement requirement under today's constraints.

The taxonomy answers:

1. What pattern does this tool serve?
2. What training intent does it develop?
3. What qualities does it build?
4. What does it cost the athlete today and tomorrow?
5. What rung is it on the progression ladder?
6. Where does it step back to when reality demands regression?

Without taxonomy, search devolves into popularity and novelty. With taxonomy, search becomes **coaching intelligence**.

---

## Taxonomy Dimensions

### 1. Movement Pattern

**Field:** `movementPattern`  
**Values:** Canonical patterns from [movement-patterns.md](./movement-patterns.md) — `squat`, `hinge`, `lunge`, `step`, `push`, `pull`, `carry`, `rotate`, `anti_rotate`, `anti_extension`, `anti_lateral_flexion`, `jump`, `land`, `sprint`, `decelerate`, `change_direction`, `throw`, `crawl`, `brace`, `breathe`, `locomotion`. Legacy tags `core` → `brace`, `mobility` → `locomotion`.

**Rule:** Hard filter in search. Pattern mismatch excludes the exercise unless fallback relaxation triggers (see Regression Rules RG-021).

**Search behaviour:** `findExercises` requires `movementPattern` match before intent or difficulty ranking (ES-001).

---

### 2. Training Intent

**Field:** `intents[]`  
**Values:** Training intents from `types/intent.ts` — e.g. `develop_lower_force`, `develop_upper_force`, `develop_power`, `develop_capacity`, `improve_mobility`, `restore_recovery`, `tendon_capacity`.

**Rule:** Exercise must include the slot's required intent. Intent relaxation is **first fallback step** — never skipped before pattern.

**Search behaviour:** Filter `exercise.intents.includes(criteria.intent)` (ES-002). When relaxed, engine logs reason in `selectionReason`.

---

### 3. Primary Athletic Quality

**Field:** `primaryGoal` (maps to dominant quality)  
**Values:** Strength, power, mobility, tendon_capacity, hypertrophy (secondary to capability), skill, conditioning.

**Rule:** Primary quality must align with mission. Power slots reject strength-primary tools unless fallback exhausts options.

**Search behaviour:** Optional hard filter when `primaryGoal` in criteria (ES-016). Power blueprint filters `category === "power"` OR `primaryGoal === "power"` (ES-010).

---

### 4. Secondary Athletic Qualities

**Field:** Derived from `intents`, `category`, `movementPattern`, and coaching metadata  
**Values:** Any `AthleticQuality` from `types/movement.ts`.

**Rule:** Secondary qualities inform tie-breaking and training debt surfacing — not primary filter.

**Search behaviour:** When multiple exercises pass filters, rank higher those addressing under-served qualities from `trainingDebt` (future scoring layer).

---

### 5. Equipment

**Field:** `equipment[]`  
**Values:** `bodyweight`, `dumbbell`, `barbell`, `kettlebell`, `cable`, `band`, `medicine_ball`, `sled`, `trap_bar`, `landmine`, `rings`, `box`, `bench`, etc.

**Rule:** Athlete must have **full overlap** — partial equipment does not qualify (ES-005). Missing equipment triggers equipment regression (RG-017), not slot deletion.

**Search behaviour:** Hard filter on `availableEquipment`. Alternatives search same pattern + intent with available equipment (ES-020).

---

### 6. Skill Demand

**Field:** `difficulty` (1–5, maps to `ProgressionLevel`)  
**Values:** 1 = entry regression · 5 = advanced expression

**Rule:** Default search sorts ascending difficulty — lowest passing filter wins (ES-033, ES-004). Never auto-select highest difficulty. Skill demand must not exceed athlete's assessed progression level (GATE Q7).

**Search behaviour:** `maxDifficulty` cap from readiness, training age, and pain. Beginners capped at 3 (RG-029). Red readiness caps power/skill at 2 (GATE Q5).

---

### 7. Joint Stress

**Field:** `jointStress` per joint — `low` | `moderate` | `high`  
**Joints:** `shoulder`, `hip`, `lowerBack`, `knee`, `ankle`

**Rule:** Any joint exceeding `maxJointStress` ceiling excludes exercise (ES-003). Pain elevates effective stress — engine lowers ceiling before search.

**Search behaviour:** Under pain ≥ 4, rank higher joint-friendly variants: landmine, goblet, trap bar, neutral grip, bodyweight (ES-021).

---

### 8. Fatigue Cost

**Field:** `fatigueScore` (0–100, session-local cost)  
**Meaning:** How much this exercise degrades same-session and next-day quality.

**Rule:** High fatigue exercises do not fill filler slots on amber readiness (ES-012). Green filler prefers `fatigueScore <= 40` (ES-039). Primary intent slots may use higher fatigue when fresh and mission demands.

**Search behaviour:** Tie-break toward lower fatigue when difficulty and intent equal. Power primary accepts higher fatigue only in fresh early slots.

---

### 9. Recovery Cost

**Field:** `recoveryScore` (0–100, inter-session cost)  
**Meaning:** Tissue and CNS recovery demand before repeat exposure at same intensity.

**Rule:** High recovery cost exercises defer when readiness is amber/red or when same pattern was heavily loaded within recovery window.

**Search behaviour:** Tie-break toward higher `recoveryScore` (lower recovery cost) among equal candidates on accessory and filler slots (ES-008 partial).

---

### 10. Progression Level

**Field:** `difficulty` + position in `progressionOptions[]` chain  
**Meaning:** Rung on pattern-specific ladder — see [progressions.md](./progressions.md).

**Rule:** Advance only when quality gates pass for 2+ stable sessions. One difficulty increment max per progression event (PR-019).

**Search behaviour:** When PR-015 triggers, prefer `progressionOptions[0]` with same pattern, intent, and equipment (ES-006 future).

---

### 11. Regression Options

**Field:** `regressionOptions[]` — ordered exercise IDs  
**Meaning:** Deterministic step-back chain preserving intent.

**Rule:** Every primary-slot exercise must have ≥ 1 regression option (ES-007). Regression selects `regressionOptions[0]` first (RG-006), then `[1]`, then difficulty − 1 search (RG-007).

**Search behaviour:** Pain, quality failure, and red readiness trigger regression chain before pattern abandonment (RG-016).

---

### 12. Contraindications

**Field:** `contraindications[]`  
**Values:** `knee`, `hip`, `shoulder`, `lower_back`, `ankle`, `elbow`, `wrist`, `hamstring`, etc.

**Rule:** Hard exclude when athlete pain area intersects contraindication (ES-013). Contraindication relaxation is **last resort** for required slots (RG-022) — never for optional filler.

**Search behaviour:** `excludeContraindications` from pain check-in and injury history.

---

### 13. Transfer Value

**Field:** Coaching metadata — compound vs isolation, unilateral bias, velocity capability, life/sport relevance  
**Values:** `high` | `moderate` | `low` (implicit in ranking, future explicit field)

**Rule:** Curated library prioritises high transfer. Isolation earns place only for robustness, weak-link correction, or injury adaptation — not as primary architecture.

**Search behaviour:** Tie-break toward compound, unilateral, and multi-joint tools for force and power missions (ES-008). Popularity never ranks (ES-030).

---

## Taxonomy Record — Required Fields

Every exercise in `data/exercises/` must include:

| Field | Required | Search use |
|-------|----------|--------------|
| `id`, `name` | Yes | Identity |
| `movementPattern` | Yes | Hard filter |
| `intents` | Yes | Hard filter |
| `category` | Yes | Blueprint slot filter |
| `equipment` | Yes | Hard filter |
| `difficulty` | Yes | Skill cap, sort |
| `jointStress` | Yes | Ceiling filter |
| `contraindications` | Yes | Exclude filter |
| `regressionOptions` | Yes | Regression chain |
| `progressionOptions` | Yes | Progression chain |
| `fatigueScore` | Yes | Filler, amber cap |
| `recoveryScore` | Yes | Tie-break, spacing |
| `coachingCues` | Yes | Prescription layer |
| `primaryGoal` | Yes | Mission alignment |
| `alternatives` | Recommended | Equipment swap |

Missing any required field → exercise ineligible for primary slots (ES-019).

---

## How Taxonomy Drives Exercise Search

### Search Pipeline

```
Movement Requirement (from blueprint + readiness)
        ↓
Build SearchCriteria {
  movementPattern, intent, category?,
  availableEquipment, maxDifficulty,
  maxJointStress, excludeContraindications,
  primaryGoal?
}
        ↓
Hard filters (pattern → intent → equipment → contraindications → joint stress)
        ↓
Sort (difficulty ASC → fatigue ASC on filler → transfer tie-break)
        ↓
Select top candidate
        ↓
If no match → controlled fallback relaxation (RG-021)
```

### Fallback Relaxation Order

When no exercise matches strict criteria, `findExerciseWithFallback` relaxes in **fixed order** — never random:

1. **Intent** — accept adjacent intent in same quality family
2. **Category** — e.g. strength ↔ accessory if pattern preserved
3. **Contraindications** — never for required primary slots
4. **Joint stress** — raise ceiling one tier only with pain clearance
5. **Difficulty** — allow +1 only when progression explicitly triggered
6. **Movement-only** — pattern match, any intent (logged warning)

Every relaxation appends to `reasons[]` for explainability (RG-027, ES-040).

---

### Ranking Priority Summary

| Priority | Criterion | Rule ID |
|----------|-----------|---------|
| 1 | Movement pattern match | ES-001 |
| 2 | Training intent match | ES-002 |
| 3 | Equipment available | ES-005 |
| 4 | Contraindication exclude | ES-013 |
| 5 | Joint stress ceiling | ES-003 |
| 6 | Skill/difficulty ascending | ES-004, ES-033 |
| 7 | Regression chain exists | ES-007 |
| 8 | Fatigue/recovery cost | ES-012 |
| 9 | Athletic transfer tie-break | ES-008 |
| 10 | Never popularity | ES-030 |

---

### Context Modifiers

Search criteria are **not static**. The same slot modifies taxonomy weights based on:

| Input | Taxonomy effect |
|-------|-----------------|
| `readiness.green` | Full difficulty range; power allowed fresh |
| `readiness.amber` | `maxDifficulty` − 1; fatigue cap on filler; tempo regression |
| `readiness.red` | `maxDifficulty` ≤ 2; power → skill/mobility regression; volume MEV |
| `pain.severity ≥ 4` | Joint stress ceiling lowered; joint-friendly rank boost |
| `trainingAge.beginner` | `maxDifficulty` ≤ 3 |
| `trainingDebt` | Boost exercises addressing under-served quality |
| `availableMinutes` low | Prefer lower fatigue, shorter setup equipment |
| Missing equipment | Equipment regression before intent drop |

---

### Example Search Scenarios

**Scenario A — Lower force, green readiness, barbell available**

```
Criteria: pattern=squat, intent=develop_lower_force, maxDifficulty=4
Filter: squat family → develop_lower_force → barbell/dumbbell/kb
Rank: difficulty ASC → prefer front/back squat over jump squat (category)
Select: lowest difficulty meeting athlete progression level
```

**Scenario B — Power slot, amber readiness, knee pain 4/10**

```
Criteria: pattern=jump, intent=develop_power, maxJointStress.knee=low
Filter: jump → develop_power → knee low only
Rank: pogo, snap-down before box jump
Regression ready: box jump → snap-down → pogo chain
Reason: "Reduced elastic amplitude — knee stress limit today"
```

**Scenario C — Throw slot, no medicine ball**

```
Criteria: pattern=throw, intent=develop_power
Equipment miss → RG-013
Fallback: pattern=rotate, landmine/cable chop, develop_power
Intent preserved; pattern family shifted; reason logged
```

**Scenario D — Primary squat, shoulder pain, red readiness**

```
Criteria: pattern=squat, intent=develop_lower_force, maxDifficulty=2
Filter: goblet, bodyweight squat, box squat
Exclude: back squat (may exceed difficulty or joint stress)
Volume: MEV; no progression
```

---

## Taxonomy and Alternatives

`exerciseAlternative.ts` uses taxonomy for user-requested swaps:

- Same `intents` overlap required (RG-024, ES-032)
- Same or lower `jointStress` on affected joints
- Same `movementPattern` preferred
- `difficulty` ≤ current unless progression explicitly requested

Alternatives are not random substitutes — they are **same-lesson, different-tool** selections.

---

## Taxonomy Maintenance

### Adding an Exercise

An exercise earns library entry only if (ES-038):

1. Develops measurable capability, robustness, or specific athletic intent
2. Carries complete taxonomy metadata
3. Has justified place in a progression/regression chain
4. Maps to a canonical movement pattern
5. Passes transfer value filter — not trend-based

### Rejecting an Exercise

Reject when:

- No pattern mapping
- No regression path
- Duplicate of existing tool with no distinct taxonomy
- Bodybuilding isolation without robustness or weak-link justification
- Popularity is the only argument

Target library size: 200–300 curated exercises (ES-031). Curation over catalogue size.

---

## Relationship to Other Documents

| Document | Role |
|----------|------|
| [movement-patterns.md](./movement-patterns.md) | Defines pattern dimension |
| [athletic-qualities.md](./athletic-qualities.md) | Defines quality dimensions |
| [progressions.md](./progressions.md) | Defines progression level and chains |
| [regressions.md](./regressions.md) | Defines regression selection logic |
| [movement-quality.md](./movement-quality.md) | Defines gates that cap difficulty |
| `engine/exerciseSearch.ts` | Implements search |
| `types/exercise.ts` | Type definitions |

---

*Internal document. Taxonomy is the bridge between movement requirements and exercise implementation.*
