# Blueprint Decision Tree

> **Blueprint Engine** — the first major coaching decision before any programme is generated.

The active blueprint determines how the entire coaching engine behaves: mission weights, volume ceilings, session architecture, progression aggressiveness, and adaptation rules.

**Authority:** [ATHLETE_METHOD.md](../../docs/ATHLETE_METHOD.md) → [README.md](./README.md) → this document.

---

## Engine Position

```
┌─────────────────────────────────────────────────────────────┐
│  ATHLETE CHECK-IN (sleep, stress, pain, energy, time…)     │
└────────────────────────────┬────────────────────────────────┘
                             ▼
┌─────────────────────────────────────────────────────────────┐
│  READINESS ENGINE → score, status, limiting factors        │
└────────────────────────────┬────────────────────────────────┘
                             ▼
┌─────────────────────────────────────────────────────────────┐
│  ★ BLUEPRINT ENGINE (this document) ★                      │
│  Input: profile, goals, assessment, history, constraints     │
│  Output: activeBlueprintId + modifiers + reasons[]           │
└────────────────────────────┬────────────────────────────────┘
                             ▼
┌─────────────────────────────────────────────────────────────┐
│  WEEKLY OBJECTIVE QUEUE (weighted by blueprint)              │
└────────────────────────────┬────────────────────────────────┘
                             ▼
┌─────────────────────────────────────────────────────────────┐
│  DECISION ENGINE → today's mission                           │
└────────────────────────────┬────────────────────────────────┘
                             ▼
┌─────────────────────────────────────────────────────────────┐
│  SESSION BUILDER → component stack + exercise search         │
└────────────────────────────┬────────────────────────────────┘
                             ▼
┌─────────────────────────────────────────────────────────────┐
│  PRESCRIPTION ENGINE → sets, reps, RPE, tempo                │
└─────────────────────────────────────────────────────────────┘
```

---

## Global Rules (Apply Before Tree)

| Rule ID | Condition | Action |
|---------|-----------|--------|
| **BP-G001** | Active moderate/severe pain | **Force `return-to-sport`** until pain resolves or manages |
| **BP-G002** | Training age < 6 months structured | **Block** `performance`, `hyrox` |
| **BP-G003** | Movement assessment fail | **Force `athletic-foundation`** |
| **BP-G004** | Joint capacity standards fail | **Downgrade** one tier toward `athletic-foundation` |
| **BP-G005** | Readiness red × 3 consecutive sessions | **Temporary downgrade** one tier or apply recovery modifier |
| **BP-G006** | Competition date < 12 weeks | **Override** `hypertrophy` → `performance` or `hyrox`/`running` |
| **BP-G007** | Athlete explicitly changes goal | Re-run full tree; produce switch `reasons[]` |
| **BP-G008** | Blueprint switch | Never silent — always explain |

**Hierarchy reminder:** Readiness and safety override goal ambition. Method changes before abandoning mission (AD-028).

---

## Decision Tree Overview

```
START: selectBlueprint(athlete, state, profile)
│
├─► GATE 1: Pain / injury override
│   ├─ Moderate/severe pain → return-to-sport [BP-G001] → END (with modifiers)
│   └─ No blocking pain → continue
│
├─► GATE 2: Movement & capacity floor
│   ├─ Movement assessment fail → athletic-foundation [BP-G003]
│   ├─ Joint capacity fail → athletic-foundation or downgrade [BP-G004]
│   └─ Pass → continue
│
├─► GATE 3: Experience floor
│   ├─ Training age < 6 months → athletic-foundation (unless return-to-sport)
│   └─ ≥ 6 months → continue
│
├─► GATE 4: Goal routing (primary)
│   └─ See GOAL ROUTING TABLE below
│
├─► GATE 5: Constraint filters
│   ├─ Time, equipment, recovery, sport → adjust or modifier
│   └─ See CONSTRAINT FILTERS below
│
├─► GATE 6: Readiness modifiers
│   ├─ Green → full blueprint
│   ├─ Amber → same ID, volume trim
│   └─ Red → recovery modifier or temporary downgrade
│
├─► GATE 7: Fatigue & performance guard
│   ├─ High fatigue + performance → hybrid [BP-S003]
│   └─ Continue
│
└─► OUTPUT: { blueprintId, modifiers[], reasons[], exitCriteria? }
```

---

## Input Signals

| Signal | Source | Weight |
|--------|--------|--------|
| **Goals** | Profile / onboarding | Critical |
| **Experience** | Training age, history | Critical |
| **Readiness** | Check-in engine | Critical |
| **Pain** | Check-in, severity | Critical (override) |
| **Movement assessment** | Screen results | Critical (floor) |
| **Equipment** | Profile constraints | High |
| **Training age** | Months structured training | Critical |
| **Recovery capacity** | Sleep trend, red frequency, age | High |
| **Sport** | Run, Hyrox, field, none | High |
| **Time available** | Sessions/week, minutes | High |
| **Previous training history** | Past blueprint, adherence | Medium |
| **Desired adaptations** | Strength, muscle, fat, performance | Critical |
| **Competition date** | Event calendar | High (override) |
| **Body composition phase** | Cut, maintain, gain | Medium |

---

## GATE 1 — Pain Override

```
IF pain.severity ≥ moderate (engine: 1–10 scale, threshold ≥ 4)
  OR pain.areas.length > 0 with persistent flag (≥ 7 days)
THEN
  blueprintId = "return-to-sport"
  modifiers = [ painActivation, affectedAreaStressCap ]
  reasons[] = "Active pain — Return to Sport strategy preserves training with adaptation"
  SKIP goal routing
END
```

**Exception:** Athlete already on `return-to-sport` and pain resolving → evaluate graduation (see return-to-sport.md exit criteria).

---

## GATE 2 — Movement & Capacity Floor

```
IF movementAssessment.overall = FAIL
THEN
  blueprintId = "athletic-foundation"
  reasons[] = "Movement quality below standard — foundation builds competency first"
  SKIP performance routing

IF jointCapacity.standards = FAIL
  AND requestedBlueprint IN [strength, performance, hybrid, hyrox]
THEN
  blueprintId = "athletic-foundation"
  OR downgrade one tier (performance → hybrid → strength → foundation)
  reasons[] = "Joint capacity must be earned before this strategy"
END
```

---

## GATE 3 — Experience Floor

```
IF trainingAgeMonths < 6
THEN
  BLOCK: performance, hyrox
  DEFAULT: athletic-foundation
  reasons[] = "Building training age — foundation first"

IF trainingAgeMonths < 12
THEN
  BLOCK: performance (unless assessment exceptional + coach override flag)
  ALLOW: strength, hybrid (light), athletic-foundation, fat-loss, longevity, return-to-sport
END
```

---

## GATE 4 — Goal Routing Table

Primary goal maps to **candidate blueprint**. Filters in Gate 5–7 may modify.

| Primary goal / adaptation | Candidate blueprint | Prerequisites |
|---------------------------|---------------------|---------------|
| Learn to train / general health | `longevity` or `athletic-foundation` | None |
| Move better / pain-free confidence | `athletic-foundation` | None |
| Get stronger | `strength` | Foundation pass or equivalent |
| Build muscle | `hypertrophy` | Strength base 4+ weeks |
| Lose fat / body composition | `fat-loss` | Foundation pass |
| Fit for anything / GPP | `hybrid` | Strength base + movement pass |
| Athletic performance / sport | `performance` | Hybrid pass, training age ≥ 12mo |
| Run race / run faster | `running` | Foundation + gait pass |
| Hyrox / mixed race | `hyrox` | Running base + hybrid capacity |
| Return from injury / pain | `return-to-sport` | Pain flag (Gate 1) |
| Train forever / 45+ health | `longevity` | None; age or recovery modifier |
| Competition prep | `performance` / `hyrox` / `running` | Sport-specific base |

### Goal routing logic (pseudocode)

```
FUNCTION routeByGoal(goal, sport, adaptations):

  IF goal = "pain_management" OR goal = "return"
    RETURN "return-to-sport"

  IF goal = "longevity" OR (age ≥ 50 AND goal ≠ "competition")
    RETURN "longevity"

  IF goal = "movement_quality" OR goal = "beginner"
    RETURN "athletic-foundation"

  IF sport = "hyrox" OR goal = "hyrox"
    IF runBase = false → RETURN "running"  // prerequisite message
    ELSE RETURN "hyrox"

  IF sport = "running" OR goal IN ["5k","10k","half_marathon","marathon","run"]
    RETURN "running"

  IF goal = "fat_loss" OR adaptation = "composition"
    RETURN "fat-loss"

  IF goal = "hypertrophy" OR adaptation = "muscle"
    IF competitionWeeks < 12 → RETURN performanceOverride(sport)
    ELSE RETURN "hypertrophy"

  IF goal = "strength"
    RETURN "strength"

  IF goal = "performance" OR goal = "competition"
    RETURN sportSpecificPerformance(sport)  // performance | running | hyrox

  IF goal = "general_fitness" OR goal = "hybrid"
    RETURN "hybrid"

  DEFAULT "athletic-foundation"
```

---

## GATE 5 — Constraint Filters

### Time available

| Sessions/week | Eligible blueprints | Blocked or deprioritised |
|---------------|---------------------|--------------------------|
| **≤ 2** | `longevity`, `athletic-foundation`, `return-to-sport` | `hyrox`, `performance`, `hypertrophy` |
| **3** | `strength`, `athletic-foundation`, `fat-loss`, `longevity` | `hyrox`, `performance` |
| **4** | All except `hyrox` peak | — |
| **≥ 5** | All | — |

```
IF sessionsPerWeek ≤ 2 AND candidate IN [hyrox, performance, hypertrophy]
THEN
  candidate = downgrade(candidate)  // hyrox→running→hybrid→strength→foundation
  reasons[] += "Time budget — strategy adjusted to match recovery and frequency"
END
```

### Equipment

```
IF equipment = "minimal" (bodyweight / bands only)
THEN
  modifiers += [ equipmentLimited ]
  // hyrox, performance Olympic work deprioritised
  PREFER: athletic-foundation, fat-loss, longevity

IF equipment = "full_gym"
THEN
  no equipment block
END
```

### Recovery capacity

```
IF recoveryScore = LOW (chronic red, sleep < 6h trend, age ≥ 55)
THEN
  IF candidate IN [performance, hyrox, hypertrophy, fat-loss]
    candidate = downgrade(candidate)
  CONSIDER: longevity modifier overlay
  reasons[] += "Recovery capacity — sustainable strategy selected"
END
```

### Sport-specific routing

| Sport | Blueprint |
|-------|-----------|
| None / gym | Goal table |
| Running | `running` |
| Hyrox | `hyrox` (after gates) |
| Field / court / combat | `performance` |
| General multi-sport | `hybrid` → `performance` |

---

## GATE 6 — Readiness Modifiers

Readiness does **not always change blueprint ID**. It changes **expression**.

| Readiness | Blueprint behaviour |
|-----------|---------------------|
| **Green (≥75)** | Full strategy per blueprint file |
| **Amber (55–74)** | Same ID; volume → MAV−20%; trim accessories/circuits |
| **Red (<55)** | Recovery modifier OR temporary downgrade |

### Temporary downgrade map

| Active blueprint | Red readiness downgrade |
|------------------|-------------------------|
| `performance` | `hybrid` |
| `hyrox` | `running` or `hybrid` |
| `hybrid` | `strength` |
| `hypertrophy` | `strength` |
| `strength` | `athletic-foundation` (expression) |
| `running` | easy runs + mobility only |
| `fat-loss` | strength MEV + walk |
| `athletic-foundation` | mobility-emphasis |
| `return-to-sport` | activation + flush only |
| `longevity` | walk + mobility |

```
IF readiness.status = RED for sessions ≥ 3
THEN
  apply temporary downgrade per table
  modifiers += [ recoveryWeek ]
  reasons[] = "Sustained low readiness — strategy expression reduced to protect longevity"
END
```

---

## GATE 7 — Fatigue & Performance Guards

| Rule ID | Condition | Action |
|---------|-----------|--------|
| **BP-S001** | Poor movement quality mid-programme | → `athletic-foundation` |
| **BP-S002** | Poor joint capacity mid-programme | → `athletic-foundation` or downgrade |
| **BP-S003** | High fatigue + `performance` active | → `hybrid` until green |
| **BP-S004** | Competition prep < 12 weeks | `hypertrophy` → `performance`/`hyrox`/`running` |
| **BP-S005** | Beginner + any performance request | → `athletic-foundation` |
| **BP-S006** | `hyrox` without run base | → `running` first |
| **BP-S007** | Strength loss > 10% on fat-loss | → reduce conditioning; hold strength |
| **BP-S008** | Pain recurrence after graduation | → `return-to-sport` immediate |

---

## Blueprint Switching — State Machine

```
                    ┌──────────────────┐
                    │ return-to-sport  │◄──── pain recurrence
                    └────────┬─────────┘
                             │ pain resolves
                             ▼
                    ┌──────────────────┐
         ┌─────────│athletic-foundation│◄──── movement/capacity fail
         │         └────────┬─────────┘
         │                  │ standards pass
         │                  ▼
         │         ┌──────────────────┐
         │         │     strength      │
         │         └────────┬─────────┘
         │           ┌──────┴──────┐
         │           ▼             ▼
         │  ┌────────────┐  ┌────────────┐
         │  │ hypertrophy │  │   hybrid    │
         │  └────────────┘  └──────┬─────┘
         │                         │
         │              ┌──────────┼──────────┐
         │              ▼          ▼          ▼
         │      ┌────────────┐ ┌────────┐ ┌────────┐
         │      │ performance │ │ running │ │ fat-loss│
         │      └────────────┘ └───┬────┘ └────────┘
         │                           │
         │                           ▼
         │                      ┌────────┐
         │                      │  hyrox  │
         │                      └────────┘
         │
         └──── longevity (parallel path — any entry with age/recovery trigger)
```

### Switch triggers summary

| From | To | Trigger |
|------|-----|---------|
| Any | `return-to-sport` | Pain moderate+ |
| Any performance tier | `athletic-foundation` | Movement/capacity fail |
| `performance` | `hybrid` | High fatigue, red readiness ×3 |
| `hyrox` | `running` | No run base, run pain |
| `hypertrophy` | `performance`/`hyrox`/`running` | Competition < 12 weeks |
| `strength` | `hypertrophy` | Muscle goal + stable base |
| `strength` | `hybrid` | GPP goal |
| `athletic-foundation` | `strength` | Exit criteria met |
| `return-to-sport` | `athletic-foundation` | Pain managed + assessment |
| Any | `longevity` | Age 50+ modifier or recovery debt |

---

## Multi-Goal Resolution

When athlete declares multiple goals, priority order:

```
1. Pain / return (overrides all)
2. Competition date (if < 12 weeks)
3. Primary stated goal
4. Sport specificity
5. Secondary adaptation (e.g. fat-loss + strength → fat-loss with strength MEV)
```

Example: *"Build muscle and run a Hyrox in 10 weeks"* → `hyrox` (competition overrides hypertrophy).

Example: *"Get stronger and lose fat"* → `fat-loss` with strength MEV floor.

Example: *"General health, age 58"* → `longevity`.

---

## Output Schema (Blueprint Engine)

```typescript
interface BlueprintAssignment {
  blueprintId: BlueprintId;
  modifiers: BlueprintModifier[];  // recoveryWeek | equipmentLimited | competitionPrep | age50Plus
  expressionLevel: "full" | "amber" | "red" | "downgraded";
  parentBlueprintId?: BlueprintId;  // if temporarily downgraded
  volumeLandmarkScale: number;      // 1.0 = MAV, 0.8 = amber, 0.6 = red
  reasons: string[];
  exitCriteria?: string[];
  nextReviewDate?: string;
  blockedBlueprints?: BlueprintId[];
}
```

### Modifier flags

| Modifier | Effect on engine |
|----------|------------------|
| `recoveryWeek` | MEV volume; mobility bias; no power max |
| `equipmentLimited` | Exercise search restricted; hyrox/performance stations adapted |
| `competitionPrep` | Mission weights → sport-specific; hypertrophy deprioritised |
| `age50Plus` | Longevity volume ceilings; impact reduction |
| `painActivation` | Prep prepend; joint stress caps |
| `temporaryDowngrade` | Parent blueprint session architecture |

---

## Blueprint → Engine Behaviour Map

| Engine module | Blueprint influences |
|---------------|---------------------|
| **Objective queue** | Mission frequency weights per blueprint |
| **Decision engine** | Mission scoring — e.g. hyrox weights run + capacity debt |
| **Session builder** | Preferred session structures from blueprint file |
| **Volume prescription** | MEV/MAV/MRV landmarks scaled by readiness |
| **Progression engine** | Aggressiveness — strength vs longevity vs performance |
| **Conditioning rules** | Style — zone 2 vs mixed-modal vs run-dominant |
| **Adaptation engine** | Red flags and downgrade triggers |
| **Exercise search** | Pattern priorities and contraindications |

### Mission weight examples (relative)

| Blueprint | Lower force | Upper force | Power | Capacity | Mobility | Run |
|-----------|-------------|-------------|-------|----------|----------|-----|
| athletic-foundation | 1.0 | 1.0 | 0.5 | 0.6 | 1.5 | 0.3 |
| strength | 1.5 | 1.5 | 0.7 | 0.5 | 1.0 | 0.2 |
| hypertrophy | 1.2 | 1.2 | 0.4 | 0.5 | 0.8 | 0.2 |
| hybrid | 1.2 | 1.2 | 0.9 | 1.3 | 1.0 | 0.5 |
| performance | 1.0 | 1.0 | 1.5 | 0.8 | 0.9 | 0.8 |
| running | 0.8 | 0.6 | 0.5 | 1.0 | 1.0 | 1.8 |
| hyrox | 0.9 | 0.8 | 0.6 | 1.4 | 0.9 | 1.6 |
| fat-loss | 1.0 | 1.0 | 0.3 | 1.5 | 0.9 | 0.6 |
| longevity | 1.0 | 1.0 | 0.5 | 1.0 | 1.5 | 0.5 |
| return-to-sport | 0.6 | 0.6 | 0.1 | 0.5 | 1.5 | 0.3 |

---

## Explainability Templates

Blueprint switches must produce coach-voice reasons:

| Scenario | Example reason |
|----------|----------------|
| Foundation assigned | *"Movement quality is the priority — we'll build positions before chasing performance."* |
| Return to sport | *"Pain is information. Return to Sport keeps you training while we adapt."* |
| Performance blocked | *"Performance expression comes after foundation — not before."* |
| Downgrade fatigue | *"Recovery debt is high — Hybrid expression protects tomorrow's session."* |
| Hyrox prerequisite | *"Hyrox demands a run base — Running strategy comes first."* |
| Competition override | *"Race in 10 weeks — hypertrophy pauses; race prep takes priority."* |
| Longevity suggested | *"Sustainable rhythm matches your recovery — consistency over intensity."* |
| Fat-loss assigned | *"Strength maintained, conditioning supports composition — no punishment sessions."* |

---

## Implementation Checklist

When building `blueprintEngine.ts` (future):

- [ ] Run Gates 1–3 before goal routing — hard blocks
- [ ] Goal routing from profile.primaryGoal + sport
- [ ] Apply constraint filters — time, equipment, recovery
- [ ] Apply readiness modifiers — expression level + volume scale
- [ ] Check fatigue guards — performance → hybrid
- [ ] Persist `blueprintAssignment` on athlete profile
- [ ] Re-evaluate on: goal change, pain change, assessment update, competition date, 4-week review
- [ ] Emit `reasons[]` on every assignment or switch
- [ ] Cross-reference blueprint file for landmarks and red flags

---

## Related Documents

| Document | Role |
|----------|------|
| [README.md](./README.md) | Blueprint catalogue, design rules, switching |
| [athletic-foundation.md](./athletic-foundation.md) | Foundation strategy |
| [strength.md](./strength.md) | Strength strategy |
| [hypertrophy.md](./hypertrophy.md) | Hypertrophy strategy |
| [hybrid.md](./hybrid.md) | Hybrid / GPP strategy |
| [performance.md](./performance.md) | Performance strategy |
| [running.md](./running.md) | Running strategy |
| [hyrox.md](./hyrox.md) | Hyrox strategy |
| [fat-loss.md](./fat-loss.md) | Fat-loss strategy |
| [longevity.md](./longevity.md) | Longevity strategy |
| [return-to-sport.md](./return-to-sport.md) | Return to sport strategy |
| [../engine-rules/decision-tree.md](../engine-rules/decision-tree.md) | Session-level decision tree (downstream) |
| [../../docs/ATHLETE_METHOD.md](../../docs/ATHLETE_METHOD.md) | Constitutional authority |

---

*Blueprint selection is the first coaching decision. No workouts in this layer — strategy and rules only.*
