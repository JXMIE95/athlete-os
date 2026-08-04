# Coach DNA Schema

Standard template for every coach or training system entry in this library.

Copy this structure when creating or updating a `knowledge/coach-dna/<slug>.md` file.

When analysing user-provided samples, map observations to these sections — never paste workouts verbatim.

---

```markdown
# Coach/System Name

> One-line identity: what this system optimises for.

## Core Philosophy

What the coach believes about training, the body, and adaptation. Principles, not personality.

## What Problem This System Solves

The gap or failure mode this approach was built to address (e.g. fragile knees, junk volume, non-transferable gym strength).

## Ideal Athlete/User

Who benefits most. Training age, goals, constraints. Not a marketing avatar — a programming fit.

## Session Architecture

How a typical session is ordered: prep → primer → primary → accessory → finisher. Components, not exercise names.

## Weekly Architecture

How stress is distributed across the week: frequency, intent split, hard/easy rhythm, deload logic.

## Movement Priorities

Which patterns are non-negotiable, which are supporting, which are de-emphasised.

## Strength Strategy

How force is built: rep ranges, intent, exercise categories, bilateral vs unilateral bias, grind vs quality.

## Power Strategy

How explosiveness is developed: jumps, throws, Olympic derivatives, velocity intent, rest and density.

## Mobility Strategy

Active vs passive, loaded vs unloaded, when mobility leads vs follows strength, end-range philosophy.

## Conditioning Strategy

Energy systems, session placement, interference with strength/power, repeat-effort vs steady-state.

## Robustness / Joint Capacity Strategy

Tendon, foot, ankle, knee, hip, shoulder, neck, cuff — how tissue capacity is trained as performance.

## Exercise Selection Rules

Hierarchy of selection: pattern → quality → equipment → complexity → fatigue cost. What gets priority.

## Progression Rules

How overload advances: load, reps, sets, ROM, tempo, complexity, density, intent. Regression triggers.

## Intensity Rules

How hard sessions run: %1RM, RPE, velocity, subjective caps, grind limits, power output floors.

## Volume Rules

How much work is enough: landmarks, MEV/MAV/MRV thinking (if applicable), session caps, weekly ceilings.

## Adaptation Rules

How the system responds to pain, fatigue, missed sessions, equipment limits, and poor performance.

## Common Patterns

Recurring structural patterns (e.g. tri-set accessories, contrast pairs, prep supersets) described as architecture.

## Common Mistakes To Avoid

What this system explicitly rejects or what athletes get wrong when superficially copying it.

## What ATHLETE Should Borrow

Specific, engine-actionable principles that align with ATHLETE_METHOD and ENGINE.md.

## What ATHLETE Should Not Copy

Dogma, commercial structure, fixed calendars, or patterns that conflict with daily adaptation.

## Engine Translation

How these principles should affect ATHLETE modules:

### Decision Engine
Mission scoring, objective priority, training debt interaction, pain/readiness weighting.

### Session Builder
Blueprint component stacks, filler logic, time budget, deduplication, emergency fallbacks.

### Blueprint Selection
Which mission maps to which component architecture; optional vs required slots.

### Exercise Search
Intent matching, movement pattern, joint stress caps, equipment fallback, difficulty ceilings.

### Prescription Engine
Sets, reps, RPE, tempo, rest, load %, volume reduction rules, progression from session history.

### Readiness Engine
Which inputs matter most for this system's work; green/amber/red behaviour.

### Adaptation Engine
Pain activation, contraindications, swap rules, volume and load modification, explainability copy.
```

---

## Analysis Checklist

When reviewing a coach, system, or user-provided sample, extract answers for all 22 dimensions:

| # | Dimension | Schema section |
|---|-----------|----------------|
| 1 | Training philosophy | Core Philosophy |
| 2 | Session structure | Session Architecture |
| 3 | Weekly structure | Weekly Architecture |
| 4 | Warm-up style | Session Architecture (prep block) |
| 5 | Strength principles | Strength Strategy |
| 6 | Power principles | Power Strategy |
| 7 | Mobility principles | Mobility Strategy |
| 8 | Conditioning principles | Conditioning Strategy |
| 9 | Exercise selection principles | Exercise Selection Rules |
| 10 | Progression strategy | Progression Rules |
| 11 | Intensity strategy | Intensity Rules |
| 12 | Volume strategy | Volume Rules |
| 13 | Tempo usage | Prescription / Strength Strategy |
| 14 | RPE / autoregulation | Intensity Rules, Adaptation Rules |
| 15 | Superset / circuit style | Common Patterns, Session Architecture |
| 16 | Pain / adaptation philosophy | Adaptation Rules |
| 17 | Recovery philosophy | Weekly Architecture, Adaptation Rules |
| 18 | Common movement patterns | Movement Priorities |
| 19 | Common session components | Session Architecture |
| 20 | Things avoided | Common Mistakes To Avoid |
| 21 | What ATHLETE should borrow | What ATHLETE Should Borrow |
| 22 | What ATHLETE should not copy | What ATHLETE Should Not Copy |

Always complete **Engine Translation** after extraction.

---

## Quality Bar

A complete Coach DNA entry:

- Reads like an internal coaching manual, not a fan summary
- Contains zero verbatim paid programme content
- Names principles and structures, not branded exercise sequences
- Ends with concrete engine module guidance
- Cross-references [synthesis.md](./synthesis.md) where overlap exists
