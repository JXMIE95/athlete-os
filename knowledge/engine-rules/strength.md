# Strength Rules

Force production, primary/secondary structure, tempo, RPE, ROM bias.

---

### RULE ST-001
**Name:** Primary Strength After Power  
**Trigger:** Strength slot in blueprint.  
**Engine Action:** Strength components follow all power components in session order.  
**Priority:** Critical  
**Module:** `sessionBuilder.ts`

---

### RULE ST-002
**Name:** Primary Secondary Distinction  
**Trigger:** Blueprint `kind: strength` vs accessory unilateral.  
**Engine Action:** First strength slot = primary (higher sets); second = secondary/unilateral.  
**Priority:** High  
**Module:** `sessionBlueprints.ts`

---

### RULE ST-003
**Name:** Strength Tempo Default  
**Trigger:** `category === "strength"`.  
**Engine Action:** Tempo `31X1` when readiness green/amber.  
**Priority:** High  
**Module:** `prescriptionDefaults.ts`

---

### RULE ST-004
**Name:** Strength Tempo Red Slow  
**Trigger:** `readiness.red` + strength.  
**Engine Action:** Tempo `41X1`.  
**Priority:** High  
**Module:** `prescription.ts`

---

### RULE ST-005
**Name:** Strength RPE Default Advanced  
**Trigger:** `trainingAge advanced`, readiness green.  
**Engine Action:** targetRPE 7 strength.  
**Priority:** High  
**Module:** `prescription.ts`

---

### RULE ST-006
**Name:** Strength RPE Beginner Cap  
**Trigger:** `trainingAge beginner`.  
**Engine Action:** targetRPE 6 green, 5.5 amber.  
**Priority:** High  
**Module:** `prescription.ts`

---

### RULE ST-007
**Name:** Strength Sets Default  
**Trigger:** Strength template.  
**Engine Action:** 4 sets default; reduced by FM/time/pain rules.  
**Priority:** High  
**Module:** `prescriptionDefaults.ts`

---

### RULE ST-008
**Name:** Strength Rest Default  
**Trigger:** Strength template.  
**Engine Action:** 2-3 min rest.  
**Priority:** Medium  
**Module:** `prescriptionDefaults.ts`

---

### RULE ST-009
**Name:** Full ROM Bias ATG  
**Trigger:** Squat/hinge strength slot lower mission.  
**Engine Action:** Prefer exercises allowing full ROM metadata; split squat, ATG class in search ranking (future).  
**Priority:** High  
**Module:** `exerciseSearch.ts` (future)

---

### RULE ST-010
**Name:** Identical Reps Standard  
**Trigger:** Prescription notes.  
**Engine Action:** Include "Control the eccentric. Leave reps in reserve." (FBB quality).  
**Priority:** Medium  
**Module:** `prescriptionDefaults.ts`

---

### RULE ST-011
**Name:** Primary Maintained Amber  
**Trigger:** Amber readiness.  
**Engine Action:** Primary strength sets not reduced until time < 45.  
**Priority:** High  
**Module:** `FM-003`

---

### RULE ST-012
**Name:** Primary Reduced Red  
**Trigger:** Red readiness.  
**Engine Action:** Sets -1 floor 2.  
**Priority:** High  
**Module:** `FM-016`

---

### RULE ST-013
**Name:** Pain Volume Strength  
**Trigger:** `shouldReduceVolumeForPain`.  
**Engine Action:** sets max(2, sets-1) on moderate joint stress patterns.  
**Priority:** High  
**Module:** `prescription.ts`

---

### RULE ST-014
**Name:** Load From History  
**Trigger:** `performance.lastWeight` exists.  
**Engine Action:** `workingWeightFromHistory` overrides baseline percent.  
**Priority:** Critical  
**Module:** `lib/progression.ts`

---

### RULE ST-015
**Name:** Baseline Fallback  
**Trigger:** No history + baseline lift match.  
**Engine Action:** `prescribeWeight(baseline, loadPercent)`.  
**Priority:** High  
**Module:** `prescription.ts`

---

### RULE ST-016
**Name:** Unilateral Strength Slot  
**Trigger:** Lower force blueprint.  
**Engine Action:** `single_leg` component required.  
**Priority:** Critical  
**Module:** `MP-013`

---

### RULE ST-017
**Name:** Posterior Chain Strength  
**Trigger:** Lower force blueprint.  
**Engine Action:** Hinge pattern strength/power slot required.  
**Priority:** High  
**Module:** `MP-012`

---

### RULE ST-018
**Name:** Push Pull Both Upper  
**Trigger:** Upper force.  
**Engine Action:** Both push and pull strength slots required.  
**Priority:** High  
**Module:** `MP-014`

---

### RULE ST-019
**Name:** Accessory Strength Superset Block  
**Trigger:** Upper/lower accessory slots.  
**Engine Action:** 2+ accessory components sequential = FBB superset block (future paired rest).  
**Priority:** Medium  
**Module:** `sessionBlueprints.ts`

---

### RULE ST-020
**Name:** Hypertrophy Accessory RPE  
**Trigger:** `primaryGoal hypertrophy` or accessory category.  
**Engine Action:** targetRPE 7-8 green, 7 amber.  
**Priority:** Medium  
**Module:** `prescription.ts`

---

### RULE ST-021
**Name:** Grind Tempo Red  
**Trigger:** Red + strength.  
**Engine Action:** Slower tempo; no intensity PR attempts.  
**Priority:** High  
**Module:** `ST-004`

---

### RULE ST-022
**Name:** Structural Balance Accessory  
**Trigger:** Accessory slot after primary push.  
**Engine Action:** Bias pull or rotate tendon_capacity.  
**Priority:** Medium  
**Module:** `sessionDensity.ts`

---

### RULE ST-023
**Name:** No Max Single Default  
**Trigger:** General population auto prescription.  
**Engine Action:** Reps minimum 3 for strength; no 1RM tests auto.  
**Priority:** High  
**Module:** `prescriptionDefaults.ts`

---

### RULE ST-024
**Name:** Time Limited Strength Note  
**Trigger:** `availableMinutes < 45`.  
**Engine Action:** Note on prescription: time limited volume.  
**Priority:** Medium  
**Module:** `prescription.ts`

---

### RULE ST-025
**Name:** Strength Category Load Percent Only  
**Trigger:** `primaryGoal === strength`.  
**Engine Action:** `loadPercentFor` applies; power/hypertrophy use RPE primarily.  
**Priority:** High  
**Module:** `prescription.ts`

---

### RULE ST-026
**Name:** Landmine Regression Shoulder Press  
**Trigger:** Shoulder pain moderate + push slot.  
**Engine Action:** Prefer landmine-press, half-kneeling press over barbell OH.  
**Priority:** High  
**Module:** `RG-010`

---

### RULE ST-027
**Name:** Goblet Regression Squat  
**Trigger:** Lower back or hip pain moderate + squat slot.  
**Engine Action:** Prefer goblet, front squat over high spinal load back squat.  
**Priority:** High  
**Module:** `exerciseSearch.ts` (future)

---

### RULE ST-028
**Name:** Trap Bar Hinge Friendly  
**Trigger:** Hinge slot + barbell available + back pain history.  
**Engine Action:** Trap bar deadlift variant valid in search.  
**Priority:** Medium  
**Module:** `exerciseSearch.ts`

---

### RULE ST-029
**Name:** Strength Mission Never Zero  
**Trigger:** Force mission build.  
**Engine Action:** At least one strength category exercise if readiness not acute medical.  
**Priority:** Critical  
**Module:** `sessionBuilder.ts`

---

### RULE ST-030
**Name:** Explain Strength Prescription  
**Trigger:** Weight decision reason exists.  
**Engine Action:** Append progression reason to notes.  
**Priority:** Medium  
**Module:** `PR-030`
