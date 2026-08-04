# Session Builder Rules

Rules governing `buildSession`, blueprint resolution, ordering, filler, and output shape.

---

### RULE SB-001
**Name:** Fixed Block Order Never Inverts  
**Purpose:** FBB architecture in engine output.  
**Trigger:** Any session build.  
**Engine Action:**
- Output order: pain_activation → core_blueprint_components (blueprint order) → filler_density → (never reorder strength before power in blueprint sequence)  
**Priority:** Critical  
**Exceptions:** None  
**Module:** `sessionBuilder.ts`

---

### RULE SB-002
**Name:** Core Blueprint Before Filler Blueprint  
**Purpose:** Required work before optional density.  
**Trigger:** Blueprint component has `filler: true`.  
**Engine Action:**
- Resolve all `filler: false` components first
- Resolve `filler: true` only if `estimatedMinutes < targetMinutes` AND readiness ≠ red AND minutes ≥ 45  
**Priority:** High  
**Exceptions:** None  
**Module:** `sessionBuilder.ts`

---

### RULE SB-003
**Name:** Time Budget Filler Gate  
**Purpose:** FBB sustainable density.  
**Trigger:** `estimateSessionMinutes(exercises) < availableMinutes * 0.85` AND `readiness.status !== "red"` AND `availableMinutes >= 45`.  
**Engine Action:**
- Call `fillSessionToTimeBudget`
- Max fillers: 4 green, 2 amber
- Stop when `estimatedMinutes >= targetMinutes`  
**Priority:** High  
**Exceptions:** Pain activation time excluded from target calculation  
**Module:** `sessionDensity.ts`

---

### RULE SB-004
**Name:** Session Duration Equals Estimated Work  
**Purpose:** Honest UX — not hardcoded 75.  
**Trigger:** Session object constructed.  
**Engine Action:**
- `session.duration = min(availableMinutes, sum(prescription.estimatedMinutes))`  
**Priority:** Medium  
**Exceptions:** None  
**Module:** `sessionBuilder.ts`

---

### RULE SB-005
**Name:** Deduplicate Exercise IDs  
**Purpose:** FBB anti-redundancy.  
**Trigger:** `resolveComponent` finds match.  
**Engine Action:**
- If `usedExerciseIds.has(match.id)`: return undefined for optional/filler; log skip for required
- Else add to `usedExerciseIds`  
**Priority:** High  
**Exceptions:** Pain activation uses synthetic IDs `{id}-activation-{area}`  
**Module:** `sessionBuilder.ts`

---

### RULE SB-006
**Name:** Required Slot Search Failure Logs Reason  
**Purpose:** Explainability.  
**Trigger:** Required component `match === undefined` after fallback.  
**Engine Action:**
- Push `reasons[]`: `"No match found for {kind}; component skipped."`
- Continue build — do not throw  
**Priority:** High  
**Exceptions:** None  
**Module:** `sessionBuilder.ts`

---

### RULE SB-007
**Name:** Relaxed Search Must Log Relaxations  
**Purpose:** Coach transparency.  
**Trigger:** `findExerciseWithFallback` returns `relaxed.length > 0`.  
**Engine Action:**
- Append reason listing relaxed criteria: intent, category, contraindications, joint stress, difficulty  
**Priority:** Medium  
**Exceptions:** None  
**Module:** `sessionBuilder.ts`

---

### RULE SB-008
**Name:** Joint Stress Derived From Pain  
**Purpose:** Boyle + ATG joint-by-joint.  
**Trigger:** `componentToSearchCriteria` called.  
**Engine Action:**
- `deriveMaxJointStress(state)`: pain severity ≥ 7 → `low`; ≥ 4 → `moderate` per affected joint
- Shoulder/upperBack pain uses max of both for shoulder cap  
**Priority:** Critical  
**Exceptions:** None  
**Module:** `sessionBuilder.ts`

---

### RULE SB-009
**Name:** Readiness Caps Difficulty  
**Purpose:** Regression before failure.  
**Trigger:** `deriveMaxDifficulty(state)`.  
**Engine Action:**
- score < 50 → `maxDifficulty: 2`
- score < 70 → `maxDifficulty: 3`
- score ≥ 70 → no cap  
**Priority:** High  
**Exceptions:** None  
**Module:** `sessionBuilder.ts`

---

### RULE SB-010
**Name:** Injury Contraindication at Severity 6  
**Purpose:** Athlete profile safety.  
**Trigger:** `athlete.injuries[].severity >= 6`.  
**Engine Action:**
- Add `injury.area` to `excludeContraindications`  
**Priority:** Critical  
**Exceptions:** None  
**Module:** `sessionBuilder.ts`

---

### RULE SB-011
**Name:** Severe Pain Contraindication Filter  
**Purpose:** ATG adapt not cancel.  
**Trigger:** `pain.severity >= 8` for area.  
**Engine Action:**
- `painContraindications(state)` excludes exercises tagging that `contraindication`
- Session continues with other patterns  
**Priority:** Critical  
**Exceptions:** None  
**Module:** `painAdaptation.ts`

---

### RULE SB-012
**Name:** Moderate Pain Activation Prepend  
**Purpose:** ATG movement as rehab.  
**Trigger:** `pain.hasPain && pain.severity >= 1` per area (active pain).  
**Engine Action:**
- `buildPainActivationBlock`: 3 exercises moderate, 1 severe per area
- Prepend to exercise array  
**Priority:** Critical  
**Exceptions:** None  
**Module:** `painAdaptation.ts`, `sessionBuilder.ts`

---

### RULE SB-013
**Name:** Equipment Filter Hard Gate  
**Purpose:** Only prescribe performable exercises.  
**Trigger:** `findExercises` evaluation.  
**Engine Action:**
- Exercise must have `equipment` overlap with `athlete.equipmentAccess`
- No equipment → exercise excluded  
**Priority:** Critical  
**Exceptions:** `bodyweight` always available if in athlete profile  
**Module:** `exerciseSearch.ts`

---

### RULE SB-014
**Name:** Blueprint Fallback Default  
**Purpose:** Unknown mission ID safety.  
**Trigger:** `getBlueprintForMission` unknown ID.  
**Engine Action:**
- Return `develop_lower_force` blueprint
- Log in reasons  
**Priority:** Medium  
**Exceptions:** None  
**Module:** `sessionBlueprints.ts`

---

### RULE SB-015
**Name:** Prescribe Every Resolved Exercise  
**Purpose:** Separation Exercise vs Prescription.  
**Trigger:** Match found for component.  
**Engine Action:**
- Call `prescribeExercise({ exercise, athlete, state, readiness, mission, performance })`
- Never attach prescription to Exercise type  
**Priority:** Critical  
**Exceptions:** None  
**Module:** `prescription.ts`, `sessionBuilder.ts`

---

### RULE SB-016
**Name:** Performance History Keyed by Exercise ID  
**Purpose:** Progression continuity.  
**Trigger:** `prescribeExercise` called.  
**Engine Action:**
- Lookup `exercisePerformance[exercise.id]` for weight/RPE history  
**Priority:** High  
**Exceptions:** None  
**Module:** `sessionBuilder.ts`, `prescription.ts`

---

### RULE SB-017
**Name:** Selection Reason Required  
**Purpose:** Hunter coach voice.  
**Trigger:** `SessionExercise` created.  
**Engine Action:**
- Set `selectionReason` non-empty string referencing mission and pattern  
**Priority:** High  
**Exceptions:** Pain activation uses fixed activation copy  
**Module:** `prescription.ts`, `painAdaptation.ts`

---

### RULE SB-018
**Name:** Reasons Array Minimum Content  
**Purpose:** Explainability gate.  
**Trigger:** `buildSession` completes.  
**Engine Action:**
- `reasons` includes: mission, blueprint, readiness score, exercise count, duration, joint stress note
- Plus pain, filler, relaxation reasons as applicable  
**Priority:** High  
**Exceptions:** None  
**Module:** `sessionBuilder.ts`

---

### RULE SB-019
**Name:** Optional Component Silent Skip  
**Purpose:** Blueprint flexibility.  
**Trigger:** `component.optional === true` AND no match.  
**Engine Action:**
- Return undefined without required-slot skip reason
- Do not count as failure  
**Priority:** Medium  
**Exceptions:** None  
**Module:** `sessionBuilder.ts`

---

### RULE SB-020
**Name:** Filler Component Time Gate  
**Purpose:** FBB — filler only when underfilled.  
**Trigger:** `component.filler === true`.  
**Engine Action:**
- Skip unless `estimated < targetMinutes` after core build
- Skip if readiness red or minutes < 45  
**Priority:** High  
**Exceptions:** None  
**Module:** `sessionBuilder.ts`

---

### RULE SB-021
**Name:** Emergency Fallback Trigger  
**Purpose:** Zero exercise prevention.  
**Trigger:** `exercises.length === 0` after core map.  
**Engine Action:**
- `buildEmergencySession`: push, pull, mobility slots
- Append emergency reason  
**Priority:** Critical  
**Exceptions:** None  
**Module:** `sessionBuilder.ts`

---

### RULE SB-022
**Name:** Mission Passed to Prescription  
**Purpose:** RPE and note context.  
**Trigger:** `prescribeExercise`.  
**Engine Action:**
- Pass `mission` for `selectionReason` label  
**Priority:** Low  
**Exceptions:** None  
**Module:** `prescription.ts`

---

### RULE SB-023
**Name:** Available Minutes Caps Duration Metadata  
**Purpose:** Time constraint honesty.  
**Trigger:** Final duration calculated.  
**Engine Action:**
- `duration = min(availableMinutes, estimatedTotal)`  
**Priority:** Medium  
**Exceptions:** None  
**Module:** `sessionBuilder.ts`

---

### RULE SB-024
**Name:** Readiness Low Adds Joint Stress Default  
**Purpose:** Conservative when fatigued.  
**Trigger:** `readiness.score < 60`.  
**Engine Action:**
- `maxJointStress.lowerBack ??= moderate`
- `maxJointStress.hip ??= moderate`  
**Priority:** Medium  
**Exceptions:** None  
**Module:** `sessionBuilder.ts`

---

### RULE SB-025
**Name:** Search Intent Override  
**Purpose:** Mobility on upper day.  
**Trigger:** `component.searchIntent` defined.  
**Engine Action:**
- Use `searchIntent` instead of `blueprint.mission` in criteria `intent` field  
**Priority:** High  
**Exceptions:** None  
**Module:** `sessionBuilder.ts`

---

### RULE SB-026
**Name:** Category Filter When Specified  
**Purpose:** Slot precision.  
**Trigger:** `component.category` defined.  
**Engine Action:**
- Pass to search; fallback may relax category per ES-015  
**Priority:** Medium  
**Exceptions:** Single-leg slot may relax strength/accessory  
**Module:** `exerciseSearch.ts`

---

### RULE SB-027
**Name:** Lowest Difficulty First Match  
**Purpose:** Regression-first search.  
**Trigger:** `findExercises` sort.  
**Engine Action:**
- Sort ascending `difficulty`; select `[0]` after filters  
**Priority:** High  
**Exceptions:** None  
**Module:** `exerciseSearch.ts`

---

### RULE SB-028
**Name:** Session ID Generated From Mission  
**Purpose:** Traceability.  
**Trigger:** Session object created.  
**Engine Action:**
- `id = "generated-{mission.id}"`  
**Priority:** Low  
**Exceptions:** None  
**Module:** `sessionBuilder.ts`

---

### RULE SB-029
**Name:** Focus Tags Include Mission and Adaptive  
**Purpose:** UI metadata.  
**Trigger:** Session object created.  
**Engine Action:**
- `focus: [mission.name, "adaptive", "coach-built"]`  
**Priority:** Low  
**Exceptions:** None  
**Module:** `sessionBuilder.ts`

---

### RULE SB-030
**Name:** Regenerate on Meaningful State Change  
**Purpose:** ENGINE daily adaptation.  
**Trigger:** Check-in fields change: pain, sleep, energy, stress, soreness, availableMinutes, equipment.  
**Engine Action:**
- Client calls `buildSession` again; no cached workout from prior day state
- Compare hash of state (future)  
**Priority:** High  
**Exceptions:** In-session set logs do not regenerate mid-session  
**Module:** Client + `sessionBuilder.ts`
