# Fatigue Management Rules

Readiness-tier behaviour — green / amber / red deterministic mutations.

---

### RULE FM-001
**Name:** Green Readiness Full Session  
**Trigger:** `readiness.status === "green"` (score ≥ 75).  
**Engine Action:**
- All core blueprint components attempted
- Filler up to 4 exercises if under time budget
- Power slots enabled
- `maxDifficulty` uncapped (score ≥ 70)
- Primary sets at template default  
**Priority:** Critical  
**Module:** `sessionBuilder.ts`, `sessionDensity.ts`, `prescription.ts`

---

### RULE FM-002
**Name:** Amber Readiness Reduce Accessories  
**Trigger:** `readiness.status === "amber"` (55-74).  
**Engine Action:**
- Accessory sets: template - 1 (floor 2)
- Filler max 2
- `maxDifficulty` 3 if score < 70  
**Priority:** Critical  
**Module:** `prescription.ts`, `sessionDensity.ts`

---

### RULE FM-003
**Name:** Amber Maintain Primary Lift  
**Trigger:** Amber + primary strength slot.  
**Engine Action:**
- Primary strength sets unchanged unless `availableMinutes < 45`
- Load may decrease via readiness load percent -0.05  
**Priority:** High  
**Module:** `prescription.ts`

---

### RULE FM-004
**Name:** Amber Reduce Conditioning  
**Trigger:** Amber + conditioning slot.  
**Engine Action:**
- Conditioning duration -25%
- No HIIT filler  
**Priority:** High  
**Module:** `prescription.ts` (future)

---

### RULE FM-005
**Name:** Red Readiness Movement Quality Session  
**Trigger:** `readiness.status === "red"` (score < 55).  
**Engine Action:**
- Bias session: activation, mobility, skill difficulty ≤ 2
- Primary strength sets -1 (floor 2)
- Omit power jump/throw OR submax regression only
- No filler  
**Priority:** Critical  
**Module:** `sessionBuilder.ts`, `prescription.ts`

---

### RULE FM-006
**Name:** Red Aerobic Recovery Bias  
**Trigger:** Red + mission not mobility.  
**Engine Action:**
- If capacity debt low: recommend mobility mission swap in decision engine (DT-015)
- If force mission kept: add low-intensity locomotion note in conditioning finisher  
**Priority:** Medium  
**Module:** `decisionEngine.ts` (future)

---

### RULE FM-007
**Name:** Red Mobility Emphasis  
**Trigger:** Red readiness.  
**Engine Action:**
- Expand mobility primer duration +25%
- Strength `targetRPE` cap 6  
**Priority:** High  
**Module:** `prescription.ts`

---

### RULE FM-008
**Name:** Sleep Penalty Threshold  
**Trigger:** `sleepHours < 6`.  
**Engine Action:** `score -= (6 - sleepHours) * 8`; add limiting factor "Low sleep".  
**Priority:** High  
**Module:** `readiness.ts`

---

### RULE FM-009
**Name:** Energy Penalty Threshold  
**Trigger:** `energy < 6`.  
**Engine Action:** `score -= (6 - energy) * 6`.  
**Priority:** High  
**Module:** `readiness.ts`

---

### RULE FM-010
**Name:** Stress Penalty Threshold  
**Trigger:** `stress > 6`.  
**Engine Action:** `score -= (stress - 6) * 5`.  
**Priority:** High  
**Module:** `readiness.ts`

---

### RULE FM-011
**Name:** Soreness Penalty Threshold  
**Trigger:** `soreness > 6`.  
**Engine Action:** `score -= (soreness - 6) * 5`; reduce eccentric load prescriptions.  
**Priority:** High  
**Module:** `readiness.ts`, `prescription.ts` (future)

---

### RULE FM-012
**Name:** Pain Readiness Penalty  
**Trigger:** `pain.hasPain && pain.severity >= 4`.  
**Engine Action:** `score -= severity * 3` per area; add limiting factor label.  
**Priority:** High  
**Module:** `readiness.ts`

---

### RULE FM-013
**Name:** High Fatigue Mission Time Penalty  
**Trigger:** `availableMinutes < 60` AND `objective.fatigueCost > 70`.  
**Engine Action:** `decisionEngine` score -= 25.  
**Priority:** High  
**Module:** `decisionEngine.ts`

---

### RULE FM-014
**Name:** Low Readiness Fatigue Cost Penalty  
**Trigger:** `readiness.score < 60`.  
**Engine Action:** `decisionEngine` score -= `objective.fatigueCost` for high-cost objectives.  
**Priority:** High  
**Module:** `decisionEngine.ts`

---

### RULE FM-015
**Name:** Short Time Set Reduction  
**Trigger:** `availableMinutes < 45`.  
**Engine Action:** `setsFor`: if sets > 2, sets - 1; note time limited.  
**Priority:** High  
**Module:** `prescription.ts`

---

### RULE FM-016
**Name:** Red Readiness Set Reduction  
**Trigger:** `readiness.status === "red"`.  
**Engine Action:** If sets > 2, sets - 1; note recovery limited.  
**Priority:** High  
**Module:** `prescription.ts`

---

### RULE FM-017
**Name:** Amber Power Set Cap  
**Trigger:** Amber + `category === "power"`.  
**Engine Action:** Cap sets at 3.  
**Priority:** Medium  
**Module:** `prescription.ts`

---

### RULE FM-018
**Name:** No Filler Red  
**Trigger:** Red readiness.  
**Engine Action:** `fillSessionToTimeBudget` returns unchanged.  
**Priority:** Critical  
**Module:** `sessionDensity.ts`

---

### RULE FM-019
**Name:** No Filler Short Time  
**Trigger:** `availableMinutes < 45`.  
**Engine Action:** Skip filler phase.  
**Priority:** High  
**Module:** `sessionDensity.ts`

---

### RULE FM-020
**Name:** Red Session Minimum Exercise Count  
**Trigger:** Red readiness after build.  
**Engine Action:** `exercises.length >= 3` (mobility/skill minimum).  
**Priority:** High  
**Module:** `sessionBuilder.ts`

---

### RULE FM-021
**Name:** Fatigue Score Metadata Usage  
**Trigger:** Exercise selection for filler.  
**Engine Action:** Sort ascending `fatigueScore` when multiple matches.  
**Priority:** Medium  
**Module:** `sessionDensity.ts` (future)

---

### RULE FM-022
**Name:** Recovery Score Tiebreak  
**Trigger:** Equal difficulty candidates.  
**Engine Action:** Prefer higher `recoveryScore`.  
**Priority:** Low  
**Module:** `exerciseSearch.ts` (future)

---

### RULE FM-023
**Name:** Motivation Low Minor Penalty  
**Trigger:** `motivation < 5`.  
**Engine Action:** score -= (5-motivation)*4; do not cancel session.  
**Priority:** Medium  
**Module:** `readiness.ts`

---

### RULE FM-024
**Name:** Cumulative Red Two Days Deload  
**Trigger:** Red readiness 2 consecutive sessions (future).  
**Engine Action:** Force mobility or capacity mission; PR-028 volume deload.  
**Priority:** High  
**Module:** `decisionEngine.ts` (future)

---

### RULE FM-025
**Name:** Green Two Days Progression Allowed  
**Trigger:** Green readiness 2 consecutive + RPE undershoot.  
**Engine Action:** Enable PR-008 load increase.  
**Priority:** Medium  
**Module:** `lib/progression.ts`

---

### RULE FM-026
**Name:** Pain Moderate Volume Cut  
**Trigger:** `shouldReduceVolumeForPain(exercise, state) === true`.  
**Engine Action:** sets = max(2, sets-1); note pain volume reduction.  
**Priority:** High  
**Module:** `prescription.ts`, `painAdaptation.ts`

---

### RULE FM-027
**Name:** Severe Pain No High Joint Stress  
**Trigger:** `pain.severity >= 8`.  
**Engine Action:** Contraindication filter; no moderate/high stress on affected joint.  
**Priority:** Critical  
**Module:** `painAdaptation.ts`

---

### RULE FM-028
**Name:** Accessory Before Primary Volume Cut Order  
**Trigger:** Any fatigue reduction.  
**Engine Action:** Cut order: filler → optional → accessory → secondary → primary (last).  
**Priority:** Critical  
**Module:** `prescription.ts`, `sessionBuilder.ts`

---

### RULE FM-029
**Name:** Decision Engine Surfaces Limiting Factors  
**Trigger:** `readiness.limitingFactors.length > 0`.  
**Engine Action:** Append to `decision.reasons[]`.  
**Priority:** High  
**Module:** `decisionEngine.ts`

---

### RULE FM-030
**Name:** Athlete Fatigue Cost Objective Weighting  
**Trigger:** Mission scoring.  
**Engine Action:** Use `objective.fatigueCost` and `recoveryCost` in score formula.  
**Priority:** High  
**Module:** `decisionEngine.ts`

---

### RULE FM-031
**Name:** No Cramming Missed Volume  
**Trigger:** Training debt increased after missed session.  
**Engine Action:** Debt += 1; do NOT multiply next session sets by debt factor.  
**Priority:** Critical  
**Module:** `trainingDebt.ts`, ENGINE.md

---

### RULE FM-032
**Name:** Missed Session Accessory Drop  
**Trigger:** Missed session event.  
**Engine Action:** Drop low-priority accessories from next build; preserve mission.  
**Priority:** High  
**Module:** ENGINE.md (future event handler)

---

### RULE FM-033
**Name:** Weekly Hard Session Cap  
**Trigger:** 3+ high fatigue missions in 7 days (future).  
**Engine Action:** Bias next mission to capacity or mobility.  
**Priority:** Medium  
**Module:** `decisionEngine.ts` (future)

---

### RULE FM-034
**Name:** Soreness High Eccentric Limit  
**Trigger:** `soreness > 7`.  
**Engine Action:** Avoid `tempo` with eccentric > 3 sec; no new jump progression.  
**Priority:** Medium  
**Module:** `prescription.ts` (future)

---

### RULE FM-035
**Name:** Readiness Calculated Not Entered  
**Trigger:** Check-in submit.  
**Engine Action:** Athlete never inputs readiness score directly; only observables.  
**Priority:** Critical  
**Module:** `readiness.ts`, AI_RULES
