# Movement Engine Rules

> 75+ implementable rules for ATHLETE's movement layer — the coaching intelligence between blueprint strategy and exercise selection.

**Authority:** `types/movement.ts` · `engine/movementEngine.ts` · `engine/exerciseSearch.ts` · `engine/sessionBuilder.ts`

**Core belief:** Movement before exercise. Intent persists. Quality gates load.

---

## Movement Before Exercise

### RULE M001
**Name:** Pattern Before Tool
**Purpose:** Ensure the engine resolves *what movement* is needed before *which exercise* fills the slot.
**Trigger:** Any session build or exercise search initiated from a `SessionComponent`.
**Engine Action:** Resolve `MovementRequirement` from blueprint context first; pass `MovementPattern` into `ExerciseSearchCriteria.movementPattern` — never search by exercise name or category alone.
**Priority:** Critical
**Module:** engine/sessionBuilder.ts

### RULE M002
**Name:** Requirements Precede Search
**Purpose:** Blueprint strategy must translate to ranked movement requirements before the exercise library is queried.
**Trigger:** `buildSession()` or `getRankedRequirementsForAthlete()` called.
**Engine Action:** Call `getMovementRequirementsForBlueprint(blueprintId, ctx)` then `rankMovementPriorities()`; only then map components to search criteria.
**Priority:** Critical
**Module:** engine/movementEngine.ts

### RULE M003
**Name:** Component Pattern Binding
**Purpose:** Every session component declares a movement pattern — the engine does not infer pattern from exercise after the fact.
**Trigger:** `SessionComponent.movementPattern` present on blueprint component.
**Engine Action:** Set `ExerciseSearchCriteria.movementPattern` directly from component; do not override with exercise library defaults.
**Priority:** Critical
**Module:** engine/sessionBuilder.ts

### RULE M004
**Name:** Quality Dimensions Inform Selection
**Purpose:** Movement quality is a filter on progression level, not a post-hoc label.
**Trigger:** `MovementAssessment` available for athlete-pattern pair.
**Engine Action:** Map failing `MovementQualityDimension` scores to `maxProgressionLevel` cap and `maxDifficulty` before search.
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M005
**Name:** Athletic Qualities Tag Requirements
**Purpose:** Each `MovementRequirement.qualities` entry explains *why* the pattern matters today — not just that it appears on the list.
**Trigger:** Requirement generated from `BLUEPRINT_BASE_REQUIREMENTS`.
**Engine Action:** Preserve `AthleticQuality[]` on requirement; use debt weighting in `rankMovementPriorities()` via `athleticDebt`.
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M006
**Name:** Intent Travels With Pattern
**Purpose:** The training lesson (`TrainingIntent`) stays attached to the movement requirement through search and prescription.
**Trigger:** `MovementRequirement.intent` set on blueprint requirement.
**Engine Action:** Pass requirement intent as `ExerciseSearchCriteria.intent` unless component overrides with `searchIntent`.
**Priority:** High
**Module:** engine/sessionBuilder.ts

### RULE M007
**Name:** No Orphan Exercises
**Purpose:** An exercise selected without a movement pattern match is a coaching failure — the tool must serve the pattern.
**Trigger:** `findExercises()` returns candidates where `exercise.movementPattern !== criteria.movementPattern`.
**Engine Action:** Hard-filter mismatched patterns; if zero matches, invoke fallback chain — do not silently accept wrong-pattern tools.
**Priority:** Critical
**Module:** engine/exerciseSearch.ts

### RULE M008
**Name:** Difficulty Follows Progression Level
**Purpose:** `ProgressionLevel` (1–5) caps exercise `difficulty` — movement competence gates complexity.
**Trigger:** Requirement has `maxProgressionLevel` or `maxSkillDemand` set.
**Engine Action:** Set `ExerciseSearchCriteria.maxDifficulty` to the lower of readiness cap and requirement `maxProgressionLevel`.
**Priority:** High
**Module:** engine/sessionBuilder.ts

### RULE M009
**Name:** Prep Is Training
**Purpose:** Locomotion and mobility patterns are valid movement requirements — not filler to skip when time is tight.
**Trigger:** Blueprint includes `locomotion` or `mobility` as `required` priority.
**Engine Action:** Resolve prep patterns before main strength/power slots in session ordering; do not demote to optional without readiness or pain trigger.
**Priority:** High
**Module:** engine/sessionBuilder.ts

### RULE M010
**Name:** Movement Context Assembly
**Purpose:** All movement decisions share one context object — no scattered state reads.
**Trigger:** Engine needs blueprint, readiness, pain, or equipment for movement logic.
**Engine Action:** Build `MovementEngineContext` via `buildMovementEngineContext(athlete, state, overrides)` and pass downstream.
**Priority:** High
**Module:** engine/movementEngine.ts

---

## Pain Preserves Intent

### RULE M011
**Name:** Pain Does Not Cancel Intent
**Purpose:** When pain flares, swap the tool and joint stress — keep the same `TrainingIntent` and pattern family.
**Trigger:** `painSeverity > 3` on involved area OR `MovementGateResult.gateId === "pain_threshold"` failed.
**Engine Action:** Regress `ProgressionLevel` and tighten `maxJointStress`; do not change `MovementRequirement.intent`.
**Priority:** Critical
**Module:** engine/movementEngine.ts

### RULE M012
**Name:** Pain Threshold Gate
**Purpose:** Pain above coaching threshold is a hard stop for progression — not a rep to push through.
**Trigger:** `MovementAssessment.painSeverity > 3`.
**Engine Action:** `evaluateMovementQuality()` returns `pain_threshold` gate failed with message: *"Pain above 3/10 — regress while preserving intent."*
**Priority:** Critical
**Module:** engine/movementEngine.ts

### RULE M013
**Name:** Monitor Zone Pain
**Purpose:** Pain 1–3/10 allows continued work with reduced stress and explicit monitoring.
**Trigger:** `MovementAssessment.painSeverity` between 1 and 3 inclusive.
**Engine Action:** Pass `pain_threshold` gate; cap `maxJointStress` to `"low"` for affected joints; add explainability reason.
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M014
**Name:** Pain Routes To Return Blueprint
**Purpose:** Significant pain shifts training strategy without abandoning movement thinking.
**Trigger:** `maxPainSeverity(state) >= 4`.
**Engine Action:** `inferBlueprintId()` returns `"return-to-sport"`; load `BLUEPRINT_BASE_REQUIREMENTS["return-to-sport"]`.
**Priority:** Critical
**Module:** engine/movementEngine.ts

### RULE M015
**Name:** Pain Area To Contraindication Map
**Purpose:** Athlete check-in pain areas translate to exercise contraindication filters consistently.
**Trigger:** `AthleteState.pain[area].hasPain && severity >= 4`.
**Engine Action:** Map via `PAIN_AREA_TO_CONTRA` (e.g. `lowerBack` → `"lower_back"`); add to `excludeContraindications` in search criteria.
**Priority:** Critical
**Module:** engine/sessionBuilder.ts

### RULE M016
**Name:** Activation Before Load
**Purpose:** Painful areas get blood flow and control work before loaded pattern expression.
**Trigger:** Active pain contraindications present in session build.
**Engine Action:** Prepend `buildPainActivationBlock()` exercises; preserve activation reasons in `BuiltSession.reasons[]`.
**Priority:** High
**Module:** engine/sessionBuilder.ts

### RULE M017
**Name:** Same Lesson Lighter Tool
**Purpose:** Regression under pain must sound like coaching — same movement lesson, lower joint cost.
**Trigger:** Pain gate failed OR `shouldRegressMovement()` returns true.
**Engine Action:** Select lower rung on progression ladder for same `MovementPattern`; append rationale: *"Pain above threshold — swapped to lower joint stress, same movement lesson."*
**Priority:** Critical
**Module:** engine/movementEngine.ts

### RULE M018
**Name:** Zero Pain For Progression
**Purpose:** Any reported pain blocks level advancement — competence includes being pain-free.
**Trigger:** `shouldProgressMovement()` called with `assessment.painSeverity > 0`.
**Engine Action:** Return `false` immediately; do not evaluate stable sessions or overall score.
**Priority:** Critical
**Module:** engine/movementEngine.ts

### RULE M019
**Name:** Pain Forces Global Low Stress
**Purpose:** Active pain areas override per-requirement joint stress allowances.
**Trigger:** `MovementEngineContext.painAreas.length > 0`.
**Engine Action:** In `getMovementRequirementsForBlueprint()`, set `maxJointStress = "low"` on all requirements regardless of readiness.
**Priority:** Critical
**Module:** engine/movementEngine.ts

### RULE M020
**Name:** Intent-Preserving Fallback Order
**Purpose:** When search fails under pain constraints, relax filters in an order that preserves intent longest.
**Trigger:** `findExerciseWithFallback()` invoked with pain-driven `maxJointStress` and zero direct matches.
**Engine Action:** Relax `intent` before `contraindications` before `joint stress`; never relax `movementPattern`.
**Priority:** High
**Module:** engine/exerciseSearch.ts

---

## Quality Gates

### RULE M021
**Name:** Gate Eccentric Control
**Purpose:** Free-falling into the bottom of a rep fails the movement standard — load must be owned.
**Trigger:** `MovementAssessment.quality.control < QUALITY_GATE_THRESHOLDS.control` (threshold 7).
**Engine Action:** `evaluateMovementQuality()` fails `eccentric_control` gate; trigger regression or tempo lengthening in prescription.
**Priority:** Critical
**Module:** engine/movementEngine.ts

### RULE M022
**Name:** Gate Position Integrity
**Purpose:** Lost alignment (spine, knee track, scapular position) means complexity or load is too high.
**Trigger:** `MovementAssessment.quality.position < 7`.
**Engine Action:** Fail `position_loss` gate; reduce `ProgressionLevel` by one on next session for that pattern.
**Priority:** Critical
**Module:** engine/movementEngine.ts

### RULE M023
**Name:** Gate Repeatability
**Purpose:** Last rep must match first rep — non-repeatable movement is not trainable movement.
**Trigger:** `MovementAssessment.quality.repeatability < 7`.
**Engine Action:** Fail `repeatability` gate; hold progression level; reduce set volume in prescription layer.
**Priority:** Critical
**Module:** engine/movementEngine.ts

### RULE M024
**Name:** Gate Pain-Free Dimension
**Purpose:** The `pain_free` quality dimension (threshold 8) is the strictest bar for loaded work.
**Trigger:** `MovementAssessment.quality.pain_free` scored and `< 8`.
**Engine Action:** Treat as soft fail alongside `painSeverity`; prefer regression even if numeric pain is ≤ 3.
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M025
**Name:** All Gates Must Pass
**Purpose:** Progression eligibility requires every evaluated gate to pass — one failure blocks advancement.
**Trigger:** `evaluateMovementQuality()` completes gate array.
**Engine Action:** `passed = gates.every(g => g.passed)`; feed result to `shouldProgressMovement()` and `shouldRegressMovement()`.
**Priority:** Critical
**Module:** engine/movementEngine.ts

### RULE M026
**Name:** Overall Score Threshold
**Purpose:** Average quality across dimensions must meet coaching standard before level increase.
**Trigger:** `shouldProgressMovement()` after gates pass.
**Engine Action:** Require `evaluation.overallScore >= 7` in addition to stable sessions and zero pain.
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M027
**Name:** Stable Sessions Requirement
**Purpose:** Two consecutive passing sessions at current level prove the pattern is owned — not a good day.
**Trigger:** `shouldProgressMovement()` evaluates `MovementAssessment.stableSessions`.
**Engine Action:** Return `false` if `stableSessions < 2`.
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M028
**Name:** ROM Minimum Standard
**Purpose:** Usable active range is prerequisite for loading a pattern.
**Trigger:** `MovementAssessment.quality.range_of_motion < 6`.
**Engine Action:** Cap exercise selection to regression tier; prioritize `mobility`/`locomotion` prep for that pattern family.
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M029
**Name:** Stability Under Load
**Purpose:** Trunk and joint control must meet threshold before adding load or speed.
**Trigger:** `MovementAssessment.quality.stability < 7`.
**Engine Action:** Fail implicit skill gate; map to `MovementGateId: "skill_demand"` message in explainability.
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M030
**Name:** Quality Fail Triggers Regression Check
**Purpose:** Any gate failure makes regression the default path — not maintenance at current level.
**Trigger:** `evaluateMovementQuality().passed === false`.
**Engine Action:** `shouldRegressMovement()` returns `true` unless overridden by coach; never auto-progress same session.
**Priority:** Critical
**Module:** engine/movementEngine.ts

---

## Blueprint → Movement Requirements

### RULE M031
**Name:** Blueprint Base Requirements
**Purpose:** Each `BlueprintId` owns a fixed `MovementRequirement[]` — the movement contract for that strategy.
**Trigger:** `getMovementRequirementsForBlueprint(blueprintId)` called.
**Engine Action:** Load from `BLUEPRINT_BASE_REQUIREMENTS[blueprintId]`; return empty array only for unknown blueprint (fallback to strength).
**Priority:** Critical
**Module:** engine/movementEngine.ts

### RULE M032
**Name:** Requirement Priority Tiers
**Purpose:** `MovementRequirementPriority` (`required` | `preferred` | `optional`) drives ranking base score.
**Trigger:** `rankMovementPriorities()` scores each requirement.
**Engine Action:** Base score: `required = 100`, `preferred = 70`, `optional = 40`.
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M033
**Name:** Athletic Foundation Entry
**Purpose:** Beginners and low movement literacy athletes get foundation blueprint — own positions before load.
**Trigger:** `athlete.trainingAge === "beginner"` OR performance goal with beginner age.
**Engine Action:** `inferBlueprintId()` returns `"athletic-foundation"` with squat/hinge/locomotion at `ProgressionLevel` 1–2.
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M034
**Name:** Longevity Age Routing
**Purpose:** Athletes 55+ default to submax, joint-friendly movement expression.
**Trigger:** `athlete.age >= 55`.
**Engine Action:** `inferBlueprintId()` returns `"longevity"` unless pain overrides to return-to-sport.
**Priority:** Medium
**Module:** engine/movementEngine.ts

### RULE M035
**Name:** Goal To Blueprint Map
**Purpose:** Primary athlete goal selects default training strategy blueprint.
**Trigger:** `athlete.goals[0]` present and no pain override.
**Engine Action:** Resolve via `GOAL_TO_BLUEPRINT` (e.g. `build_muscle` → `"hypertrophy"`, `athletic_performance` → `"performance"`).
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M036
**Name:** Performance Fresh Patterns
**Purpose:** Performance blueprint marks elastic and speed patterns as `freshRequired: true`.
**Trigger:** Blueprint `"performance"` requirements for `jump`, `sprint`, `throw`.
**Engine Action:** Set `MovementRequirement.freshRequired = true` on power/speed slots in base requirements.
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M037
**Name:** Hyrox Station Coverage
**Purpose:** Race blueprint requires full station pattern set — no single-pattern sessions.
**Trigger:** `blueprintId === "hyrox"`.
**Engine Action:** Emit required requirements for locomotion, carry, squat, hinge, push, pull, lunge with work-capacity qualities.
**Priority:** Medium
**Module:** engine/movementEngine.ts

### RULE M038
**Name:** Fat Loss Strength MEV
**Purpose:** Fat-loss blueprint maintains strength patterns at moderate progression — movement before cardio-only drift.
**Trigger:** `blueprintId === "fat-loss"`.
**Engine Action:** Required squat/hinge/push/pull at levels 2–3; locomotion for expenditure at `develop_capacity` intent.
**Priority:** Medium
**Module:** engine/movementEngine.ts

### RULE M039
**Name:** Requirement Rationale Required
**Purpose:** Every `MovementRequirement` carries a coaching `rationale` string for explainability.
**Trigger:** Requirement created via `req()` helper.
**Engine Action:** Store non-empty `rationale`; append modifiers (e.g. readiness deferral) rather than replacing.
**Priority:** Medium
**Module:** engine/movementEngine.ts

### RULE M040
**Name:** Min Max Progression Bounds
**Purpose:** Requirements declare acceptable progression window — search must stay inside it.
**Trigger:** Requirement has `minProgressionLevel` and/or `maxProgressionLevel`.
**Engine Action:** Clamp selected exercise difficulty to `[min, max]` after readiness cap applied.
**Priority:** High
**Module:** engine/movementEngine.ts

---

## Progression and Regression

### RULE M041
**Name:** Progression Level Scale
**Purpose:** `ProgressionLevel` 1–5 is the universal movement complexity ladder across all patterns.
**Trigger:** Any progression or regression decision.
**Engine Action:** Treat 1 as entry regression, 5 as advanced expression; never exceed caps from training age or readiness.
**Priority:** Critical
**Module:** engine/movementEngine.ts

### RULE M042
**Name:** Training Age Cap
**Purpose:** Training age limits maximum progression regardless of quality scores.
**Trigger:** `shouldProgressMovement()` with `options.trainingAge` set.
**Engine Action:** Cap: `beginner → 2`, `intermediate → 4`, `advanced → 5` via `TRAINING_AGE_CAP`.
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M043
**Name:** Regress On Gate Fail
**Purpose:** Failed quality gates mean go down the ladder — not repeat the same expression hoping for better.
**Trigger:** `shouldRegressMovement()` after `evaluateMovementQuality().passed === false`.
**Engine Action:** Return `true`; session builder selects exercise at `currentLevel - 1` minimum 1.
**Priority:** Critical
**Module:** engine/movementEngine.ts

### RULE M044
**Name:** Regress On Pain Above Three
**Purpose:** Pain severity above 3/10 always triggers regression path.
**Trigger:** `painSeverity > 3` in assessment or options.
**Engine Action:** `shouldRegressMovement()` returns `true` immediately.
**Priority:** Critical
**Module:** engine/movementEngine.ts

### RULE M045
**Name:** Green Readiness For Progression
**Purpose:** Level advancement only happens on green readiness days — amber and red hold the line.
**Trigger:** `shouldProgressMovement()` with `readiness !== "green"`.
**Engine Action:** Return `false`; maintain current `ProgressionLevel`.
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M046
**Name:** No Skip-Level Progression
**Purpose:** Athletes cannot jump more than one rung per progression cycle.
**Trigger:** `assessment.progressionLevel > currentLevel` in progress check.
**Engine Action:** `shouldProgressMovement()` returns `false` — assessment level must not exceed tracked current level by more than one step.
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M047
**Name:** Red Readiness Regression
**Purpose:** Red readiness with level above 2 forces regression consideration.
**Trigger:** `readiness === "red" && assessment.progressionLevel > 2`.
**Engine Action:** `shouldRegressMovement()` returns `true`.
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M048
**Name:** Eccentric Fail Prescription Response
**Purpose:** Eccentric control failure adjusts prescription before next session's tool selection.
**Trigger:** `eccentric_control` gate failed.
**Engine Action:** Prescription layer lengthens tempo; load −5–10%; same pattern and intent.
**Priority:** High
**Module:** engine/sessionBuilder.ts

### RULE M049
**Name:** Repeatability Fail Volume Cut
**Purpose:** Non-repeatable reps mean less volume at same load — not more reps to "practice."
**Trigger:** `repeatability` gate failed.
**Engine Action:** Reduce sets by one; hold load and progression level until gates pass.
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M050
**Name:** Position Fail Complexity Cut
**Purpose:** Position loss drops complexity one level on the progression ladder.
**Trigger:** `position_loss` gate failed.
**Engine Action:** Select exercise with `difficulty` one step lower; same `MovementPattern` and `TrainingIntent`.
**Priority:** High
**Module:** engine/exerciseSearch.ts

---

## Readiness Caps

### RULE M051
**Name:** Readiness Progression Cap Table
**Purpose:** Readiness status hard-caps maximum `ProgressionLevel` for all requirements.
**Trigger:** `getMovementRequirementsForBlueprint()` with `context.readiness`.
**Engine Action:** Apply `READINESS_PROGRESSION_CAP`: green → 5, amber → 3, red → 2.
**Priority:** Critical
**Module:** engine/movementEngine.ts

### RULE M052
**Name:** Red Readiness Low Joint Stress
**Purpose:** Red days restrict joint stress globally — expression changes, blueprint intent stays.
**Trigger:** `context.readiness === "red"`.
**Engine Action:** Set `maxJointStress = "low"` on all requirements unless already lower.
**Priority:** Critical
**Module:** engine/movementEngine.ts

### RULE M053
**Name:** Amber Readiness Moderate Stress Default
**Purpose:** Amber readiness defaults to moderate joint stress when requirement does not specify.
**Trigger:** `context.readiness === "amber"` and requirement lacks `maxJointStress`.
**Engine Action:** Set `maxJointStress = "moderate"`.
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M054
**Name:** Readiness Difficulty Derivation
**Purpose:** Session-level difficulty cap mirrors readiness score bands.
**Trigger:** `deriveMaxDifficulty(state)` in session build.
**Engine Action:** Score `< 50` → max difficulty 2; `< 70` → max difficulty 3; else uncapped.
**Priority:** High
**Module:** engine/sessionBuilder.ts

### RULE M055
**Name:** Red Readiness No Fillers
**Purpose:** Red readiness skips filler components — protect volume and complexity.
**Trigger:** `readiness.status === "red"` during filler loop.
**Engine Action:** Do not resolve filler components; core work only.
**Priority:** Medium
**Module:** engine/sessionBuilder.ts

### RULE M056
**Name:** Readiness In Movement Context
**Purpose:** Readiness flows through `MovementEngineContext.readiness` as `"green" | "amber" | "red"`.
**Trigger:** `buildMovementEngineContext()` executes.
**Engine Action:** Set from `calculateReadiness(state).status` unless overridden.
**Priority:** High
**Module:** engine/movementEngine.ts

---

## Pattern Ranking

### RULE M057
**Name:** Mission Pattern Weights
**Purpose:** Today's mission intent boosts relevant `MovementPattern` scores in ranking.
**Trigger:** `rankMovementPriorities()` with `options.missionIntent` set.
**Engine Action:** Multiply base score by `MISSION_PATTERN_WEIGHTS[missionIntent][pattern]` (e.g. `develop_power` → jump × 1.6).
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M058
**Name:** Athletic Debt Boost
**Purpose:** Under-trained qualities elevate their associated pattern requirements.
**Trigger:** `options.athleticDebt` provided with positive values.
**Engine Action:** Add `debt * 5` to score for each matching `AthleticQuality` on requirement.
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M059
**Name:** Pain Pattern Deprioritization
**Purpose:** Pain in a joint family reduces ranking for high-stress patterns — not removal from blueprint.
**Trigger:** `painAreas` includes knee, lower_back, or shoulder.
**Engine Action:** Multiply score by `0.35` for deprioritized patterns (e.g. knee pain → jump, lunge, squat).
**Priority:** Critical
**Module:** engine/movementEngine.ts

### RULE M060
**Name:** Fresh Required Score Boost
**Purpose:** Fresh-required patterns sort earlier so they can be placed before fatigue accumulates.
**Trigger:** `requirement.freshRequired === true` in ranking.
**Engine Action:** Add `+5` to rank score after mission and debt adjustments.
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M061
**Name:** Descending Score Sort
**Purpose:** Ranked requirements output as `MovementPriorityRank[]` sorted highest score first.
**Trigger:** `rankMovementPriorities()` completes.
**Engine Action:** `.sort((a, b) => b.score - a.score)`; expose top patterns to session builder.
**Priority:** High
**Module:** engine/movementEngine.ts

---

## Fresh-Required Power and Speed

### RULE M062
**Name:** Fresh Required Flag
**Purpose:** Power and speed patterns must be expressed before fatigue when marked `freshRequired`.
**Trigger:** `MovementRequirement.freshRequired === true` on jump, sprint, throw, or land slots.
**Engine Action:** Place corresponding session components early in exercise order; skip if red readiness deferral applies.
**Priority:** Critical
**Module:** engine/sessionBuilder.ts

### RULE M063
**Name:** Red Defer Fresh Required
**Purpose:** Low readiness demotes fresh-required work to optional — same intent, different day.
**Trigger:** `readiness === "red"` and requirement has `freshRequired`.
**Engine Action:** Set `priority: "optional"`, cap `maxProgressionLevel` at min of cap and 2; append rationale *"(deferred — low readiness)"*.
**Priority:** Critical
**Module:** engine/movementEngine.ts

### RULE M064
**Name:** Hybrid Optional Power
**Purpose:** Hybrid blueprint exposes jump as optional fresh work — force base before elastic expression.
**Trigger:** `blueprintId === "hybrid"` jump requirement.
**Engine Action:** `priority: "optional"`, `freshRequired: true`, levels 2–3.
**Priority:** Medium
**Module:** engine/movementEngine.ts

### RULE M065
**Name:** Running Strides Fresh
**Purpose:** Running blueprint sprint/strides require freshness for speed intent integrity.
**Trigger:** `"running"` blueprint sprint requirement.
**Engine Action:** Mark `freshRequired: true`; rank with mission weight for `improve_skill`.
**Priority:** Medium
**Module:** engine/movementEngine.ts

### RULE M066
**Name:** No Power Max On Red
**Purpose:** Red readiness prohibits maximum power/speed expression even if athlete insists.
**Trigger:** Red readiness + performance or hybrid blueprint with fresh-required slots.
**Engine Action:** Defer or cap at level 2; explain in session reasons.
**Priority:** Critical
**Module:** engine/movementEngine.ts

---

## Joint Stress From Pain

### RULE M067
**Name:** Per-Joint Stress From Check-In
**Purpose:** Pain severity by body area maps to per-joint `maxJointStress` in search criteria.
**Trigger:** `deriveMaxJointStress(state)` during session build.
**Engine Action:** Severity ≥ 7 → `"low"`; ≥ 4 → `"moderate"` for shoulder, hip, lowerBack, knee, ankle via `applyJointLimit()`.
**Priority:** Critical
**Module:** engine/sessionBuilder.ts

### RULE M068
**Name:** Joint Stress Ordinal Filter
**Purpose:** Exercise joint stress must not exceed allowed level — low < moderate < high.
**Trigger:** `findExercises()` with `maxJointStress` criteria.
**Engine Action:** Compare via `stressValue()` ordinal; exclude exercises exceeding any joint limit.
**Priority:** Critical
**Module:** engine/exerciseSearch.ts

### RULE M069
**Name:** Low Readiness Moderate Back Hip
**Purpose:** Sub-60 readiness score adds moderate caps on lower back and hip even without reported pain.
**Trigger:** `readiness.score < 60` in `deriveMaxJointStress()`.
**Engine Action:** Set `lowerBack` and `hip` to `"moderate"` if not already `"low"`.
**Priority:** High
**Module:** engine/sessionBuilder.ts

### RULE M070
**Name:** Requirement Max Joint Stress
**Purpose:** Individual requirements may declare `maxJointStress: JointStress` ceiling.
**Trigger:** `MovementRequirement.maxJointStress` set after readiness and pain adjustments.
**Engine Action:** Pass to search as global or per-pattern cap — tightest limit wins.
**Priority:** High
**Module:** engine/movementEngine.ts

---

## Legacy Pattern Canonicalization

### RULE M071
**Name:** Core Maps To Brace
**Purpose:** Legacy `"core"` exercise tags canonicalize to trunk stability family.
**Trigger:** `MovementPattern === "core"` in requirement, ranking, or search post-processing.
**Engine Action:** `canonicalPattern("core")` returns `"brace"` per `LEGACY_PATTERN_ALIASES`.
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M072
**Name:** Mobility Maps To Locomotion
**Purpose:** Legacy `"mobility"` tags canonicalize to locomotion/prep family for engine logic.
**Trigger:** `MovementPattern === "mobility"` in ranking or debt weighting.
**Engine Action:** `canonicalPattern("mobility")` returns `"locomotion"`.
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M073
**Name:** Canonical Pattern In Ranking
**Purpose:** Mission weights apply to both raw and canonical pattern keys.
**Trigger:** `rankMovementPriorities()` computes mission boost.
**Engine Action:** Lookup `missionWeights[pattern]` then `missionWeights[canonicalPattern(pattern)]`.
**Priority:** Medium
**Module:** engine/movementEngine.ts

### RULE M074
**Name:** Search Uses Raw Pattern Tag
**Purpose:** Exercise library retains legacy tags — search filters on stored `exercise.movementPattern`.
**Trigger:** `findExercises({ movementPattern: "mobility" })`.
**Engine Action:** Match exercises tagged `"mobility"` directly; canonicalization applies to ranking and requirements logic only.
**Priority:** Medium
**Module:** engine/exerciseSearch.ts

---

## Deduplication By Pattern

### RULE M075
**Name:** One Exercise Per Session
**Purpose:** Same exercise ID must not appear twice in one session — duplicate slots are skipped.
**Trigger:** `resolveComponent()` finds `usedExerciseIds.has(match.id)`.
**Engine Action:** Skip slot; push reason: *"{kind}: {name} already in session — slot skipped."* unless optional/filler.
**Priority:** High
**Module:** engine/sessionBuilder.ts

### RULE M076
**Name:** Pattern Diversity In Emergency Fallback
**Purpose:** Emergency session provides push, pull, and mobility — three distinct pattern families.
**Trigger:** Blueprint produces zero exercises.
**Engine Action:** `buildEmergencySession()` resolves one exercise each for push, pull, mobility patterns.
**Priority:** High
**Module:** engine/sessionBuilder.ts

### RULE M077
**Name:** Top Four Pattern Summary
**Purpose:** Session explainability surfaces ranked pattern priorities without listing every requirement.
**Trigger:** `movementPriorities.length > 0` after ranking.
**Engine Action:** Push reason: *"Movement priorities today: {top 4 patterns}."* from `MovementPriorityRank.pattern`.
**Priority:** Medium
**Module:** engine/sessionBuilder.ts

---

## Session Explainability

### RULE M078
**Name:** Built Session Reasons Array
**Purpose:** Every movement and search decision produces a human-readable coaching string.
**Trigger:** `buildSession()` executes any decision branch.
**Engine Action:** Append to `BuiltSession.reasons[]`; return alongside session — never silent adaptation.
**Priority:** Critical
**Module:** engine/sessionBuilder.ts

### RULE M079
**Name:** Explain Readiness Score
**Purpose:** Athlete sees readiness context that drove caps and deferrals.
**Trigger:** Session build starts.
**Engine Action:** Push: *"Readiness calculated at {score}/100 ({status})."*
**Priority:** High
**Module:** engine/sessionBuilder.ts

### RULE M080
**Name:** Explain Blueprint Selection
**Purpose:** Training strategy blueprint is visible — movement requirements trace to it.
**Trigger:** Session build starts.
**Engine Action:** Push: *"Training strategy: {strategyBlueprintId}."* from `inferBlueprintId()`.
**Priority:** High
**Module:** engine/sessionBuilder.ts

### RULE M081
**Name:** Explain Search Relaxation
**Purpose:** When fallback chain relaxes filters, athlete knows what was compromised.
**Trigger:** `findExerciseWithFallback()` returns `relaxed.length > 0`.
**Engine Action:** Push: *"{kind}: {name} selected after relaxing {relaxed.join(", ")}."*
**Priority:** High
**Module:** engine/sessionBuilder.ts

### RULE M082
**Name:** Explain Skipped Components
**Purpose:** Missing exercises are reported — not hidden gaps in the session.
**Trigger:** No match for non-optional, non-filler component.
**Engine Action:** Push: *"No match found for {kind}; component skipped."*
**Priority:** Medium
**Module:** engine/sessionBuilder.ts

### RULE M083
**Name:** Explain Pain Activation
**Purpose:** Pain-driven prep work includes its own reasons from adaptation layer.
**Trigger:** `buildPainActivationBlock()` returns reasons.
**Engine Action:** Concatenate activation reasons into session reasons before core components.
**Priority:** High
**Module:** engine/sessionBuilder.ts

### RULE M084
**Name:** Explain Gate Messages
**Purpose:** Quality gate results use coaching voice — same phrases athletes hear in gym.
**Trigger:** `MovementGateResult` created in `evaluateMovementQuality()`.
**Engine Action:** Use messages like *"Eccentric control wasn't there — same intent, lighter load."* and *"Pain above threshold — swapped to lower joint stress, same movement lesson."*
**Priority:** High
**Module:** engine/movementEngine.ts

### RULE M085
**Name:** Explain Session Density
**Purpose:** Time-budget filling and joint-stress filtering produce traceable reasons.
**Trigger:** `fillSessionToTimeBudget()` returns density reasons.
**Engine Action:** Append all density reasons to session reasons array.
**Priority:** Medium
**Module:** engine/sessionBuilder.ts

### RULE M086
**Name:** Explain Final Session Stats
**Purpose:** Closing reasons confirm time budget and filter application.
**Trigger:** Session build completes.
**Engine Action:** Push minutes available, prescription count, and *"Joint stress and contraindications filtered from today's check-in."*
**Priority:** Medium
**Module:** engine/sessionBuilder.ts

---

## Rule Index

| Range | Domain |
|-------|--------|
| M001–M010 | Movement before exercise |
| M011–M020 | Pain preserves intent |
| M021–M030 | Quality gates |
| M031–M040 | Blueprint → requirements |
| M041–M050 | Progression / regression |
| M051–M056 | Readiness caps |
| M057–M061 | Pattern ranking |
| M062–M066 | Fresh-required power/speed |
| M067–M070 | Joint stress from pain |
| M071–M074 | Legacy canonicalization |
| M075–M077 | Deduplication by pattern |
| M078–M086 | Session explainability |

---

*See [movement-quality.md](./movement-quality.md) for gate thresholds and [README.md](./README.md) for pipeline position.*
