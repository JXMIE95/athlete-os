# Regression Rules

Step-back logic — replace, don't delete; pain and quality trigger regressions.

---

### RULE RG-001
**Name:** Pain Triggers Regression  
**Purpose:** ATG — pain determines regression, not ego.  
**Trigger:** `pain.hasPain && pain.severity >= MODERATE_PAIN_THRESHOLD (1)` for area affecting exercise joint stress.  
**Engine Action:**
- Run pain activation block (AD-001)
- Apply joint stress caps (SB-008)
- If severity 4-7 on loaded pattern: `shouldReduceVolumeForPain` → sets -1
- If severity ≥ 8: contraindication exclude  
**Priority:** Critical  
**Exceptions:** None  
**Module:** `painAdaptation.ts`, `prescription.ts`

---

### RULE RG-002
**Name:** Poor Movement Quality Triggers Regression  
**Purpose:** FBB identical reps standard.  
**Trigger:** `lastRPE > lastTargetRPE + 1.5` OR user skipped set due to form (future).  
**Engine Action:**
- -2.5kg or swap to `regressionOptions[0]`
- Add note: quality regression today  
**Priority:** High  
**Exceptions:** None  
**Module:** `lib/progression.ts`, `exerciseAlternative.ts`

---

### RULE RG-003
**Name:** Fatigue Modifies Accessories First  
**Purpose:** FBB + ENGINE hierarchy.  
**Trigger:** `readiness.amber` OR `readiness.red`.  
**Engine Action:**
- Accessories: sets -1 first
- Primary strength: sets unchanged on amber; -1 on red
- Power: swap to regression or omit on red  
**Priority:** High  
**Exceptions:** Pain activation never removed  
**Module:** `prescription.ts`, `FM-*`

---

### RULE RG-004
**Name:** Never Regress Entire Session for One Failure  
**Purpose:** Surgical adaptation.  
**Trigger:** Single exercise performance poor; others successful.  
**Engine Action:**
- Regress only failed `exercise.id` prescription next session
- Other slots unchanged  
**Priority:** Critical  
**Exceptions:** Red readiness global trim (FM-020)  
**Module:** `prescription.ts` (future per-exercise)

---

### RULE RG-005
**Name:** Replace Don't Delete  
**Purpose:** Mission and pattern preserved.  
**Trigger:** Exercise must be removed due to pain, equipment, or contraindication.  
**Engine Action:**
- `findExerciseWithFallback` with same `movementPattern` + `intent`
- Then `exerciseAlternative` preserving pattern
- Emit reason for swap
- Never return empty required slot without fallback attempt  
**Priority:** Critical  
**Exceptions:** Optional/filler may delete  
**Module:** `exerciseAlternative.ts`, `exerciseSearch.ts`

---

### RULE RG-006
**Name:** Regression Chain First Option  
**Purpose:** Deterministic step-back.  
**Trigger:** Regression required.  
**Engine Action:**
- Select `regressionOptions[0]` if equipment and contraindications pass
- Else `regressionOptions[1]`  
**Priority:** High  
**Exceptions:** None  
**Module:** `exerciseSearch.ts`

---

### RULE RG-007
**Name:** Difficulty Step Down  
**Purpose:** Boyle ladder.  
**Trigger:** No regression option metadata OR still fails constraints.  
**Engine Action:**
- Search same pattern with `maxDifficulty: current - 1`  
**Priority:** High  
**Exceptions:** Floor difficulty 1  
**Module:** `exerciseSearch.ts`

---

### RULE RG-008
**Name:** ROM Regression Shorter Before Lighter  
**Purpose:** ATG ROM before load inverse.  
**Trigger:** Joint pain moderate on ROM-heavy exercise.  
**Engine Action:**
- Swap to regression with shorter ROM (higher difficulty number sometimes lower ROM — use metadata)
- Reduce `targetWeight` 10-20% if still painful  
**Priority:** High  
**Exceptions:** None  
**Module:** `prescription.ts`, `painAdaptation.ts`

---

### RULE RG-009
**Name:** Isometric Regression Under Pain  
**Purpose:** ATG tissue pathway.  
**Trigger:** `pain.severity 4-7` on knee/ankle/shoulder.  
**Engine Action:**
- Prescribe isometric variant: `duration 45s`, `sets 2`, `targetRPE 4`  
**Priority:** High  
**Exceptions:** None  
**Module:** `painAdaptation.ts`

---

### RULE RG-010
**Name:** Landmine Goblet Regression Shoulder  
**Purpose:** FBB joint-friendly swap.  
**Trigger:** `pain.shoulder.severity >= 4` AND exercise `jointStress.shoulder` moderate/high.  
**Engine Action:**
- Prefer exercises: landmine-press, goblet squat, neutral-grip variants
- Exclude overhead barbell  
**Priority:** High  
**Exceptions:** None  
**Module:** `exerciseSearch.ts` (future ranking)

---

### RULE RG-011
**Name:** Bilateral to Unilateral Not Reverse Under Pain  
**Purpose:** ATG — unilateral exposes; bilateral may reduce spinal load.  
**Trigger:** `pain.lowerBack.severity >= 4`.  
**Engine Action:**
- Regress to goblet, trap bar, landmine — not heavy bilateral pull from floor
- May use unilateral landmine for anti-rotation  
**Priority:** Medium  
**Exceptions:** None  
**Module:** `exerciseSearch.ts`

---

### RULE RG-012
**Name:** Jump to Submax Hop Regression  
**Purpose:** Plyometric readiness.  
**Trigger:** `readiness.red` OR knee pain ≥ 4.  
**Engine Action:**
- Replace box jump with low amplitude hop `difficulty <= 2`  
**Priority:** High  
**Exceptions:** None  
**Module:** `exerciseSearch.ts`

---

### RULE RG-013
**Name:** Throw to Rotate Regression  
**Purpose:** Equipment and shoulder pain.  
**Trigger:** No `medicine_ball` OR shoulder pain ≥ 4.  
**Engine Action:**
- `movementPattern: rotate` with `develop_power` intent (landmine class)  
**Priority:** High  
**Exceptions:** None  
**Module:** `sessionBlueprints.ts`

---

### RULE RG-014
**Name:** Tempo Regression Slower  
**Purpose:** FBB control recovery.  
**Trigger:** `readiness.amber` on strength slot.  
**Engine Action:**
- Set tempo `41X1` or add 2 sec pause
- Reduce load 5%  
**Priority:** Medium  
**Exceptions:** None  
**Module:** `prescription.ts`

---

### RULE RG-015
**Name:** RPE Target Regression  
**Purpose:** Autoregulation step-back.  
**Trigger:** `readiness.red`.  
**Engine Action:**
- Strength `targetRPE` max 6; power max 5; accessories max 6  
**Priority:** High  
**Exceptions:** None  
**Module:** `prescription.ts`

---

### RULE RG-016
**Name:** Volume Regression Before Pattern Abandonment  
**Purpose:** Keep intent.  
**Trigger:** Any adaptation needed.  
**Engine Action:**
- Order: reduce sets → reduce load → reduce ROM → swap exercise → change pattern (last resort)  
**Priority:** Critical  
**Exceptions:** Severe contraindication → pattern change allowed  
**Module:** `prescription.ts`, `painAdaptation.ts`

---

### RULE RG-017
**Name:** Equipment Regression Bodyweight  
**Purpose:** Replace don't delete.  
**Trigger:** Required equipment missing from `athlete.equipmentAccess`.  
**Engine Action:**
- Search with `bodyweight` in equipment filter
- Same pattern + intent  
**Priority:** High  
**Exceptions:** None  
**Module:** `exerciseSearch.ts`

---

### RULE RG-018
**Name:** Severe Pain Minimal Activation  
**Purpose:** ATG continue training.  
**Trigger:** `pain.severity >= 8`.  
**Engine Action:**
- 1 activation exercise per area only
- Hard contraindication on main lifts for joint  
**Priority:** Critical  
**Exceptions:** None  
**Module:** `painAdaptation.ts`

---

### RULE RG-019
**Name:** Moderate Pain Thorough Activation  
**Trigger:** `pain.severity 1-7`.  
**Engine Action:** 3 activation exercises per area.  
**Priority:** Critical  
**Module:** `painAdaptation.ts`

---

### RULE RG-020
**Name:** Session Continues After Regression  
**Purpose:** ATG pain never stops training.  
**Trigger:** Any regression applied.  
**Engine Action:**
- `exercises.length >= 3` after adaptations
- Reason: "Pain is information — we adapted instead of skipping"  
**Priority:** Critical  
**Exceptions:** Acute medical flag (future)  
**Module:** `sessionBuilder.ts`, `painAdaptation.ts`

---

### RULE RG-021
**Name:** Fallback Relaxation Order Fixed  
**Purpose:** Deterministic search regression.  
**Trigger:** `findExerciseWithFallback` no direct match.  
**Engine Action:**
- Relax order: intent → category → contraindications → joint stress → difficulty → movement-only  
**Priority:** Critical  
**Exceptions:** None  
**Module:** `exerciseSearch.ts`

---

### RULE RG-022
**Name:** Contraindication Relaxation Last Resort  
**Purpose:** Safety before pattern-only match.  
**Trigger:** Still no match after difficulty relax.  
**Engine Action:**
- Movement-only search WITHOUT contraindication relax unless optional slot
- Log all relaxations  
**Priority:** High  
**Exceptions:** Optional slot may drop  
**Module:** `exerciseSearch.ts`

---

### RULE RG-023
**Name:** Missed Exercise No Auto Regression  
**Purpose:** Miss ≠ failure.  
**Trigger:** Exercise skipped in session log.  
**Engine Action:**
- Repeat same prescription next exposure
- Do not step down difficulty  
**Priority:** Medium  
**Exceptions:** If skipped due to pain → RG-001  
**Module:** `sessionResults.ts` (future)

---

### RULE RG-024
**Name:** Alternative Preserves Intent Pattern Equipment Class  
**Purpose:** AI_RULES Need Alternative.  
**Trigger:** User requests alternative.  
**Engine Action:**
- `exerciseAlternative`: match `intents`, `movementPattern`, lower or equal `jointStress`  
**Priority:** High  
**Exceptions:** User-selected equipment filter  
**Module:** `exerciseAlternative.ts`

---

### RULE RG-025
**Name:** Red Readiness Skill Regression  
**Purpose:** FM quality session.  
**Trigger:** `readiness.red` AND skill/power slot.  
**Engine Action:**
- Replace with `category: mobility` or `skill` difficulty 1-2 same pattern family  
**Priority:** High  
**Exceptions:** None  
**Module:** `sessionBuilder.ts`

---

### RULE RG-026
**Name:** Filler Removed Before Primary Regression  
**Purpose:** Protect core work.  
**Trigger:** Time or fatigue pressure.  
**Engine Action:**
- Remove filler exercises before regressing primary prescription  
**Priority:** High  
**Exceptions:** None  
**Module:** `sessionDensity.ts`

---

### RULE RG-027
**Name:** Regression Documented in Reasons  
**Purpose:** Coach voice.  
**Trigger:** Any regression path taken.  
**Engine Action:**
- Append human-readable reason to `reasons[]` or `prescription.notes`  
**Priority:** High  
**Exceptions:** None  
**Module:** All adaptation modules

---

### RULE RG-028
**Name:** No Ego Load Under Pain  
**Purpose:** ATG explicit rule.  
**Trigger:** `pain.severity >= 4` on affected joint.  
**Engine Action:**
- Block load increase in `workingWeightFromHistory`
- Force regression option if at limit  
**Priority:** Critical  
**Exceptions:** None  
**Module:** `lib/progression.ts`

---

### RULE RG-029
**Name:** Training Age Beginner Always Has Regression  
**Purpose:** ATG every exercise regressed.  
**Trigger:** `trainingAge === "beginner"`.  
**Engine Action:**
- `maxDifficulty <= 3` on all slots
- Verify `regressionOptions.length >= 1` on selected exercises (library QA)  
**Priority:** Medium  
**Exceptions:** None  
**Module:** `exerciseSearch.ts`

---

### RULE RG-030
**Name:** Acute Flare Isometric Day  
**Purpose:** ATG movement as rehab.  
**Trigger:** `pain.severity` increased ≥ 3 points from prior session (future).  
**Engine Action:**
- Session bias: activation + isometrics + mobility; strength submax only  
**Priority:** High  
**Exceptions:** None  
**Module:** `decisionEngine.ts` (future)
