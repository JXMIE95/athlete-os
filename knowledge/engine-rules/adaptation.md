# Adaptation Rules

Pain, equipment, missed work, equipment swaps, contraindications.

---

### RULE AD-001
**Name:** Pain Never Stops Session  
**Trigger:** Any `pain.hasPain === true`.  
**Engine Action:** Build session; apply activation + stress limits + volume cuts.  
**Priority:** Critical  
**Module:** `painAdaptation.ts`, `RG-020`

---

### RULE AD-002
**Name:** Pain Severity Tier Moderate  
**Trigger:** `severity 1-7`.  
**Engine Action:** Moderate protocol: 3 activation exercises, joint stress limits, volume -1 on loaded patterns.  
**Priority:** Critical  
**Module:** `painActivation.ts`

---

### RULE AD-003
**Name:** Pain Severity Tier Severe  
**Trigger:** `severity >= 8`.  
**Engine Action:** Severe protocol: 1 activation; `painContraindications` active.  
**Priority:** Critical  
**Module:** `painActivation.ts`

---

### RULE AD-004
**Name:** Pain Upper Back Maps Shoulder Stress  
**Trigger:** `upperBack` or `shoulder` pain.  
**Engine Action:** `painAreasForJointStress.shoulder` = max(shoulder, upperBack severity).  
**Priority:** High  
**Module:** `painAdaptation.ts`

---

### RULE AD-005
**Name:** Reduce Load Under Pain  
**Trigger:** `pain.severity >= 4` on stressed joint.  
**Engine Action:** Block load increase; apply RG-028.  
**Priority:** Critical  
**Module:** `lib/progression.ts`

---

### RULE AD-006
**Name:** Reduce ROM Under Pain  
**Trigger:** `pain.severity >= 4` + ROM-heavy exercise.  
**Engine Action:** Select `regressionOptions` shorter ROM.  
**Priority:** High  
**Module:** `RG-008`

---

### RULE AD-007
**Name:** Swap Lower Stress Same Pattern  
**Trigger:** Pain blocks current exercise.  
**Engine Action:** `exerciseAlternative` or fallback with lower `jointStress`.  
**Priority:** Critical  
**Module:** `exerciseAlternative.ts`

---

### RULE AD-008
**Name:** Preserve Mission Under Pain  
**Trigger:** Pain on lower body + lower force mission.  
**Engine Action:** Mission unchanged; method adapts per ENGINE.md.  
**Priority:** Critical  
**Module:** `decisionEngine.ts`

---

### RULE AD-009
**Name:** Pain Lower Force Score Penalty  
**Trigger:** Hip/lowerBack pain ≥ 5 + lower objective name.  
**Engine Action:** `decisionEngine` score -= 40 (not elimination).  
**Priority:** High  
**Module:** `decisionEngine.ts`

---

### RULE AD-010
**Name:** Pain Upper Force Score Penalty  
**Trigger:** Shoulder/upperBack pain ≥ 5 + upper objective.  
**Engine Action:** score -= 35.  
**Priority:** High  
**Module:** `decisionEngine.ts`

---

### RULE AD-011
**Name:** Pain Knee Power Penalty  
**Trigger:** Knee pain ≥ 5 + power intent develop_power.  
**Engine Action:** score -= 30.  
**Priority:** High  
**Module:** `decisionEngine.ts`

---

### RULE AD-012
**Name:** Equipment Unavailable Swap  
**Trigger:** Selected exercise equipment not in `athlete.equipmentAccess`.  
**Engine Action:** Search alternatives same intent/pattern/lower stress.  
**Priority:** Critical  
**Module:** `exerciseSearch.ts`, ENGINE.md

---

### RULE AD-013
**Name:** Equipment Intent Match Priority  
**Trigger:** Equipment swap.  
**Engine Action:** Match order: intent → movementPattern → primaryGoal → jointStress → equipment.  
**Priority:** Critical  
**Module:** ENGINE.md

---

### RULE AD-014
**Name:** Need Alternative User Initiated  
**Trigger:** User taps need alternative.  
**Engine Action:** `exerciseAlternative` preserving mission + pattern.  
**Priority:** High  
**Module:** `exerciseAlternative.ts`, AI_RULES

---

### RULE AD-015
**Name:** Injury History Contraindication  
**Trigger:** `injury.severity >= 6`.  
**Engine Action:** Exclude exercises with matching `contraindication`.  
**Priority:** Critical  
**Module:** `sessionBuilder.ts`

---

### RULE AD-016
**Name:** Acute Injury Protocol Future  
**Trigger:** `acuteInjury` flag (future).  
**Engine Action:** Mobility mission only; medical referral copy.  
**Priority:** Critical  
**Module:** `decisionEngine.ts` (future)

---

### RULE AD-017
**Name:** Missed Main Lift Preserve Intent  
**Trigger:** Main lift skipped last session.  
**Engine Action:** Same pattern slot next eligible session; no extra volume.  
**Priority:** High  
**Module:** ENGINE.md

---

### RULE AD-018
**Name:** Missed Accessory Drop  
**Trigger:** Accessory skipped.  
**Engine Action:** No automatic re-add.  
**Priority:** High  
**Module:** ENGINE.md, RC-009

---

### RULE AD-019
**Name:** Poor Readiness Skill Mobility Keep  
**Trigger:** `readiness.red`.  
**Engine Action:** Keep skill/mobility; cut strength volume/power.  
**Priority:** Critical  
**Module:** ENGINE.md, `FM-005`

---

### RULE AD-020
**Name:** Explain Every Adaptation  
**Trigger:** Any adaptation applied.  
**Engine Action:** Append to `reasons[]` or `prescription.notes` or `selectionReason`.  
**Priority:** Critical  
**Module:** All engine modules

---

### RULE AD-021
**Name:** Pain Activation Reason Copy  
**Trigger:** Activation block added.  
**Engine Action:** Include severity and area in reasons; "Pain is information" line.  
**Priority:** High  
**Module:** `painAdaptation.ts`

---

### RULE AD-022
**Name:** Relaxation Reason Copy  
**Trigger:** Fallback used.  
**Engine Action:** SB-007 reason string.  
**Priority:** Medium  
**Module:** `sessionBuilder.ts`

---

### RULE AD-023
**Name:** State Change Regenerate Session  
**Trigger:** Check-in delta meaningful.  
**Engine Action:** SB-030 regenerate.  
**Priority:** High  
**Module:** Client pipeline

---

### RULE AD-024
**Name:** Available Minutes Session Cap  
**Trigger:** `availableMinutes` set.  
**Engine Action:** Duration and set reductions; never exceed time in metadata.  
**Priority:** High  
**Module:** `sessionBuilder.ts`

---

### RULE AD-025
**Name:** Preference Lowest Priority  
**Trigger:** Mission tie-break.  
**Engine Action:** ENGINE hierarchy: preference last.  
**Priority:** Medium  
**Module:** `decisionEngine.ts`

---

### RULE AD-026
**Name:** Safety Highest Priority  
**Trigger:** Contraindication conflict.  
**Engine Action:** Exclude exercise even if mission weakens.  
**Priority:** Critical  
**Module:** `exerciseSearch.ts`

---

### RULE AD-027
**Name:** Recovery Second Priority  
**Trigger:** Red readiness vs mission desire.  
**Engine Action:** Recovery rules override performance quality.  
**Priority:** Critical  
**Module:** ENGINE.md hierarchy

---

### RULE AD-028
**Name:** Method Before Mission Change  
**Trigger:** Conflict between mission and state.  
**Engine Action:** Adapt prescription/search first; change mission only if cost > benefit (future scoring).  
**Priority:** Critical  
**Module:** ENGINE.md

---

### RULE AD-029
**Name:** Format Pain Summary Decision  
**Trigger:** Active pain in decision.  
**Engine Action:** `formatActivePainSummary` in decision reasons when ATG+FBB copy.  
**Priority:** Medium  
**Module:** `decisionEngine.ts`

---

### RULE AD-030
**Name:** No Pain Shaming Copy  
**Trigger:** Pain-related UI strings.  
**Engine Action:** Forbidden phrases: "skipped due to pain", "you failed", "rest day required".  
**Priority:** Critical  
**Module:** UX copy QA

---

### RULE AD-031
**Name:** Bilateral Pain Both Sides  
**Trigger:** Unilateral exercise with pain one side (future).  
**Engine Action:** Prescribe reps each side; reduce load to pain-free side cap.  
**Priority:** Medium  
**Module:** `prescription.ts` (future)

---

### RULE AD-032
**Name:** Neck Pain Limit Overhead  
**Trigger:** `neck` or `shoulder` pain ≥ 4.  
**Engine Action:** Cap shoulder joint stress low on push/overhead.  
**Priority:** High  
**Module:** `deriveMaxJointStress`

---

### RULE AD-033
**Name:** Ankle Pain Limit Jump Sprint  
**Trigger:** `ankle.pain >= 4`.  
**Engine Action:** Exclude jump/sprint power; mobility ankle focus.  
**Priority:** High  
**Module:** `exerciseSearch.ts`

---

### RULE AD-034
**Name:** Hip Pain Limit Deep Squat  
**Trigger:** `hip.pain >= 5`.  
**Engine Action:** maxJointStress hip moderate; prefer split squat regressions.  
**Priority:** High  
**Module:** `sessionBuilder.ts`

---

### RULE AD-035
**Name:** Training Debt Adaptation Not Panic  
**Trigger:** High debt.  
**Engine Action:** Prioritize mission next session; do not double volume.  
**Priority:** Critical  
**Module:** `trainingDebt.ts`
