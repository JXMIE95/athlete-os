# ATHLETE Blueprint System

Internal coaching intelligence for **training strategies** — not programmes.

---

## What a Blueprint Is

A blueprint is an ATHLETE **coaching strategy**. It defines how the entire engine behaves before any session is generated:

- Which adaptations are prioritised
- How weekly stress is distributed
- What session architectures are preferred
- How volume and intensity are bounded
- When to progress, regress, or switch strategy
- What success and exit look like

A blueprint is **not**:

- A fixed workout plan
- A copy of any external coach's programme
- A calendar of exercises
- A competition template for general users

Blueprints inherit principles from [ATHLETE_METHOD.md](../../docs/ATHLETE_METHOD.md) and encode them as **strategy-level rules** the Blueprint Engine applies upstream of mission selection, session building, and prescription.

---

## Authority Order

1. [docs/ATHLETE_METHOD.md](../../docs/ATHLETE_METHOD.md) — constitution
2. [docs/ENGINE.md](../../docs/ENGINE.md) — engine specification
3. [knowledge/engine-rules/](../engine-rules/) — implementable rules
4. [knowledge/coach-dna/synthesis.md](../coach-dna/synthesis.md) — coaching intelligence source
5. **This folder** — blueprint strategies and selection logic

When a blueprint conflicts with readiness, movement quality, or the coaching hierarchy, **ATHLETE_METHOD wins**.

---

## Blueprint Catalogue

| ID | File | Strategy |
|----|------|----------|
| `athletic-foundation` | [athletic-foundation.md](./athletic-foundation.md) | Build movement quality, joint capacity, and athletic confidence |
| `strength` | [strength.md](./strength.md) | Develop usable, full-range force production |
| `hypertrophy` | [hypertrophy.md](./hypertrophy.md) | Sustainable muscle development within athletic structure |
| `hybrid` | [hybrid.md](./hybrid.md) | Balanced strength + work capacity + GPP |
| `performance` | [performance.md](./performance.md) | Express power, speed, and athletic performance |
| `running` | [running.md](./running.md) | Run economy, durability, and speed development |
| `hyrox` | [hyrox.md](./hyrox.md) | Mixed-modal race prep — run + station capacity |
| `fat-loss` | [fat-loss.md](./fat-loss.md) | Body composition through capability and sustainable conditioning |
| `longevity` | [longevity.md](./longevity.md) | Decades of training — resilient, consistent, moderate |
| `return-to-sport` | [return-to-sport.md](./return-to-sport.md) | Pain-aware return — capacity before expression |

**Selection logic:** [decision-tree.md](./decision-tree.md)

---

## Blueprint Schema

Every blueprint file defines the same dimensions:

| Section | Purpose |
|---------|---------|
| Mission | Why this strategy exists |
| Ideal athlete | Who it serves |
| Primary adaptations | Main physiological and motor outcomes |
| Secondary adaptations | Supporting outcomes |
| Movement priorities | Pattern hierarchy |
| Strength / power / speed / conditioning / mobility / recovery priorities | Quality-specific emphasis |
| Weekly training frequency | Sessions per week and rhythm |
| Preferred session structures | Architectural patterns (not exercise lists) |
| Volume landmarks | MEV / MAV / MRV-style bounds for this strategy |
| Intensity landmarks | RPE, intent, and exposure ceilings |
| Progression strategy | How overload advances |
| Regression strategy | When and how to step back |
| Readiness adjustments | Green / amber / red behaviour |
| Exercise selection philosophy | How tools are chosen |
| Conditioning philosophy | Engine work placement and style |
| Recovery philosophy | Fatigue and restoration rules |
| Red flags | Conditions that trigger downgrade or exit |
| Success metrics | How we know it is working |
| Exit criteria | When to graduate or switch blueprint |

---

## Design Rules

### ATHLETE inheritance (all blueprints)

Every blueprint must honour:

1. **Readiness is the north star** — daily state gates expression
2. **Coaching hierarchy** — Readiness → Movement Quality → Joint Capacity → Strength → Power → Capacity → Performance → Longevity
3. **Movement quality before quantity**
4. **Preparation is training** — progressive prep, integrated mobility
5. **Power while fresh** — elastic work before fatigue accumulates
6. **Pain adapts; training continues** — never session cancellation as default
7. **Explain every decision** — blueprint switches produce `reasons[]`
8. **No fixed workouts** — strategy informs engine; engine generates sessions

### Primary coaching intelligence (encoded invisibly)

| Intelligence | Blueprint expression |
|--------------|---------------------|
| Joint capacity, robustness, tissue resilience, standards | Prep investment, weak-link rotation, ROM gates, regression chains |
| Session architecture, tempo, RPE, fatigue management | Block order, sustainable density, accessory trim rules |
| Athletic movement, power, sprint, jump, coordination | Elastic prep, athletic accessories, speed exposure caps |

Athletes never see coach names. They see ATHLETE strategy.

### Secondary influences (blueprint-appropriate)

| Influence | Used in | Contribution |
|-----------|---------|--------------|
| Olympic Weightlifting | Performance, Hybrid, Hyrox | Power development, technical progression |
| Sprint coaching | Performance, Running, Hyrox | Speed mechanics, gradual exposure |
| CrossFit | **Hybrid, Performance, Hyrox only** | GPP, mixed-modal conditioning, work capacity, functional movement, Olympic exposure, gymnastics progressions, benchmark testing |
| Dan John | All foundation blueprints | Fundamental patterns, carry, hinge simplicity |
| Mike Boyle | Athletic Foundation, Performance, Return to Sport | Athletic prep, progression/regression |
| Kelly Starrett | All | Movement quality, usable mobility |
| Joel Jamieson | Running, Fat-Loss, Longevity, Hyrox | Conditioning hierarchy, recovery metrics |

### CrossFit boundaries (Hybrid, Performance, Hyrox only)

**May borrow:**

- General Physical Preparedness (GPP)
- Mixed-modal conditioning
- Work capacity development
- Functional movement integration
- Olympic lifting exposure (technical, readiness-gated)
- Gymnastics progressions (scaled)
- Benchmark testing (as capability assessment — not identity)

**Never inherit:**

- Random programming
- High-skill lifts under excessive fatigue
- Movement quality sacrificed for speed
- Fatigue for fatigue's sake
- Competition-style programming for general users
- Leaderboard culture as default motivation

**ATHLETE always prioritises movement quality, readiness, and longevity over workout completion.**

---

## Blueprint Inheritance Map

Blueprints may inherit session architecture and priority weighting from parent strategies:

```
athletic-foundation  ←── base layer (movement + joint capacity)
        ↑
   return-to-sport  ←── pain / rehab pathway (regression-heavy foundation)
        ↑
    strength ────── hypertrophy
        ↑                ↑
     hybrid ←───────────┘
        ↑
  performance / running / hyrox / fat-loss
        ↑
    longevity  ←── parallel path (age + recovery priority)
```

| Child | Inherits from | Adds |
|-------|---------------|------|
| Strength | Athletic Foundation | Higher force intent, load progression |
| Hypertrophy | Strength | Accessory density, hypertrophy landmarks |
| Hybrid | Strength + Performance elements | GPP, mixed-modal capacity |
| Performance | Hybrid | Power/speed expression, competition adjacency |
| Running | Athletic Foundation | Run-specific durability and speed |
| Hyrox | Hybrid + Running | Race-specific mixed-modal capacity |
| Fat-Loss | Hybrid (lighter) | Conditioning emphasis, deficit sustainability |
| Longevity | Athletic Foundation | Reduced shock, lifelong rhythm |
| Return to Sport | Athletic Foundation | Pain gating, activation, gradual exposure |

---

## Blueprint Switching Rules

The Blueprint Engine may **assign**, **upgrade**, **downgrade**, or **temporarily override** strategy based on readiness and assessment. Switches must be explainable.

### Hard rules (never violate)

| Condition | Rule |
|-----------|------|
| Beginner (training age < 6 months structured training) | **Never** assign Performance, Hyrox, or competition-prep Performance |
| Poor movement quality (assessment below threshold) | Default to **Athletic Foundation** |
| Active pain (moderate or severe) | Default to **Return to Sport** (may train other qualities within pain rules) |
| Acute injury flag (future) | **Return to Sport** only until cleared |
| Readiness red sustained 3+ sessions | Temporary downgrade one tier |
| Joint capacity failed (standards / assessment) | **Strength** → **Athletic Foundation**; **Performance** → **Hybrid** |

### Soft rules (engine recommendation)

| Condition | Typical switch |
|-----------|----------------|
| High fatigue + Performance active | Downgrade to **Hybrid** until recovery green |
| Competition date < 12 weeks | **Hypertrophy** → **Performance** or **Hyrox** (sport-dependent) |
| Competition prep active | **Hypertrophy** deprioritised — expression overrides muscle-building |
| Goal change: fat loss | Assign **Fat-Loss**; preserve strength minimum |
| Goal change: marathon / run race | Assign **Running** |
| Goal change: Hyrox race | Assign **Hyrox** (requires minimum capacity gate) |
| Age 50+ with recovery constraints | Suggest **Longevity** or hybrid-longevity modifier |
| Time < 3 sessions/week | Prefer **Athletic Foundation**, **Longevity**, or **Strength** (compressed) |
| Time ≥ 5 sessions/week | Broader strategy set eligible |
| Hypertrophy goal + poor recovery | Stay **Hypertrophy** but reduce MAV; do not switch to Performance |
| Graduated foundation standards | Athletic Foundation → **Strength** exit |
| Strength plateaus + green readiness | Strength → **Hybrid** or **Hypertrophy** (goal-dependent) |

### Temporary downgrade (readiness)

| Readiness | Blueprint behaviour |
|-----------|---------------------|
| Green | Full strategy expression |
| Amber | Same blueprint; trim volume landmarks toward MEV; preserve prep and primary |
| Red | Same blueprint ID with **recovery modifier** — mobility bias, aerobic flush, activation; or temporary downgrade to parent blueprint |

Temporary downgrades **do not change the athlete's goal**. They change expression until readiness recovers.

### Upgrade path (typical)

```
Return to Sport → Athletic Foundation → Strength → Hybrid → Performance
                                                      ↘ Running / Hyrox / Hypertrophy
Athletic Foundation → Longevity (parallel for age/recovery priority)
```

---

## Engine Integration

### Blueprint Engine (upstream — first major coaching decision)

```
Athlete profile + goals + assessment + readiness
        ↓
Blueprint Engine (knowledge/blueprints/ + decision-tree.md)
        ↓
Active blueprint + modifiers
        ↓
Movement Engine (engine/movementEngine.ts)
        ↓
Movement requirements ranked by pattern & quality
        ↓
Weekly objective queue weighting
        ↓
Mission selection (decision engine)
        ↓
Session blueprint (component stack)
        ↓
Exercise search + prescription
```

The active blueprint determines:

- Mission scoring weights (e.g. Hyrox weights capacity + running debt)
- Volume and intensity ceilings (prescription engine)
- Session architecture preferences (session builder)
- Conditioning style (conditioning rules)
- Progression aggressiveness (progression rules)
- Red flag triggers (adaptation engine)

The Movement Engine translates blueprint strategy into **pattern-level requirements** before exercise search runs. See [knowledge/movement-library/](../movement-library/).

### Implementation reference

| Blueprint field | Engine module |
|-----------------|---------------|
| Active blueprint ID | `engine/blueprintEngine.ts` → `selectBlueprint()` |
| Movement requirements | `engine/movementEngine.ts` (consumes assignment) |
| Switching rules | `engine/blueprintEngine.ts` → `shouldSwitchBlueprint()` |
| Volume landmarks | `prescription.ts`, `setsFor` |
| Session structures | `sessionBlueprints.ts` |
| Readiness adjustments | `readiness.ts`, `fatigue-management` rules |
| Selection logic | `knowledge/blueprints/decision-tree.md` |

---

## How To Use This Library

### When implementing Blueprint Engine

1. Read [decision-tree.md](./decision-tree.md) for selection and switching logic.
2. Open the active blueprint file for strategy bounds.
3. Cross-check [knowledge/engine-rules/](../engine-rules/) for implementable rules.
4. Validate against ATHLETE_METHOD hierarchy.

### When adding a new blueprint

1. Copy schema from any existing blueprint file.
2. Define inheritance and switching rules in this README.
3. Add row to catalogue and decision-tree.
4. Do not add exercise lists or weekly workout tables.

---

## Copyright and Content Rules

- Blueprints describe **strategy and architecture** — never verbatim external programmes.
- CrossFit influence is **GPP and capacity philosophy** — not WOD reproduction.
- Benchmark names may be referenced as **assessment concepts** — not as daily programming.
- ATHLETE blueprints are original coaching strategies.

---

*See [decision-tree.md](./decision-tree.md) for blueprint selection. See [knowledge/coach-dna/](../coach-dna/) for underlying coaching intelligence.*
