# ATHLETE OS Engine

ATHLETE OS is an adaptive coaching engine, not a fixed workout app.

Its job is to answer one question:

> What is the highest-value training decision for this athlete today?

## Core Philosophy

The engine does not blindly follow a calendar.

It manages training priorities, athlete state, and training debt.

The objective is never abandoned unless the cost outweighs the benefit. The method changes before the mission changes.

## Core Objects

### Pipeline Architecture

The coaching engine processes decisions in this order:

```
Onboarding (once)
    ↓
Daily Check-In (Daily Coach Engine)
    ↓
Blueprint Engine (training strategy)
    ↓
Movement Engine (movement requirements & quality)
    ↓
Training Debt Engine (coaching memory)
    ↓
Exercise Knowledge Graph (exercise metadata)
    ↓
Exercise Search
    ↓
Prescription Engine
    ↓
Session Builder
    ↓
Completed Session
    ↓
Adaptation Engine
    ↓
Learning Engine
    ↓
Updated Athlete Model
```

| Stage | Module | Responsibility |
|-------|--------|----------------|
| Onboarding | `engine/onboardingEngine.ts` | Initial athlete profile, blueprint, debt, learning seeds |
| Daily Check-In | `engine/checkinEngine.ts` | Recovery, readiness, pain, session modifiers, coach message |
| Readiness (legacy) | `engine/readiness.ts` | Score from `AthleteState` — used inside check-in blend |
| Blueprint Engine | `engine/blueprintEngine.ts` | Active training strategy selection |
| Movement Engine | `engine/movementEngine.ts` | Requirements, quality gates, progression ranking |
| Training Debt Engine | `engine/trainingDebtEngine.ts` | Under-served qualities, patterns, objectives over time |
| Exercise Knowledge Graph | `engine/exerciseGraph.ts` | Single source of truth for exercise metadata |
| Exercise Search | `engine/exerciseSelector.ts` | Rank and select exercises from movement requirements |
| Prescription Engine | `engine/prescriptionEngine.ts` | Sets, reps, RPE, tempo, rest, load strategy (no exercise selection) |
| Session Builder | `engine/sessionBuilder.ts` | Assemble session from blueprint + search |
| Adaptation Engine | `engine/adaptationEngine.ts` | Post-session physiological model updates |
| Learning Engine | `engine/learningEngine.ts` | Athlete-specific coaching profile and insights |
| Pain Adaptation | `engine/painAdaptation.ts` | Pain activation, swaps, volume mods (pre-session) |
| Session Completion | `engine/sessionResults.ts` | Adaptation → Learning pipeline bridge |

**Knowledge:** [knowledge/blueprints/](../knowledge/blueprints/) · [knowledge/movement-library/](../knowledge/movement-library/) · [knowledge/engine-rules/](../knowledge/engine-rules/) · [DAILY_CHECKIN.md](./DAILY_CHECKIN.md) · [ONBOARDING.md](./ONBOARDING.md)

### Athlete

The athlete is the person using the system.

Includes:

- Goals

- Age, height, weight

- Training age

- Baseline lifts

- Injury history

- Available training days

- Equipment access

- Preferences

### Athlete State

State changes day to day.

Includes:

- Sleep

- Energy

- Stress

- Pain

- Available time

- Equipment available

- Last session result

- Missed sessions

- Readiness

### Training Objective

An objective is a training priority.

Examples:

- Lower strength

- Upper strength

- Power

- Zone 2

- Calisthenics skill

- Mobility

- Conditioning

Each objective has:

- Priority

- Deadline

- Fatigue cost

- Recovery cost

- Can merge

- Can defer

- Status

### Training Debt

Training debt is the gap between planned priorities and completed priorities.

If an objective is missed, debt increases.

The engine decides whether to:

- Move it

- Merge it

- Reduce it

- Drop it

- Carry it forward

## Decision Hierarchy

The engine decides in this order:

1. Safety

2. Recovery

3. Long-term goal

4. Weekly objectives

5. Performance quality

6. Fatigue management

7. Preference

Safety always wins.

## Adaptation Rules

### Missed Session

If a session is missed:

- Preserve high-priority objectives

- Drop or reduce low-priority accessories

- Avoid cramming excessive volume into the next session

- Rebuild the weekly queue

### Missed Exercise

If a main lift or high-priority exercise is missed:

- Preserve the movement intent if possible

- Add it later only if recovery allows

If a low-priority accessory is missed:

- Do not automatically add it back

### Equipment Unavailable

The engine replaces exercises by matching:

- Training intent

- Movement pattern (Movement Engine requirement)

- Primary goal

- Joint stress

- Available equipment

- Progression level (regression chain)

### Pain Flag

If pain is high:

- Reduce load

- Reduce range if needed

- Swap to lower-stress variation

- Preserve the objective where possible

### Poor Readiness

If readiness is low:

- Keep skill and mobility

- Reduce volume

- Avoid high-risk power work

- Maintain habit and movement quality

## Weekly Objective Queue

The app does not think mainly in fixed days.

It thinks in objectives.

Example weekly queue:

1. Lower strength

2. Upper strength

3. Power

4. Zone 2

5. Calisthenics skill

6. Mobility

Completed objectives are removed.

Missed objectives remain or are reprioritized.

## Engine API Goal

Current session build entry:

```ts
const { session, reasons } = buildSession({
  athlete,
  state,
  mission,
  exercisePerformance,
});
```

Blueprint Engine (v1 — implemented):

```ts
import {
  selectBlueprint,
  explainBlueprintSelection,
  shouldSwitchBlueprint,
  getBlueprintPriorityScores,
  buildBlueprintDecisionInput,
} from "./engine/blueprintEngine";

const assignment = selectBlueprint(
  buildBlueprintDecisionInput(athlete, state, {
    currentBlueprintId: "performance",
    movementQuality: { overallPass: true, jointCapacityPass: true },
    consecutiveRedSessions: 0,
  })
);
// assignment: { blueprintId, confidence, reasons, warnings, downgradedFrom?, ... }
```

Movement layer consumes blueprint assignment:

```ts
import {
  getMovementRequirementsForBlueprint,
  getRankedRequirementsForAthlete,
  evaluateMovementQuality,
  shouldProgressMovement,
  shouldRegressMovement,
} from "./engine/movementEngine";

const ranked = getRankedRequirementsForAthlete(athlete, state, {
  missionIntent: mission.id,
  blueprintId: assignment.blueprintId,
});
```

Exercise Selection v2 (implemented):

```ts
import {
  selectExerciseForRequirement,
  selectExercisesForBlueprint,
  rankExerciseCandidates,
  explainExerciseSelection,
  deriveExerciseSelectionLimits,
} from "./engine/exerciseSelector";

const limits = deriveExerciseSelectionLimits(athlete, state);
const { slots, reasons } = selectExercisesForBlueprint({
  athlete,
  state,
  readiness,
  mission,
  blueprintId: assignment.blueprintId,
  missionIntent: sessionBlueprint.mission,
  movementRequirements: ranked,
  sessionComponents: sessionBlueprint.components,
  maxJointStress: limits.maxJointStress,
  maxDifficulty: limits.maxDifficulty,
});
```

Prescription Engine (implemented):

```ts
import {
  prescribeExercise,
  prescribeSession,
  determineSets,
  determineReps,
  determineTempo,
  determineRest,
  determineRPE,
  determineLoadStrategy,
  determineDensity,
} from "./engine/prescriptionEngine";

const { exercises, prescriptionReasons } = prescribeSession({
  blueprintId: assignment.blueprintId,
  athlete,
  state,
  readiness,
  mission,
  slots,
  exercisePerformance,
});
```

`prescribeExercise()` receives blueprint, movement requirement, selected exercise, athlete, readiness, recovery, training age, pain, and previous session history — and returns **how** that exercise should be trained today (sets, reps, tempo, RPE, rest, load strategy, coaching/progression/regression notes).

Autoregulation tiers:

| Readiness | Prescription behaviour |
|-----------|------------------------|
| Green | Normal blueprint prescription |
| Amber | Reduce sets, load, conditioning; keep primary intent |
| Red | Movement quality, mobility, recovery, aerobic — no maximal loading |

`buildSession()` runs: Blueprint Engine → Movement Engine → **Training Debt Engine** → Exercise Selector → Prescription Engine → Session Builder.

`engine/prescription.ts` remains a backward-compatible shim for legacy callers (session page, session density).

### Training Debt Engine (implemented)

Training debt is **coaching memory**, not punishment. It tracks what athletic qualities, movement patterns, and objectives are under-served over time.

**Module:** `engine/trainingDebtEngine.ts` · **Types:** `types/trainingDebt.ts`

**Debt hierarchy (non-negotiable):**

```
Safety > Readiness > Movement Quality > Debt
```

Debt boosts never override pain constraints, red readiness, or movement quality gates.

**Tracked dimensions:**

| Dimension | Examples |
|-----------|----------|
| Blueprint debt | Strategy-aligned objective carry-forward |
| Movement pattern debt | squat, hinge, lunge, sprint, locomotion |
| Athletic quality debt | strength, power, mobility, endurance |
| Specialty debt | unilateral, posterior chain, conditioning, recovery |

**API:**

```ts
import {
  calculateTrainingDebt,
  calculateMovementDebt,
  calculateQualityDebt,
  calculateObjectiveDebt,
  rankTrainingDebt,
  explainTrainingDebt,
  applyDebtToMissionPriority,
  applyDebtToMovementPriority,
  debtFillerPriorities,
} from "./engine/trainingDebtEngine";

const debt = calculateTrainingDebt({
  athlete,
  state,
  readiness,
  blueprintId: assignment.blueprintId,
  objectives,
  movementRequirements: ranked,
  history: {
    completedSessions: sessionHistory,
    missedSessions,
    persistedDebt: progress.trainingDebt,
  },
});

const adjustedMovement = applyDebtToMovementPriority(ranked, debt, { readiness, state });
const missionBoost = applyDebtToMissionPriority(debt, {
  missionId: mission.id,
  missionIntent: mission.intent,
  readiness,
  state,
});
```

`engine/trainingDebt.ts` keeps the legacy `calculateTrainingDebt(objectives, persistedDebt)` signature for Dashboard objective carry-forward.

### Training Debt Engine — Manual Test Scenarios

| # | Scenario | Inputs | Expected behaviour |
|---|----------|--------|-------------------|
| 1 | Missed lower session | `missedSessions: [{ objectiveIntent: "develop_force", ... }]` | `strengthDebt` and squat/hinge/lunge `movementDebt` increase |
| 2 | Skipped mobility repeatedly | 2+ completed sessions with mobility misses / low completion | `mobilityDebt` rises; mobility requirement moves earlier in `applyDebtToMovementPriority` |
| 3 | High power debt + green readiness | No jump/throw in history, `readiness.status: "green"` | `powerDebt` high; `debtFillerPriorities` includes `power` |
| 4 | High power debt + red readiness | Same history, `readiness.status: "red"` | Power pattern boosts capped; no intense plyo priority; `safetyCapped: true` |
| 5 | High recovery debt | Red readiness + high RPE history | `recoveryDebt` elevated; session reasons note reduced intensity emphasis |

Example:

```ts
import { calculateTrainingDebt } from "./engine/trainingDebtEngine";

const debt = calculateTrainingDebt({
  athlete,
  state,
  readiness,
  blueprintId: "strength",
  objectives: [lowerForceObjective],
  history: {
    completedSessions: [],
    missedSessions: [
      {
        objectiveId: "lower-strength",
        objectiveIntent: "develop_force",
        missedAt: new Date().toISOString(),
      },
    ],
  },
});
// debt.strengthDebt > 0 && debt.movementDebt.squat > 0
```

### Blueprint Engine — Manual Test Scenarios

No automated test runner is configured. Verify `selectBlueprint()` with these inputs in Coach Lab or a REPL:

| Scenario | Athlete / state inputs | Expected `blueprintId` |
|----------|------------------------|-------------------------|
| Advanced + high readiness + low pain | `trainingAge: "advanced"`, goals `["athletic_performance"]`, green readiness (sleep 8h, energy 9, no pain) | `performance` or `hybrid` (if readiness not green) |
| Beginner | `trainingAge: "beginner"`, any goal | `athletic-foundation` |
| Hip pain 7/10 | `state.pain.hip = { hasPain: true, severity: 7 }` | `return-to-sport` |
| Low readiness + performance goal | `athletic_performance` goal, readiness red (sleep 4h, energy 3, stress 9) | `hybrid` or `longevity` (age ≥ 55) |
| Fat loss goal | goals `["lose_fat"]`, intermediate, no pain | `fat-loss` (with strength-preservation warning) |

Example assertions:

```ts
// Hip pain 7/10
selectBlueprint(buildBlueprintDecisionInput(athlete, {
  ...state,
  pain: { ...state.pain, hip: { hasPain: true, severity: 7 } },
})).blueprintId === "return-to-sport";

// Beginner
selectBlueprint(buildBlueprintDecisionInput(
  { ...athlete, trainingAge: "beginner" },
  state
)).blueprintId === "athletic-foundation";
```

// debt.strengthDebt > 0 && debt.movementDebt.squat > 0
```

### Exercise Knowledge Graph (implemented)

Single source of truth for exercise metadata — **not** a workout library.

**Knowledge:** [knowledge/exercise-graph/](../knowledge/exercise-graph/) · **Types:** `types/exerciseGraph.ts` · **Resolver:** `engine/exerciseGraph.ts`

Every exercise in `data/exercises/` auto-resolves to an `ExerciseGraphNode` at runtime. Engines consume graph metadata; legacy `Exercise` fields remain for backward compatibility.

**API:**

```ts
import {
  resolveExercise,
  getExerciseGraph,
  getExerciseGraphRegistry,
  exerciseFulfillsMovementRequirement,
  getPrescriptionGraphProfile,
  registerExerciseGraphOverrides,
} from "./engine/exerciseGraph";

const { exercise, graph } = resolveExercise(exerciseFromLibrary);
// graph.fatigueCost, graph.transferScore, graph.blueprintCompatibility, etc.
```

**Engine integration:**

| Engine | Graph usage |
|--------|-------------|
| Exercise Selector | Pattern, intent, equipment, joint stress, fatigue, transfer score |
| Movement Engine | `evaluateExerciseForMovementRequirement()`, `rankExercisesForMovementRequirement()` |
| Prescription Engine | `getPrescriptionGraphProfile()` — category, quality, load bearing |

**Migration:** See [knowledge/exercise-graph/schema.md](../knowledge/exercise-graph/schema.md) — Steps 1–3 complete; per-exercise overrides (Step 4) pending.

### Exercise Selection v2 — Manual Test Scenarios

No automated test runner is configured. Verify via `rankExerciseCandidates()` / `selectExercisesForBlueprint()` or inspect `buildSession().reasons`:

| Scenario | Inputs | Expected behaviour |
|----------|--------|-------------------|
| Hip pain | `state.pain.hip = { hasPain: true, severity: 7 }` | Avoids exercises with `jointStress.hip: "high"`; prefers low hip stress; may select regressions |
| No barbell | `equipmentAccess` without `"barbell"` | Ranks dumbbell/kettlebell/bodyweight higher; barbell exercises score negative on equipment |
| Beginner | `trainingAge: "beginner"`, green readiness | `maxDifficulty` capped at 3; prefers `difficulty` 1–2 exercises |
| Advanced + green readiness | `trainingAge: "advanced"`, sleep 8h, energy 9 | Higher-transfer exercises (`strength`, `power`, `skill`) score bonus; higher difficulty eligible |

Example ranking check:

```ts
import { rankExerciseCandidates, deriveExerciseSelectionLimits } from "./engine/exerciseSelector";

const limits = deriveExerciseSelectionLimits(
  { ...athlete, trainingAge: "beginner" },
  state
);
const ranked = rankExerciseCandidates(
  { id: "t", pattern: "squat", qualities: ["strength"], intent: "develop_lower_force", priority: "required", rationale: "test" },
  { athlete, state, readiness, blueprintId: "strength", missionIntent: "develop_lower_force", ...limits }
);
// ranked[0].exercise.difficulty should be <= 3 for beginner
```

### Prescription Engine — Manual Test Scenarios

Verify via `prescribeExercise()` / `prescribeSession()` or inspect `buildSession().reasons`:

| Scenario | Inputs | Expected behaviour |
|----------|--------|-------------------|
| Strength blueprint | `blueprintId: "strength"`, green readiness | 3–6 reps, long rest, autoregulated load, higher RPE |
| Power blueprint | `blueprintId: "performance"`, green readiness | Low reps, explosive intent, complete recovery |
| Hypertrophy blueprint | `blueprintId: "hypertrophy"` | Moderate reps, controlled tempo, moderate rest |
| Return to sport | `blueprintId: "return-to-sport"`, hip pain | Submax loading, technique emphasis, regression notes |
| Red readiness | `readiness.status: "red"` | Reduced sets, no max loading, mobility/recovery bias |
| Amber readiness | `readiness.status: "amber"` | Trimmed volume, same intent, sustainable pace |

Example:

```ts
import { prescribeSession } from "./engine/prescriptionEngine";

const { exercises } = prescribeSession({
  blueprintId: "strength",
  athlete,
  state,
  readiness,
  slots: [{ exercise, requirement, selectionReason: "test" }],
});
// exercises[0].prescription.sets should be reduced when readiness is red
```

### Adaptation Engine (implemented)

The Adaptation Engine updates the **athlete model** after every completed session. It does **not** generate the next workout.

**Module:** `engine/adaptationEngine.ts` · **Types:** `types/adaptation.ts`

**Tracks:** strength, power, mobility, conditioning, movement quality, joint capacity, sprint/jump exposure, posterior chain, unilateral capacity, recovery, fatigue, training debt, blueprint progress.

**Data flow / session feedback loop:**

```
Session completed (set logs + RPE + pain)
    ↓
processCompletedSession()
    ↓
calculateAdaptation() + calculateFatigue() + calculateRecovery()
    ↓
calculateProgression() / calculateRegression()
    ↓
recommendBlueprintSwitch() + recommendMovementFocus() + recommendRecoveryFocus()
    ↓
Updated AthleteProgress (objectives, debt, history, exercisePerformance, adaptation)
    ↓
processLearning() — athlete-specific coaching profile
    ↓
Updated AthleteProgress.learning
    ↓
Next check-in → Readiness → Blueprint → Movement → Debt → Session Builder
```

Adaptation is **slow and deterministic** — scores move in small deltas; fatigue accumulates and dissipates gradually.

**API:**

```ts
import {
  processCompletedSession,
  calculateAdaptation,
  calculateFatigue,
  calculateRecovery,
  calculateProgression,
  calculateRegression,
  recommendBlueprintSwitch,
  recommendMovementFocus,
  recommendRecoveryFocus,
} from "./engine/adaptationEngine";

const outcome = processCompletedSession({
  athlete,
  state,
  progress,
  result: completedSessionResult,
  blueprintId: "strength",
});

// outcome.progress.adaptation — updated athlete model
// outcome.coachNotes — coach-facing summary
// outcome.nextSessionRecommendations — what should change next (not a workout)
```

`engine/sessionResults.processSessionCompletion()` runs **Adaptation → Learning** when `athlete` and `state` are provided.

### Learning Engine (implemented)

The Learning Engine answers: **"What have we learned about THIS athlete?"**

It does **not** measure physiological adaptation (that is the Adaptation Engine). It builds an evolving **coaching profile** unique to every athlete.

**Module:** `engine/learningEngine.ts` · **Types:** `types/learning.ts`

**Learning hierarchy:**

```
Safety > Readiness > Pain > Preference
```

Never learn from one session. Require repeated evidence (`MIN_EVIDENCE = 3`). Recent behaviour weighted higher. Old observations decay gradually.

**Profile schema (`AthleteLearningProfile`):**

| Sub-profile | Tracks |
|-------------|--------|
| `exercisePreferences` | Favourites, skips, failures, equipment |
| `movementPreferences` | Strong/weak patterns, quality trends, pain |
| `recovery` | Recovery time by session type, sleep/stress sensitivity |
| `adaptation` | Stimulus response, fast/average/slow responder |
| `behaviour` | Consistency, compliance, duration, RPE |
| `insights` | Natural-language coach insights |
| `events` | Weighted learning event log |

**API:**

```ts
import {
  processLearning,
  updateExercisePreferences,
  updateMovementProfile,
  updateRecoveryProfile,
  updateAdaptationProfile,
  updateBehaviourProfile,
  generateCoachInsights,
  recommendExerciseBias,
  recommendMovementBias,
  recommendRecoveryBias,
  recommendBlueprintBias,
} from "./engine/learningEngine";

const learning = processLearning({
  athlete,
  state,
  progress,
  result: completedSessionResult,
  blueprintId: "strength",
  adaptation: adaptationOutcome.adaptation,
  exerciseOutcomes: adaptationOutcome.calculation.exerciseOutcomes,
});

// progress.learning — attached to athlete model
// learning.newInsights — coach-facing observations
// learning.recommendations — bias signals for future engines
```

**Bias exports** return score adjustments (−50 to +50) for exercise selection, movement ranking, recovery emphasis, and blueprint routing. Future engines can call these without re-processing history.

### Learning Engine — Manual Test Scenarios

| # | Scenario | Expected learning |
|---|----------|-------------------|
| 1 | Athlete repeatedly skips conditioning | `behaviour.conditioningCompliance` drops; conditioning preference decreases; insight on low-interference conditioning |
| 2 | 8 sessions of successful unilateral work | `movementPreferences.lunge` / `step` favour unilateral; insight favours unilateral progressions |
| 3 | Repeated shoulder pain on overhead work | `painPatterns.shoulder` increases; overhead exercises avoided; landmine preferred |
| 4 | Completes 45-min sessions; skips last 20 min of 60-min sessions | `preferredSessionDurationMinutes` adjusts toward ~45; duration insight generated |
| 5 | Poor recovery after heavy lower-body | `recovery.recoveryAfterLowerBody` increases; recovery bias recommends extra restoration |

Example:

```ts
import { processLearning, recommendExerciseBias } from "./engine/learningEngine";

const { profile } = processLearning({ athlete, state, progress, result, blueprintId });
const bias = recommendExerciseBias({
  profile,
  exerciseId: "landmine-press",
  pattern: "push",
  category: "strength",
  equipment: ["barbell"],
  state,
});
// bias > 0 when landmine tolerated better than overhead
```

**Future extension opportunities:**

- Wire `recommendExerciseBias()` into `exerciseSelector.rankExerciseCandidates()`
- Wire `recommendMovementBias()` into `movementEngine.rankMovementPriorities()`
- Wire `recommendRecoveryBias()` into `prescriptionEngine` and `sessionBuilder`
- Wire `recommendBlueprintBias()` into `blueprintEngine.selectBlueprint()`
- Persist `AthleteLearningProfile` when database layer is added
- Nutrition and motivation placeholders ready for check-in fields

### Adaptation Engine — Manual Test Scenarios

| # | Scenario | Inputs | Expected behaviour |
|---|----------|--------|-------------------|
| 1 | Exceeded prescription | 2+ exercises with actual RPE ≤ target − 1.5, completion ≥ 85% | `progressionFlags` include strength; `nextSessionRecommendations` includes `progress_load` |
| 2 | Multiple failures | 2+ exercises skipped or missed sets | `regressionFlags` raised; `reduce_load` recommendation |
| 3 | Pain increase | `postSessionState` with pain ≥ 4 | `joint_capacity` score drops; recovery focus includes `pain_free_rom` |
| 4 | Mobility skipped | Mobility exercise with 0 completed sets | `mobility` dimension decreases; mobility debt message in coach notes |
| 5 | 3 strong sessions | `consecutiveStrongSessions ≥ 3`, blueprint progress ≥ 70 | `recommendBlueprintSwitch().shouldSwitch` may be true (upgrade chain) |
| 6 | 3 weak sessions | `consecutiveWeakSessions ≥ 3` or fatigue ≥ 75 | Blueprint regression recommendation |

Example:

```ts
import { processCompletedSession } from "./engine/adaptationEngine";

const outcome = processCompletedSession({
  athlete,
  state,
  progress,
  result,
  blueprintId: "strength",
});
// outcome.adaptation.fatigue increased after hard session
// outcome.adaptation.recovery reflects sleep/soreness/stress
```

Eventually the full pipeline:

```ts
const session = buildSession({ athlete, state, mission });
const outcome = processSessionCompletion(progress, result, { athlete, state });
// outcome.progress.adaptation + outcome.progress.learning updated
```