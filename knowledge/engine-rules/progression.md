# Progression Rules

Rules for advancing load, volume, ROM, tempo, complexity — one lever at a time.

---

### RULE PR-001
**Name:** ROM Before Load  
**Purpose:** ATG robustness before force.  
**Trigger:** `exercise.difficulty` reflects ROM tier AND athlete failed quality at current depth (future: ROM flag) OR `pain.severity >= 4` on stressed joint.  
**Engine Action:**
- Do not call `prescribeWeight` increment
- Select `regressionOptions` with lower difficulty OR same pattern shorter ROM
- Track ROM progression in performance record (future field)  
**Priority:** Critical  
**Exceptions:** Competition taper (future flag)  
**Module:** `prescription.ts`, `lib/progression.ts`

---

### RULE PR-002
**Name:** Tempo Before Load  
**Purpose:** FBB control creates adaptation.  
**Trigger:** `lastRPE < lastTargetRPE - 1` for 2 consecutive sessions AND `readiness.green`.  
**Engine Action:**
- Option A: advance load +2.5kg via `workingWeightFromHistory`
- Option B: if load not tracked, tighten tempo (e.g. 31X1 → 41X1) before adding weight  
**Priority:** High  
**Exceptions:** Power category — tempo stays `X`, progress via load or exercise progression  
**Module:** `prescription.ts`

---

### RULE PR-003
**Name:** Stability Before Intensity  
**Purpose:** Unilateral and offset before bilateral max.  
**Trigger:** Athlete `trainingAge === "beginner"` OR `readiness.amber`.  
**Engine Action:**
- Prefer `difficulty <= 3` exercises
- Cap `targetRPE` at 7 for strength, 6 for power  
**Priority:** High  
**Exceptions:** Advanced + green may exceed  
**Module:** `prescription.ts`

---

### RULE PR-004
**Name:** Capacity Before Performance  
**Purpose:** ATG ability before performance.  
**Trigger:** `trainingDebt` includes robustness/mobility objective OR pain active last 3 sessions.  
**Engine Action:**
- Do not advance load on primary lift
- Advance tendon_capacity exercise tier instead  
**Priority:** High  
**Exceptions:** None  
**Module:** `decisionEngine.ts`, `prescription.ts` (future)

---

### RULE PR-005
**Name:** Volume Before Intensity  
**Purpose:** FBB + Israetel MEV path.  
**Trigger:** `lastRPE <= lastTargetRPE` AND load stagnant 2 sessions.  
**Engine Action:**
- Increment `sets` by 1 (ceiling: template max + 1)
- Do not increment load same session  
**Priority:** Medium  
**Exceptions:** Power category — never add sets beyond 5  
**Module:** `prescription.ts` (future)

---

### RULE PR-006
**Name:** Intensity Before Complexity Conditional  
**Purpose:** Load only if quality maintained.  
**Trigger:** `lastRPE <= lastTargetRPE` AND `readiness.green` AND no pain ≥ 4 on stressed joints.  
**Engine Action:**
- Allow `progressionOptions[0]` exercise swap OR +2.5kg weight  
**Priority:** High  
**Exceptions:** If form break logged (future), complexity forbidden  
**Module:** `lib/progression.ts`

---

### RULE PR-007
**Name:** One Variable Per Mesocycle Step  
**Purpose:** Isolate adaptation signal.  
**Trigger:** Any progression event scheduled.  
**Engine Action:**
- Mutate only one of: `{weight, sets, reps, tempo, duration, exercise.difficulty, rest}`
- Log which variable changed in `prescription.notes`  
**Priority:** High  
**Exceptions:** Pain regression may change multiple defensively  
**Module:** `prescription.ts`

---

### RULE PR-008
**Name:** RPE Undershoot Triggers Load Up  
**Purpose:** Helms autoregulation.  
**Trigger:** `lastRPE <= lastTargetRPE - 1` AND `lastWeight` defined.  
**Engine Action:**
- `workingWeightFromHistory`: +2.5kg (or +5kg if RPE ≤ target - 2)  
**Priority:** High  
**Exceptions:** Pain moderate on joint → skip load up (RG-003)  
**Module:** `lib/progression.ts`

---

### RULE PR-009
**Name:** RPE Overshoot Triggers Load Down  
**Purpose:** Helms autoregulation.  
**Trigger:** `lastRPE >= lastTargetRPE + 1`.  
**Engine Action:**
- -2.5kg minimum; -5kg if RPE ≥ target + 2  
**Priority:** High  
**Exceptions:** None  
**Module:** `lib/progression.ts`

---

### RULE PR-010
**Name:** No Load Without Baseline or History  
**Purpose:** Prescription safety.  
**Trigger:** No `baselineLifts` match AND no `performance.lastWeight`.  
**Engine Action:**
- Omit `targetWeight`; use RPE-only prescription
- `notes` include "Establish working weight from RPE"  
**Priority:** High  
**Exceptions:** Bodyweight exercises  
**Module:** `prescription.ts`

---

### RULE PR-011
**Name:** Beginner Load Percent Cap  
**Purpose:** Technical learning phase.  
**Trigger:** `trainingAge === "beginner"`.  
**Engine Action:**
- `loadPercent` base 0.55 green, -0.05 amber, -0.15 red  
**Priority:** High  
**Exceptions:** None  
**Module:** `prescription.ts`

---

### RULE PR-012
**Name:** Intermediate Load Percent Cap  
**Trigger:** `trainingAge === "intermediate"`.  
**Engine Action:** Base 0.60 with same readiness deltas.  
**Priority:** High  
**Module:** `prescription.ts`

---

### RULE PR-013
**Name:** Advanced Load Percent Cap  
**Trigger:** `trainingAge === "advanced"`.  
**Engine Action:** Base 0.65 with same readiness deltas.  
**Priority:** High  
**Module:** `prescription.ts`

---

### RULE PR-014
**Name:** Standard Increment 2.5kg  
**Purpose:** Deterministic progression.  
**Trigger:** Load increase authorized.  
**Engine Action:** `prescribeWeight(baseline, percent)` rounds to 2.5kg increments.  
**Priority:** Medium  
**Exceptions:** Dumbbell-only may use 1-2kg (future)  
**Module:** `lib/progression.ts`

---

### RULE PR-015
**Name:** Exercise Progression Chain  
**Purpose:** ATG standards ladder.  
**Trigger:** `lastRPE <= target - 1` for 3 sessions on same exercise ID.  
**Engine Action:**
- Next session: swap to `progressionOptions[0]` if same intent/pattern/equipment
- Reset load history for new ID  
**Priority:** Medium  
**Exceptions:** Pain blocks harder progression option  
**Module:** `exerciseSearch.ts` (future), `exerciseAlternative.ts`

---

### RULE PR-016
**Name:** Long Eccentric Progression  
**Purpose:** ATG tissue capacity.  
**Trigger:** `primaryGoal === "tendon_capacity"` OR pain moderate on joint.  
**Engine Action:**
- Prescribe `duration` isometric OR tempo 4-1-1 before load increase  
**Priority:** Medium  
**Exceptions:** None  
**Module:** `prescription.ts`, `painAdaptation.ts`

---

### RULE PR-017
**Name:** Pause Progression  
**Purpose:** ATG positional strength.  
**Trigger:** Isometric or bottom-range weakness (future standard flag).  
**Engine Action:**
- Add pause prescription 2-3 sec at end range
- Hold load constant  
**Priority:** Medium  
**Exceptions:** None  
**Module:** `prescription.ts` (future)

---

### RULE PR-018
**Name:** Density Progression Last  
**Purpose:** FBB — filler and supersets after load/volume stable.  
**Trigger:** `fillSessionToTimeBudget` adds fillers.  
**Engine Action:**
- Only when `estimated < target` AND green readiness
- Never reduce rest on primary to add density same week as load PR  
**Priority:** Low  
**Exceptions:** None  
**Module:** `sessionDensity.ts`

---

### RULE PR-019
**Name:** Complexity Via Difficulty Metadata  
**Purpose:** Boyle regression ladder.  
**Trigger:** Progress exercise tier.  
**Engine Action:**
- `difficulty` increment by 1 max per progression event
- Search `progressionOptions` where `difficulty === current + 1`  
**Priority:** Medium  
**Exceptions:** None  
**Module:** `exerciseSearch.ts`

---

### RULE PR-020
**Name:** No Progression on Red Readiness  
**Purpose:** Recovery gate.  
**Trigger:** `readiness.status === "red"`.  
**Engine Action:**
- `workingWeightFromHistory` returns no increase; may decrease
- Freeze `progressionOptions` swaps  
**Priority:** Critical  
**Exceptions:** None  
**Module:** `lib/progression.ts`, `prescription.ts`

---

### RULE PR-021
**Name:** Power Progression Via Velocity Not Grind  
**Purpose:** Olympic intent.  
**Trigger:** `category === "power"`.  
**Engine Action:**
- Progress by exercise `progressionOptions` (amplitude/complexity), not rep grinding
- If `lastRPE > 6` on power: regress, do not add load  
**Priority:** High  
**Exceptions:** None  
**Module:** `prescription.ts`

---

### RULE PR-022
**Name:** Mobility Standard Progression  
**Purpose:** ATG measurable standards.  
**Trigger:** Mobility exercise completed at prescribed reps/duration 3 sessions.  
**Engine Action:**
- Advance to `progressionOptions[0]` in mobility domain OR increase duration +10%  
**Priority:** Medium  
**Exceptions:** Pain in area → hold tier  
**Module:** `prescription.ts` (future)

---

### RULE PR-023
**Name:** Unilateral Progression Independent  
**Purpose:** Structural balance.  
**Trigger:** Single-leg exercise history per side (future).  
**Engine Action:**
- Progress weak side first; strong side capped at weak side load  
**Priority:** Medium  
**Exceptions:** None  
**Module:** `lib/progression.ts` (future)

---

### RULE PR-024
**Name:** Conditioning Duration Progression  
**Purpose:** Jamieson aerobic base.  
**Trigger:** `develop_capacity` sessions completed with RPE < 6.  
**Engine Action:**
- Increase conditioning `duration` by 5 min/week max (cap availableMinutes * 0.4)  
**Priority:** Medium  
**Exceptions:** Red readiness — no duration increase  
**Module:** `prescription.ts` (future)

---

### RULE PR-025
**Name:** Standards Debt Progression  
**Purpose:** ATG long-term capability.  
**Trigger:** Athlete below benchmark for joint/pattern (future `athleteProgress`).  
**Engine Action:**
- Bias filler and activation toward failing standard
- Do not advance primary load until standard tier 1 met  
**Priority:** Medium  
**Exceptions:** None  
**Module:** `decisionEngine.ts` (future)

---

### RULE PR-026
**Name:** Session Result Feeds Next Prescription  
**Purpose:** Closed loop learning.  
**Trigger:** `exercisePerformance` passed to `buildSession`.  
**Engine Action:**
- Map `session_results` → `ExercisePerformanceRecord` per `exercise.id`  
**Priority:** Critical  
**Exceptions:** None  
**Module:** `sessionResults.ts`, `sessionBuilder.ts`

---

### RULE PR-027
**Name:** Missed Session Does Not Auto-Progress  
**Purpose:** ENGINE missed session rule.  
**Trigger:** No `session_result` since last prescription for exercise.  
**Engine Action:**
- Repeat previous prescription unchanged
- No load increase  
**Priority:** High  
**Exceptions:** None  
**Module:** `prescription.ts`

---

### RULE PR-028
**Name:** Deload Week Volume Not Load First  
**Purpose:** FBB sustainability.  
**Trigger:** `readiness.red` 2 consecutive days OR athlete deload flag (future).  
**Engine Action:**
- Reduce sets 30%; maintain load within -5%
- Do not progress  
**Priority:** High  
**Exceptions:** Acute injury protocol (AD-020)  
**Module:** `prescription.ts` (future)

---

### RULE PR-029
**Name:** Hypertrophy Accessory Rep Progression  
**Purpose:** FBB pump path.  
**Trigger:** Accessory `lastRPE < 7` stable 2 sessions.  
**Engine Action:**
- Increase rep range upper bound (+2 reps) before load
- Cap RPE 8 accessories  
**Priority:** Low  
**Exceptions:** None  
**Module:** `prescription.ts` (future)

---

### RULE PR-030
**Name:** Progression Reason in Notes  
**Purpose:** Explainability.  
**Trigger:** `weightDecision.reason` from progression.  
**Engine Action:**
- Append to `prescription.notes` verbatim  
**Priority:** Medium  
**Exceptions:** None  
**Module:** `prescription.ts`
