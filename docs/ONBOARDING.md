# ATHLETE Intelligence Onboarding

> The first coaching session — not a registration form.

Version 1 · Source: `types/onboarding.ts` · `engine/onboardingEngine.ts`

---

## Philosophy

ATHLETE onboarding is a **coach assessing a new athlete**.

Every question exists because it improves a coaching decision downstream. Progressive disclosure prevents overwhelm. Skipping is allowed where the engine can infer safely.

```
Onboarding Input (12 sections)
        ↓
onboardingEngine.completeOnboarding()
        ↓
┌───────────────────────────────────────────────────────┐
│ Athlete Profile · Blueprint · Movement Profile        │
│ Training Debt · Readiness · Learning Profile          │
│ Coach Summary · Priorities · Assessment Schedule      │
└───────────────────────────────────────────────────────┘
        ↓
All coaching engines consume this model
```

---

## Sections

| # | Section | Required | Engine impact |
|---|---------|----------|---------------|
| 1 | Identity | Yes | Athlete profile, load estimates, timezone |
| 2 | Primary Goal | Yes | Blueprint routing, mission compatibility |
| 3 | Sport Profile | Optional | Sport override (running / hyrox / field) |
| 4 | Training History | Yes | Training age, progression ceilings |
| 5 | Equipment | Yes | Exercise selector, baseline tests |
| 6 | Schedule | Yes | Session duration, available days, density |
| 7 | Medical | Yes | Pain adaptation, contraindications |
| 8 | Lifestyle | Yes | Readiness baseline, recovery profile |
| 9 | Movement Assessment | Optional* | Movement engine levels, blueprint gates |
| 10 | Strength Assessment | Optional | Prescription baselines, baseline lifts |
| 11 | Conditioning Assessment | Optional | Conditioning debt, learning style |
| 12 | Athlete Mindset | Yes | Learning engine behaviour seeds |

\*Skipped patterns are inferred from training history — conservative defaults.

---

## Progressive Disclosure Rules

1. **One section at a time** — each section has `estimatedMinutes` in `ONBOARDING_SECTIONS`.
2. **Explain why** — every section includes `whyItMatters` for coach-voice UI copy.
3. **Skip paths** — movement, strength, and conditioning sections support skip without blocking completion.
4. **Medical gate** — `medicalClearance: false` forces conservative blueprint and readiness cap.
5. **Secondary goals** — refine debt and learning; primary goal drives blueprint.

---

## Types

### Input

```typescript
OnboardingInput {
  identity, goals, sport, history, equipment, schedule,
  medical, lifestyle, movement, strength, conditioning, mindset
}
```

### Output

```typescript
OnboardingResult {
  athlete: Athlete
  progress: AthleteProgress
  blueprint: BlueprintAssignment
  movementProfile: OnboardingMovementProfile
  trainingDebt: TrainingDebtSnapshot
  readinessBaseline: ReadinessBaseline
  learningProfile: AthleteLearningProfile
  coachSummary: CoachSummary
  coachingPriorities: CoachingPriority[]
  assessmentSchedule: AssessmentScheduleItem[]
}
```

Form metadata for future React UI: `ONBOARDING_SECTIONS`, `PRIMARY_GOAL_OPTIONS`, `EQUIPMENT_OPTIONS`.

---

## Engine API

| Function | Purpose |
|----------|---------|
| `completeOnboarding(input)` | Full pipeline — primary entry point |
| `generateInitialAthleteProfile(input)` | Core `Athlete` object |
| `assignBlueprint(input, athlete, state, movementProfile)` | Blueprint assignment |
| `calculateInitialTrainingDebt(...)` | Seed debt from gaps |
| `calculateInitialMovementScores(input)` | Movement assessments + strengths/opportunities |
| `calculateInitialReadiness(input, state)` | Lifestyle → readiness baseline |
| `calculateInitialLearningProfile(input, athleteId)` | Seed learning profile |
| `generateCoachSummary(...)` | Coach-voice summary text |
| `deriveCoachingPriorities(...)` | Ranked first priorities |
| `buildAssessmentSchedule(...)` | Week 1–4 reassessment plan |
| `buildInitialAthleteState(input)` | Day-zero `AthleteState` |
| `deriveTrainingAge(history)` | Beginner / intermediate / advanced |

---

## Data Flow

### 1 → Blueprint Engine

```
goals.primary + sport + movementProfile + medical
    → assignBlueprint()
    → selectBlueprint() with movement quality gates
    → BlueprintAssignment stored on athlete progress / session context
```

Primary goal routing:

| Primary Goal | Default Blueprint |
|--------------|-------------------|
| Hybrid Fitness | hybrid |
| Athletic Performance | performance |
| Strength | strength |
| Muscle Growth | hypertrophy |
| Fat Loss | fat-loss |
| Running | running |
| Hyrox | hyrox |
| Longevity | longevity |
| Return to Sport | return-to-sport |
| General Health | athletic-foundation |

Gates downgrade performance/hybrid → athletic-foundation when movement quality fails.

### 2 → Movement Engine

```
movement.patterns (or inferred from history)
    → calculateInitialMovementScores()
    → MovementAssessment[] with progressionLevel + quality scores
    → movementProfile.strengths / opportunities
```

Used by `movementEngine` for progression caps and quality gates on first sessions.

### 3 → Training Debt Engine

```
movementProfile.opportunities + conditioning gaps + pain
    → calculateInitialTrainingDebt()
    → TrainingDebtSnapshot with under_served entries
```

Seeds `progress.trainingDebt` and dimension scores (mobility, posterior chain, sprint, unilateral).

### 4 → Exercise Selector

```
athlete.equipmentAccess + contraindications + movementProfile
    → exercise search filters (equipment, pain areas, progression level)
```

Equipment from Section 5 directly maps to `Athlete.equipmentAccess`.

### 5 → Prescription Engine

```
strength assessment + baselineLifts + trainingAge
    → buildBaselineLiftsFromOnboarding()
    → Athlete.baselineLifts for load prescription
```

### 6 → Adaptation Engine

```
movementProfile + trainingDebt + readinessBaseline
    → initial dimension scores via first sessions
    → adaptation state populated post-session via sessionResults
```

Onboarding seeds the starting point; adaptation updates after completion.

### 7 → Learning Engine

```
mindset + schedule + lifestyle + enjoyed/disliked styles
    → calculateInitialLearningProfile()
    → AthleteProgress.learning
```

Seeds `behaviour`, `recovery` sensitivities, `preferredConditioningStyle`, and initial `insights`.

### 8 → Readiness Engine

```
lifestyle (sleep, stress) + medical pain
    → buildInitialAthleteState()
    → calculateInitialReadiness()
    → readinessBaseline for first check-in comparison
```

---

## Coach Summary

`generateCoachSummary()` produces structured output:

- **headline** — blueprint announcement
- **opportunities** — from movement gaps and debt
- **strengths** — from assessment + mindset + lifestyle
- **firstPhasePlan** — 4–6 week coaching intent
- **fullText** — ready for UI display

Example tone (from product spec):

> Based on your goals, experience and current movement profile, ATHLETE has selected the Hybrid Blueprint.
>
> Your greatest opportunities are:
> • Improve posterior-chain strength
> • Increase ankle mobility
> • Build sprint capacity
>
> Your strengths are:
> • Upper-body pulling
> • Consistency
> • Recovery
>
> Your first four weeks will prioritise movement quality, joint capacity and foundational strength before progressing toward higher power output.

---

## Legacy Compatibility

The existing `OnboardingFlow` UI uses `OnboardingDraft` (simplified 5-step flow).

| Legacy | New |
|--------|-----|
| `OnboardingDraft` | `toLegacyDraft(OnboardingInput)` |
| `buildAthleteFromDraft()` | `generateInitialAthleteProfile()` |
| `createEmptyOnboardingDraft()` | `createEmptyOnboardingInput()` |

Migrate UI incrementally — engine supports both paths.

---

## Usage

```typescript
import { createEmptyOnboardingInput } from "../types/onboarding";
import { completeOnboarding } from "../engine/onboardingEngine";

const input = createEmptyOnboardingInput();
input.identity.name = "Alex";
input.goals.primary = "hybrid_fitness";
// ... fill sections ...

const result = completeOnboarding(input);

// Persist
await saveAthlete(result.athlete);
await saveAthleteProgress(result.progress);
```

---

## Validation

- `isOnboardingInputValid(input)` — name, primary goal, equipment, training days, medical clearance
- `isOnboardingDraftValid(draft)` — legacy UI validation

---

## Remaining Work

- [ ] React form components per section (use `ONBOARDING_SECTIONS` metadata)
- [ ] Wire `completeOnboarding()` into `OnboardingFlow` replace of `buildAthleteFromDraft`
- [ ] Persist `OnboardingResult` metadata (blueprint, priorities) to Supabase schema
- [ ] Coach assessment mode UI for Section 9
- [ ] CI validation: progression/regression IDs in onboarding outputs
- [ ] Re-assessment triggers from `assessmentSchedule` after week N

---

## Related Docs

- [ATHLETE_METHOD.md](./ATHLETE_METHOD.md) — coaching hierarchy
- [ENGINE.md](./ENGINE.md) — pipeline architecture
- [knowledge/blueprints/](../knowledge/blueprints/) — blueprint definitions
