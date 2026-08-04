# ATHLETE AI Rules

Internal rules for every AI assistant, agent, and automated contributor working on this codebase.

**Read this document before writing code, generating exercises, or designing features.**

Related source-of-truth documents:

- [ATHLETE_METHOD.md](./ATHLETE_METHOD.md) — coaching philosophy
- [ENGINE.md](./ENGINE.md) — engine architecture and adaptation rules
- [VISION.md](./VISION.md) — product vision
- [COACHING_MANIFESTO.md](./COACHING_MANIFESTO.md) — condensed coaching principles

---

# Product Vision

ATHLETE is an adaptive coaching platform.

Not a workout app.

Not an exercise database.

Not a PDF programme generator.

Not a bodybuilding logbook.

Every feature must make the **Coach Engine** more intelligent — better at answering:

> What is the highest-value training decision for this athlete today?

If a proposed feature does not strengthen that question, it is out of scope or lower priority.

---

# Engineering Rules

## Architecture order

1. **Types first** — define the domain model before logic
2. **Engine second** — decision, readiness, blueprint, search, prescription
3. **UI third** — surfaces engine output; never embed coaching logic in components

## Modularity

- Never duplicate logic across `lib/`, `engine/`, and `app/`
- Shared athlete data lives in `data/`
- Engine functions are pure where possible; side effects belong at boundaries (storage, API)

## Session generation

- **Never hardcode workouts** as fixed exercise lists in UI or pages
- **Generate sessions** through: Athlete → Check-in → Readiness → Decision → Mission → Blueprint → Search → Prescription

## Domain separation (non-negotiable)

| Type | Contains |
|------|----------|
| **Exercise** | What the movement is — pattern, muscles, cues, joint stress, metadata |
| **Prescription** | How to perform it today — sets, reps, load, RPE, tempo, rest |
| **SessionExercise** | Exercise + Prescription + selection reason |

**Never store today's prescription inside an Exercise.**

Prescriptions are generated per session from athlete state, mission, baselines, and readiness.

## TypeScript

- Never break TypeScript
- Never remove existing functionality without explicit approval
- Prefer extending types over `any`

## Data layer

- Exercise library lives in `data/exercises/` by domain
- Export through `data/exercises/index.ts` as `EXERCISES`
- `data/exerciseLibrary.ts` re-exports for backward compatibility

---

# Coaching Rules

When implementing engine behaviour or selecting defaults:

1. **Always preserve intent** — if an exercise swaps, the mission and movement intent remain
2. **Prefer movement quality** over load when readiness or pain is compromised
3. **Prefer transferable athletic qualities** over isolation or aesthetics
4. **Choose exercises with purpose** — every library entry must justify its inclusion per ATHLETE_METHOD
5. **Never select an exercise because it is popular** — select because it satisfies intent, equipment, and joint-stress constraints

When pain is reported:

- Reduce risk first (load, ROM, joint stress, complexity)
- Preserve mission where possible
- Explain the adaptation

When readiness is low:

- Keep skill and mobility
- Reduce volume and high-risk power work
- Maintain habit and movement quality

---

# Exercise Rules

Every exercise in the library must contain rich metadata:

| Field | Purpose |
|-------|---------|
| `movementPattern` | Search and blueprint matching |
| `intents` | Mission and objective alignment |
| `equipment` | Alternative selection, athlete access |
| `primaryMuscles` / `secondaryMuscles` | Display and future analytics |
| `jointStress` | Pain and readiness filtering |
| `fatigueScore` / `recoveryScore` | Session density and fatigue management |
| `difficulty` | Progression and regression paths |
| `coachingCues` | In-session coach voice |
| `contraindications` | Safety filtering |
| `alternatives` | Same-intent swaps |
| `progressionOptions` / `regressionOptions` | Intelligent overload paths |

## Library curation

- ~200–300 **high-quality** exercises, not thousands
- No bodybuilding isolation fluff, novelty trends, or duplicate minor variations
- Organise by domain: strength, sprint, plyometrics, mobility, conditioning, carries, core, robustness, athletic
- Every exercise must earn its place per [ATHLETE_METHOD.md](./ATHLETE_METHOD.md)

---

# Session Generation Rules

The engine pipeline order is fixed:

```
Athlete
  ↓
Today's Check-In
  ↓
Readiness Engine        (calculated — never manually entered)
  ↓
Decision Engine
  ↓
Mission
  ↓
Blueprint
  ↓
Exercise Search
  ↓
Prescription Engine
  ↓
Workout
  ↓
Session Results
  ↓
Learning Engine         (future)
```

Do not skip layers. Do not bypass readiness for convenience. Do not put decision logic in React components.

**Need Alternative** must preserve mission, movement pattern, and intent — while allowing equipment-specific swaps and lower joint stress when pain exists.

---

# UX Rules

| Rule | Implementation |
|------|----------------|
| **Explain WHY** | Every mission, swap, and prescription shows reasons |
| **Minimise typing** | Sliders, toggles, set logging — not forms |
| **One primary action per screen** | Especially in session flow |
| **Duolingo simplicity** | One set at a time; clear progress |
| **Apple quality** | Spacing, typography, dark premium aesthetic |
| **Coach personality** | Cues, tips, plain-language decisions — not gym bro shorthand |
| **No unnecessary complexity** | If a feature needs a manual, simplify it |

Check-in collects observable state — not readiness scores.

Equipment selection belongs at **exercise alternative** time, not daily check-in.

---

# AI Behaviour

When unsure, choose the option that improves:

1. **Athletic capability**
2. **Movement quality**
3. **Long-term health**
4. **Adaptability** of the system
5. **Maintainability** of the codebase

## Never

- Build generic fitness features (meal plans, bro-split templates, exercise-of-the-day)
- Drift toward bodybuilding software (muscle-group splits, pump chasing, vanity metrics as primary)
- Optimise for novelty (new exercises, gimmicky UI, trend programming)
- Scrape or bulk-import exercise databases without curation
- Hardcode sessions in pages or components
- Store prescription data on Exercise types
- Ignore pain, readiness, or training debt in engine logic
- Add features that cannot explain **why** to the athlete

## Always

- Read ATHLETE_METHOD, ENGINE, and VISION before substantial changes
- Preserve existing engine contracts (decision, blueprint, search, coach lab)
- Match existing TypeScript patterns and folder conventions
- Write internal docs when philosophy or architecture changes
- Ask: *Does this make the athlete more capable?*

---

# Pull Request Checklist (AI self-review)

Before completing work, verify:

- [ ] Aligns with ATHLETE_METHOD mission and principles
- [ ] Engine logic lives in `engine/`, not UI
- [ ] Exercise / Prescription / SessionExercise separation preserved
- [ ] No hardcoded workout lists in app layer
- [ ] New exercises include full metadata and coaching justification
- [ ] UI explains decisions where relevant
- [ ] TypeScript build passes
- [ ] Coach Lab and existing flows still work

---

# Document Authority

When documents conflict, resolve in this order:

1. **ATHLETE_METHOD.md** — coaching philosophy
2. **AI_RULES.md** — engineering and AI behaviour (this document)
3. **ENGINE.md** — engine specification
4. **VISION.md** — product vision
5. **BACKLOG.md** — planned work (lowest authority)

If a user request conflicts with ATHLETE_METHOD, implement the method-aligned solution and note the tradeoff — do not silently build generic fitness software.
