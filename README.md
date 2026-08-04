# ATHLETE OS

Adaptive coaching engine for human performance — not a workout app.

ATHLETE answers one question every day:

> What is the highest-value training decision for this athlete today?

---

## Source of Truth (read first)

Before contributing code, features, or exercises, read these documents in order:

| Document | Purpose |
|----------|---------|
| **[docs/ATHLETE_METHOD.md](./docs/ATHLETE_METHOD.md)** | Coaching philosophy, movement model, programming principles, approved influences |
| **[docs/AI_RULES.md](./docs/AI_RULES.md)** | Rules for AI assistants and engineers — architecture, coaching, UX, exercise curation |
| **[docs/VISION.md](./docs/VISION.md)** | Product vision and principles |
| **[docs/ENGINE.md](./docs/ENGINE.md)** | Engine architecture, objects, adaptation rules |
| **[docs/COACHING_MANIFESTO.md](./docs/COACHING_MANIFESTO.md)** | Condensed coaching manifesto |

**ATHLETE_METHOD.md** and **AI_RULES.md** are the authoritative documents for all future AI-generated features. If implementation choices conflict with generic fitness conventions, these documents win.

---

## Architecture Overview

```
Athlete → Check-In → Readiness → Decision → Mission → Blueprint
  → Exercise Search → Prescription → Workout → Session Results → Learning
```

Key separation:

- **Exercise** — movement definition and metadata (`data/exercises/`)
- **Prescription** — today's sets, load, RPE, tempo (`engine/prescription.ts`)
- **SessionExercise** — exercise + prescription + selection reason

Sessions are **generated**, not hardcoded.

---

## Project Structure

```
app/              Next.js routes (dashboard, session, coach-lab)
components/       UI components
data/             Athlete seed data, objectives, exercise library
docs/             Source-of-truth documentation
engine/           Decision, readiness, blueprint, search, prescription
lib/              Client state, helpers
types/            Domain types
```

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Routes:

- `/` — Dashboard and daily check-in
- `/session` — Set-by-set workout experience
- `/coach-lab` — Engine sandbox for developers

```bash
npm run build    # Production build + TypeScript check
```

---

## Exercise Library

Curated performance library (~200 exercises) in `data/exercises/`, organised by domain:

strength · sprint · plyometrics · mobility · conditioning · carries · core · robustness · athletic

Every exercise includes movement pattern, intents, joint stress, cues, alternatives, progressions, and regressions. See **ATHLETE_METHOD.md** for curation philosophy.

---

## Contributing

1. Read **ATHLETE_METHOD.md** and **AI_RULES.md**
2. Preserve engine modularity — types first, engine second, UI third
3. Never hardcode workouts; never store prescriptions on Exercise types
4. Every coaching decision should be explainable to the athlete
5. Do not add generic bodybuilding or novelty fitness features

---

## Related Docs

- [docs/BACKLOG.md](./docs/BACKLOG.md) — planned work
