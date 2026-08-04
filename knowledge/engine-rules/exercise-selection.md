# Exercise Selection Rules

Ranking, filtering, and search logic for `findExercises` / `findExerciseWithFallback`.

---

### RULE ES-001
**Name:** Rank By Movement Pattern First  
**Trigger:** Any search with `movementPattern` defined.  
**Engine Action:** Hard filter: `exercise.movementPattern === criteria.movementPattern` before other ranks.  
**Priority:** Critical  
**Module:** `exerciseSearch.ts`

---

### RULE ES-002
**Name:** Rank By Primary Quality (Intent)  
**Trigger:** `intent` in criteria.  
**Engine Action:** Filter `exercise.intents.includes(intent)`; relax only in fallback step 1.  
**Priority:** Critical  
**Module:** `exerciseSearch.ts`

---

### RULE ES-003
**Name:** Rank By Joint Stress Ceiling  
**Trigger:** `maxJointStress` defined.  
**Engine Action:** Exclude if `stressValue(exercise.jointStress[j]) > stressValue(maxAllowed[j])` for any joint j.  
**Priority:** Critical  
**Module:** `exerciseSearch.ts`

---

### RULE ES-004
**Name:** Rank By Skill Requirement (Difficulty)  
**Trigger:** Always.  
**Engine Action:** Sort ascending `difficulty`; prefer lowest passing filter.  
**Priority:** High  
**Module:** `exerciseSearch.ts`

---

### RULE ES-005
**Name:** Rank By Equipment Match  
**Trigger:** `availableEquipment` provided.  
**Engine Action:** Require overlap; no partial equipment inference.  
**Priority:** Critical  
**Module:** `exerciseSearch.ts`

---

### RULE ES-006
**Name:** Rank By Progression Level  
**Trigger:** Athlete history shows mastery of regression tier.  
**Engine Action:** (Future) Prefer `progressionOptions` tier when PR-015 triggers; else lowest difficulty.  
**Priority:** Medium  
**Module:** `exerciseSearch.ts` (future)

---

### RULE ES-007
**Name:** Rank By Regression Availability  
**Trigger:** Pain or red readiness.  
**Engine Action:** Require `regressionOptions.length >= 1` for primary slots (library invariant).  
**Priority:** High  
**Module:** `exerciseLibrary` QA + search

---

### RULE ES-008
**Name:** Rank By Athletic Transfer  
**Trigger:** `mission.intent` in `develop_power`, `develop_lower_force`, `develop_upper_force`.  
**Engine Action:** Tie-break: higher `recoveryScore` among equal difficulty; prefer compound patterns.  
**Priority:** Medium  
**Module:** `exerciseSearch.ts` (future scoring)

---

### RULE ES-009
**Name:** Rank By Hypertrophy Value  
**Trigger:** Accessory/filler slot on upper force.  
**Engine Action:** Tie-break: `primaryGoal === "hypertrophy"` OR `category === "accessory"` with push/pull.  
**Priority:** Low  
**Module:** `sessionDensity.ts` (future)

---

### RULE ES-010
**Name:** Rank By Power Value  
**Trigger:** Power blueprint slot.  
**Engine Action:** Filter `primaryGoal === "power"` OR `category === "power"`.  
**Priority:** High  
**Module:** `exerciseSearch.ts`

---

### RULE ES-011
**Name:** Rank By Mobility Value  
**Trigger:** Mobility primer slot.  
**Engine Action:** Filter `primaryGoal === "mobility"` OR `category === "mobility"`.  
**Priority:** High  
**Module:** `exerciseSearch.ts`

---

### RULE ES-012
**Name:** Rank By Recovery Cost  
**Trigger:** Filler selection OR amber readiness.  
**Engine Action:** Prefer lower `fatigueScore`; exclude `fatigueScore > 50` on filler when amber.  
**Priority:** High  
**Module:** `sessionDensity.ts` (future)

---

### RULE ES-013
**Name:** Exclude Contraindicated Exercises  
**Trigger:** `excludeContraindications` non-empty.  
**Engine Action:** Drop if `exercise.contraindications` intersects exclude list.  
**Priority:** Critical  
**Module:** `exerciseSearch.ts`

---

### RULE ES-014
**Name:** Category Filter When Blueprint Specifies  
**Trigger:** `component.category` set.  
**Engine Action:** Hard filter until fallback relaxes category.  
**Priority:** High  
**Module:** `exerciseSearch.ts`

---

### RULE ES-015
**Name:** Category Relaxation Second Fallback Step  
**Trigger:** No match with intent relaxed... intent first, then category.  
**Engine Action:** Per RG-021 order.  
**Priority:** Critical  
**Module:** `exerciseSearch.ts`

---

### RULE ES-016
**Name:** Primary Goal Filter Optional  
**Trigger:** Search criteria includes `primaryGoal`.  
**Engine Action:** Hard filter `exercise.primaryGoal === primaryGoal`.  
**Priority:** Medium  
**Module:** `exerciseSearch.ts`

---

### RULE ES-017
**Name:** Weak Link Tissue Bias Lower Body  
**Trigger:** Lower force + filler OR robustness slot.  
**Engine Action:** Boost IDs: tibialis, calf, patellar, split squat, hip flexor class (`tendon_capacity`).  
**Priority:** Medium  
**Module:** `sessionDensity.ts`, `painActivation.ts`

---

### RULE ES-018
**Name:** Weak Link Tissue Bias Upper Body  
**Trigger:** Upper force accessory.  
**Engine Action:** Boost: cuff, scapular, band pull, face pull class.  
**Priority:** Medium  
**Module:** `exerciseSearch.ts` (future)

---

### RULE ES-019
**Name:** No Library Exercise Without Metadata  
**Trigger:** Exercise add to library.  
**Engine Action:** Require: movementPattern, intents, equipment, jointStress, difficulty, contraindications, regressionOptions, progressionOptions, coachingCues, fatigueScore, recoveryScore.  
**Priority:** Critical  
**Module:** `data/exercises/*` (AI_RULES)

---

### RULE ES-020
**Name:** Same Intent Equipment Swap  
**Trigger:** Equipment missing for selected exercise.  
**Engine Action:** Search `alternatives` IDs first; then same pattern+intent filter.  
**Priority:** High  
**Module:** `exerciseAlternative.ts`

---

### RULE ES-021
**Name:** Joint Friendly Variant Preference Under Pain  
**Trigger:** `pain.severity >= 4`.  
**Engine Action:** Rank higher: landmine, goblet, trap bar, neutral grip, bodyweight.  
**Priority:** High  
**Module:** `exerciseSearch.ts` (future)

---

### RULE ES-022
**Name:** Duplicate Pattern Different Category Allowed  
**Trigger:** Squat pattern strength + squat pattern mobility different slots.  
**Engine Action:** Deduplicate by `exercise.id` only, not pattern.  
**Priority:** Medium  
**Module:** `sessionBuilder.ts`

---

### RULE ES-023
**Name:** Filler Pool Mission Specific  
**Trigger:** `fillSessionToTimeBudget`.  
**Engine Action:** Use `FILLER_POOL[missionIntent]` array order.  
**Priority:** High  
**Module:** `sessionDensity.ts`

---

### RULE ES-024
**Name:** Skip Filler If ID Used  
**Trigger:** Filler candidate already in session.  
**Engine Action:** Continue to next filler criteria set.  
**Priority:** High  
**Module:** `sessionDensity.ts`

---

### RULE ES-025
**Name:** Intent Develop Lower Force  
**Trigger:** Lower mission.  
**Engine Action:** Valid patterns: squat, hinge, carry, locomotion, jump (if green).  
**Priority:** High  
**Module:** `sessionBlueprints.ts`

---

### RULE ES-026
**Name:** Intent Develop Upper Force  
**Trigger:** Upper mission.  
**Engine Action:** Valid patterns: push, pull, rotate, mobility.  
**Priority:** High  
**Module:** `sessionBlueprints.ts`

---

### RULE ES-027
**Name:** Intent Develop Power  
**Trigger:** Power mission.  
**Engine Action:** Valid: jump, throw, hinge power, locomotion skill.  
**Priority:** High  
**Module:** `sessionBlueprints.ts`

---

### RULE ES-028
**Name:** Intent Develop Capacity  
**Trigger:** Capacity mission.  
**Engine Action:** Valid: locomotion conditioning, carry low fatigue, core brace.  
**Priority:** High  
**Module:** `sessionBlueprints.ts`

---

### RULE ES-029
**Name:** Intent Improve Mobility  
**Trigger:** Mobility mission.  
**Engine Action:** Valid: mobility, squat accessory mobility, core low load.  
**Priority:** High  
**Module:** `sessionBlueprints.ts`

---

### RULE ES-030
**Name:** Popularity Not A Filter  
**Trigger:** Any search.  
**Engine Action:** Never rank by name, trending, or external popularity.  
**Priority:** Critical  
**Module:** `exerciseSearch.ts`

---

### RULE ES-031
**Name:** Curated Library Size Cap  
**Trigger:** Library maintenance.  
**Engine Action:** Target 200-300 exercises; no bulk scrape.  
**Priority:** Medium  
**Module:** AI_RULES

---

### RULE ES-032
**Name:** Alternatives Same Intent  
**Trigger:** `exercise.alternatives` lookup.  
**Engine Action:** Resolved exercise must share at least one intent with original.  
**Priority:** High  
**Module:** `exerciseAlternative.ts`

---

### RULE ES-033
**Name:** Higher Difficulty Never Auto Selected First  
**Trigger:** Default search.  
**Engine Action:** Ascending difficulty sort mandatory.  
**Priority:** Critical  
**Module:** `exerciseSearch.ts`

---

### RULE ES-034
**Name:** Sled Exercise When Sled Available  
**Trigger:** Warmup locomotion + `sled` in equipment.  
**Engine Action:** Valid candidates include sled march, backward drag class.  
**Priority:** Low  
**Module:** `exerciseSearch.ts`

---

### RULE ES-035
**Name:** Bodyweight Warmup When No Sled  
**Trigger:** Warmup slot + no sled.  
**Engine Action:** Fallback movement-prep, march-skip, a-skip class after category relax.  
**Priority:** Medium  
**Module:** `exerciseSearch.ts`

---

### RULE ES-036
**Name:** Medicine Ball Throw Requires Equipment  
**Trigger:** Throw slot.  
**Engine Action:** If no `medicine_ball`: rotate to landmine/cable chop per RG-013.  
**Priority:** High  
**Module:** `sessionBlueprints.ts`

---

### RULE ES-037
**Name:** Barbell Strength Default Advanced  
**Trigger:** `trainingAge === "advanced"` + strength slot + barbell available.  
**Engine Action:** Barbell variants pass filter; not forced over dumbbell if pain shoulder.  
**Priority:** Medium  
**Module:** `exerciseSearch.ts`

---

### RULE ES-038
**Name:** Exercise Must Earn Library Place  
**Trigger:** New exercise PR.  
**Engine Action:** Reject if no capability/robustness/intent justification per ATHLETE_METHOD.  
**Priority:** High  
**Module:** AI_RULES

---

### RULE ES-039
**Name:** Filler Fatigue Score Cap Green  
**Trigger:** Green readiness filler.  
**Engine Action:** `fatigueScore <= 40` preferred.  
**Priority:** Medium  
**Module:** `sessionDensity.ts` (future)

---

### RULE ES-040
**Name:** Selection Reason References Rank Basis  
**Trigger:** Exercise selected after relaxed search.  
**Engine Action:** `selectionReason` mentions relaxed criteria if any.  
**Priority:** Low  
**Module:** `sessionBuilder.ts`
