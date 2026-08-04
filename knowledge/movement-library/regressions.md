# Regressions

> How ATHLETE steps back without stepping away — intent-preserving regression logic for every constraint.

Internal reference. Regression is progress when it protects trajectory. The mission survives; the method flexes.

---

## Regression Philosophy

When an exercise is not appropriate today, the engine does not delete the slot. It asks:

1. **What was the intent?** (training mission — force, power, mobility, capacity)
2. **What movement pattern?** (squat, hinge, jump, etc.)
3. **What joint stress must be reduced?** (pain, readiness, capacity limits)
4. **What equipment is available?** (constraints, not excuses)
5. **What simpler version maintains the training effect?** (regression chain)

**Replace, don't delete** (RG-005). The athlete still trains. Pain is information — we adapt instead of skipping (RG-020).

---

## Regression Decision Order

When any adaptation is required, apply in **fixed order** (RG-016):

```
1. Reduce sets (volume)
2. Reduce load
3. Reduce ROM
4. Reduce tempo speed / add pause (increase control)
5. Swap exercise — regressionOptions[0]
6. Reduce difficulty (maxDifficulty − 1)
7. Change tool within pattern (equipment regression)
8. Change pattern while preserving intent (last resort)
9. Change intent (fallback relaxation only — logged)
```

Never jump to pattern abandonment when volume or load reduction would preserve the lesson.

---

## Regression Selection Logic

### Deterministic Chain

```
IF regression required
  TRY regressionOptions[0]  // same pattern, intent, lower demand
  ELSE TRY regressionOptions[1]
  ELSE search same pattern, maxDifficulty = current − 1
  ELSE findExerciseWithFallback (controlled relaxation)
```

### Alternative Selection

User-requested or engine swaps must preserve:

- Same `intents` overlap (RG-024)
- Same `movementPattern` preferred
- `jointStress` ≤ current on affected joints
- `difficulty` ≤ current unless progression explicitly requested

---

## Rules by Constraint

### Pain

Pain changes training; it never stops training (ATHLETE Principle 15).

| Severity | Engine action |
|----------|---------------|
| **0** | Standard prescription |
| **1–3** | Monitor; may reduce load 5–10%; activation prep |
| **4–7** | Regression chain; activation block (3 exercises); no load increase (RG-028); volume −1 if loaded pattern |
| **8+** | Hard contraindication on main lift for joint; minimal activation (1 exercise); isometric pathway (RG-018) |
| **Flare ≥ 3 pts** | Acute flare session: activation + isometrics + mobility; strength submax only (RG-030) |

**Pain-specific regressions:**

- **Knee:** box squat, goblet, split squat, isometric terminal knee extension, reduced jump amplitude
- **Shoulder:** landmine press, neutral-grip DB, floor press, reduce overhead — no barbell OH (RG-010)
- **Lower back:** goblet, trap bar, landmine — not heavy bilateral floor pull (RG-011)
- **Ankle:** heel wedge, reduced jump, sled instead of run
- **Hip:** reduce depth, unilateral regression, mobility primer extended

**Isometric regression under pain 4–7** (RG-009): 45 s hold, 2 sets, RPE 4 — tissue pathway without provocative ROM.

**Coach voice:** *"Pain is information. We adapted instead of skipping."*

---

### Low Readiness

Readiness governs all (ATHLETE Principle 1).

| Status | Regression policy |
|--------|-------------------|
| **Green** | Standard selection within quality gates |
| **Amber** | Accessories −1 set first (RG-003); tempo slower (RG-014); load −5%; maxDifficulty −1; power capped |
| **Red** | Global trim (FM-020); primary sets −1; power → skill/mobility regression (RG-025); targetRPE max 6 strength / 5 power (RG-015); no progression (PR-020) |

**Red readiness skill regression:** Replace power/skill slot with `category: mobility` or `skill` difficulty 1–2 in same pattern family.

**Red + high impact:** Jump → pogo; sprint → march; throw → slow cable chop.

---

### Poor Technique

Movement quality before quantity (ATHLETE Principle 2).

**Triggers:**

- `lastRPE > lastTargetRPE + 1.5`
- Eccentric control failure (GATE Q2)
- Position loss — valgus, lumbar flexion, shrug (GATE Q3)
- Repeatability failure — last rep ≠ first (GATE Q4)
- User skipped set due to form (future flag)

**Actions:**

- −2.5 kg minimum (RG-002)
- Swap to `regressionOptions[0]`
- Lengthen tempo; add 2 s pause
- Reduce complexity −1 on ladder
- Sets −1, same load
- **Do not progress** until 2+ stable sessions

**Coach voice:** *"Last reps broke down — holding this level until every rep matches."*

**Never regress entire session for one failure** (RG-004) — surgical per-exercise adaptation unless red readiness global trim.

---

### Fatigue

Fatigue is tracked, not worshipped — but it modifies prescription.

| Signal | Action |
|--------|--------|
| Amber readiness | Accessories shrink first; filler fatigue cap |
| Red readiness | Volume MEV; power omitted or regressed |
| High session RPE trend | Deload: sets −30%, load within −5% (PR-028) |
| Final round quality drop | Stop capacity circuit — do not grind |
| Same-week load PR | No density increase same week (PR-018) |

**Order:** Filler removed before primary regression (RG-026). Accessories before primary on amber; primary −1 set on red.

Fatigue does not justify junk volume or movement breakdown. Reduce dose, preserve intent.

---

### Limited Equipment

Equipment limits trigger tool swap — not mission abandonment (RG-017).

**Process:**

1. Check `exercise.alternatives` IDs
2. Search same `movementPattern` + `intent` with `availableEquipment`
3. Prefer bodyweight regression in same pattern
4. Log equipment regression in `reasons[]`

**Common swaps:**

| Missing | Preserve intent via |
|---------|---------------------|
| Barbell | Dumbbell, kettlebell, trap bar |
| Medicine ball | Landmine rotation, cable chop (RG-013) |
| Sled | Band resisted march, bodyweight locomotion |
| Rings | TRX, cable, bar inverted row |
| Box | Floor jump, step-up to low surface |

---

### Limited Time

Time is honest — session density adapts without inventing junk volume.

**Process:**

1. Remove filler exercises first (RG-026)
2. Reduce accessory sets before primary
3. Preserve primary intent slot — one quality exposure beats three half-done exercises
4. Shorten rest only on accessories — not primary strength/power
5. Same intent, honest density — never cram missed volume from prior days

**Coach voice:** *"Shortened the session — same intent, honest density."*

---

## Intent-Preserving Regression Matrix

| Original intent | Pattern | Regression preserves via |
|-----------------|---------|--------------------------|
| `develop_lower_force` | squat | Easier squat variation, not leg curl substitution |
| `develop_lower_force` | hinge | Trap bar, RDL above floor, pull-through |
| `develop_upper_force` | push | Incline push-up, landmine, floor press |
| `develop_upper_force` | pull | Ring row, band-assisted vertical |
| `develop_power` | jump | Pogo, snap-down, lower box |
| `develop_power` | throw | Light med ball, cable chop, landmine push |
| `develop_capacity` | carry | Shorter distance, lighter load, farmer before overhead |
| `improve_mobility` | locomotion | Shorter duration, lower intensity prep |
| `tendon_capacity` | any | Isometric, long eccentric, reduced ROM |

**Last resort pattern change** (intent preserved):

- Throw → rotate (landmine) when no med ball or shoulder limits throw
- Jump → squat strength with tempo when elastic contraindicated
- Sprint → march/skip when hamstring or red readiness

Every pattern change logs explicit reason.

---

## Regression by Movement Pattern

Quick reference — see [movement-patterns.md](./movement-patterns.md) for full paths.

| Pattern | First regression step | Floor (minimum effective dose) |
|---------|----------------------|--------------------------------|
| Squat | Box or goblet | Supported squat, isometric hold |
| Hinge | Elevated pull-through | Hip hinge drill |
| Lunge | Split squat fixed | Half-kneeling hold |
| Step | Lower box | March to step |
| Push | Incline push-up | Wall push-up |
| Pull | Feet-forward ring row | Band pull |
| Carry | Shorter/lighter farmer | Static hold in place |
| Jump | Pogo | Ankle stiffness drill |
| Land | Lower drop height | Snap-down stick |
| Sprint | March/skip | Walk build-up |
| Throw | Light chest pass | Isometric push |
| Rotate | Pallof hold | Anti-rotation static |
| Crawl | Beast hold | Dead bug |
| Sprint/COD | Walk-through cut | Lateral shuffle |

---

## Fallback Search Relaxation

When regression chain exhausts, `findExerciseWithFallback` relaxes in order (RG-021):

1. Intent (adjacent in quality family)
2. Category
3. Contraindications — **never** for required primary
4. Joint stress (+1 tier with caution)
5. Difficulty
6. Movement-only (pattern match, any intent — logged)

Contraindication relaxation is last resort (RG-022). Optional/filler slots may drop; required slots never return empty without full fallback attempt.

---

## Regression vs Missed Session

| Event | Action |
|-------|--------|
| Exercise skipped — no pain | Repeat same prescription (RG-023, PR-027) |
| Exercise skipped — pain cited | Pain regression rules (RG-001) |
| Exercise failed — poor quality | Regression rules (RG-002) |
| Session missed entirely | No auto-regression next session |

Missed ≠ failed. Do not punish absence with unnecessary step-down.

---

## Training Age Regression Defaults

**Beginners** (`trainingAge === "beginner"`):

- `maxDifficulty ≤ 3` on all slots (RG-029)
- Every exercise must have `regressionOptions.length ≥ 1`
- Tempo-controlled teaching mode default
- Load percent cap 55% base (PR-011)

Beginners live on the left side of progression ladders — not because they are weak, but because quality is being installed.

---

## Regression Documentation

Every regression path must append to `reasons[]` or `prescription.notes` (RG-027).

**Examples of explainability:**

- *"We reduced elastic work because knee pain increased."*
- *"Eccentric control wasn't there — same intent, lighter load."*
- *"We swapped to a unilateral variation because hip stress limits bilateral loading today."*
- *"Red readiness — power slot became submax skill work, same pattern family."*
- *"No medicine ball available — landmine rotation preserves rotational power intent."*

Explainability is mandatory — not marketing copy.

---

## Regression Checklist

Before finalising regressed prescription, verify:

```
□ Intent preserved (or logged last-resort change)
□ Pattern identified and requirement still met
□ Joint stress ≤ pre-regression on painful areas
□ Equipment satisfied
□ regressionOptions chain attempted in order
□ Session still has ≥ 3 exercises (RG-020)
□ Athlete receives human-readable reason
□ No ego load under pain (RG-028)
□ Primary intent slot not deleted for filler preservation
□ Red readiness: no power max, no progression
```

---

## Relationship to Quality Gates

Regression is the **action** when quality gates fail:

| Gate fail | Regression action |
|-----------|-------------------|
| Pain > 3 | Regression chain + activation |
| Eccentric control | Load − or tempo + or regression swap |
| Position loss | Complexity −1 |
| Repeatability | Sets −1 or hold level |
| Readiness red | Global regression policy |
| Joint capacity | Capacity-appropriate variation |
| Skill demand | Lower ladder rung |

See [movement-quality.md](./movement-quality.md) for gate definitions.

---

## What Regression Is Not

- **Not quitting** — session continues with adapted work
- **Not punishment** — reporting pain improves coaching
- **Not permanent** — step back to step forward when gates pass
- **Not random swap** — deterministic chain and taxonomy rules
- **Not avoiding hard positions** — expose progressively via appropriate rung (ATHLETE Principle 5)
- **Not deleting mission** — filler goes before primary; primary intent fights to survive

---

*Internal document. Implements RG-* rules in engine. See [progressions.md](./progressions.md) and [exercise-taxonomy.md](./exercise-taxonomy.md).*
