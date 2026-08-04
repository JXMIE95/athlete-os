# Recovery Rules

Between-session recovery, missed work, debt, and readiness substrate.

---

### RULE RC-001
**Name:** Sleep Primary Recovery Input  
**Trigger:** `sleepHours` in check-in.  
**Engine Action:** Penalize readiness if < 6h per FM-008.  
**Priority:** Critical  
**Module:** `readiness.ts`

---

### RULE RC-002
**Name:** Stress Competes With Recovery  
**Trigger:** `stress > 6`.  
**Engine Action:** Readiness penalty; bias capacity/mobility mission.  
**Priority:** High  
**Module:** `readiness.ts`, `decisionEngine.ts`

---

### RULE RC-003
**Name:** Soreness Tissue Feedback  
**Trigger:** `soreness > 6`.  
**Engine Action:** Penalty + limit eccentric/jump next session.  
**Priority:** High  
**Module:** `readiness.ts`, `FM-034`

---

### RULE RC-004
**Name:** Energy Available Output  
**Trigger:** `energy < 6`.  
**Engine Action:** Readiness penalty; reduce volume not mission cancel.  
**Priority:** High  
**Module:** `readiness.ts`

---

### RULE RC-005
**Name:** Motivation Adherence Factor  
**Trigger:** `motivation < 5`.  
**Engine Action:** Minor penalty; shorter session OK; maintain habit.  
**Priority:** Medium  
**Module:** `readiness.ts`

---

### RULE RC-006
**Name:** Recovery Is Not Rest Day Only  
**Trigger:** Red readiness.  
**Engine Action:** Session still built — quality/movement/aerobic bias (ATG).  
**Priority:** Critical  
**Module:** `FM-005`

---

### RULE RC-007
**Name:** Missed Session No Cramming  
**Trigger:** Session missed event.  
**Engine Action:** debt++; next session normal volume; FM-031.  
**Priority:** Critical  
**Module:** `trainingDebt.ts`

---

### RULE RC-008
**Name:** Missed Session Preserve High Priority  
**Trigger:** Missed lower/upper/power objective.  
**Engine Action:** Objective status remains pending/deferred; debt increases.  
**Priority:** High  
**Module:** `trainingDebt.ts`

---

### RULE RC-009
**Name:** Missed Accessory No Auto ReAdd  
**Trigger:** Accessory skipped in session.  
**Engine Action:** Do not prioritize same accessory next session unless debt rule.  
**Priority:** High  
**Module:** ENGINE.md

---

### RULE RC-010
**Name:** Training Debt Surfaces In Decision  
**Trigger:** `debtLeader.amount > 0`.  
**Engine Action:** `decisionEngine` reason + score boost for debt objective.  
**Priority:** High  
**Module:** `decisionEngine.ts`, `trainingDebt.ts`

---

### RULE RC-011
**Name:** Debt Does Not Multiply Volume  
**Trigger:** debt > 1.  
**Engine Action:** Score priority only — never sets *= debt.  
**Priority:** Critical  
**Module:** `FM-031`

---

### RULE RC-012
**Name:** Completed Objective Removed  
**Trigger:** Session result marks objective complete.  
**Engine Action:** Remove from active queue; debt cleared for that objective.  
**Priority:** High  
**Module:** `sessionResults.ts` (future)

---

### RULE RC-013
**Name:** Deferred Objective Lower Priority  
**Trigger:** `objective.status === "deferred"`.  
**Engine Action:** Considered after pending in `activeObjectives()`.  
**Priority:** Medium  
**Module:** `decisionEngine.ts`

---

### RULE RC-014
**Name:** Green Readiness Recovery Adequate  
**Trigger:** Green.  
**Engine Action:** Full progression and filler allowed.  
**Priority:** High  
**Module:** `FM-001`

---

### RULE RC-015
**Name:** Two Red Days Mobility Mission  
**Trigger:** 2 consecutive red (future).  
**Engine Action:** `improve_mobility` mission score += large boost.  
**Priority:** High  
**Module:** `FM-024`

---

### RULE RC-016
**Name:** Low Soreness Conditioning Aids Recovery  
**Trigger:** Green + capacity debt.  
**Engine Action:** Zone 2 session for cardiac output recovery.  
**Priority:** Medium  
**Module:** `joel-jamieson.md` principles

---

### RULE RC-017
**Name:** Breathing Cooldown Recovery  
**Trigger:** Session ends with cooldown mobility.  
**Engine Action:** FBB downshift — parasympathetic (future breathing exercise).  
**Priority:** Low  
**Module:** `sessionBlueprints.ts`

---

### RULE RC-018
**Name:** Session Results Update Performance  
**Trigger:** Session complete logged.  
**Engine Action:** `sessionResults` → `exercisePerformance` for next build.  
**Priority:** Critical  
**Module:** `sessionResults.ts`

---

### RULE RC-019
**Name:** RPE History Informs Recovery Need  
**Trigger:** `lastRPE` consistently above target.  
**Engine Action:** Do not progress; consider amber-equivalent prescription next time.  
**Priority:** High  
**Module:** `lib/progression.ts`

---

### RULE RC-020
**Name:** Pain Report Improves Coaching  
**Trigger:** Any pain reported.  
**Engine Action:** Never penalize athlete; adapt session (AD rules).  
**Priority:** Critical  
**Module:** `painAdaptation.ts`, ATHLETE_METHOD

---

### RULE RC-021
**Name:** Weekly Queue Not Calendar  
**Trigger:** Mission selection.  
**Engine Action:** Objectives not Mon=chest; use priority/debt/readiness.  
**Priority:** High  
**Module:** `decisionEngine.ts`

---

### RULE RC-022
**Name:** Recovery Cost Objective Metadata  
**Trigger:** Mission scoring.  
**Engine Action:** Factor `objective.recoveryCost` when readiness marginal.  
**Priority:** Medium  
**Module:** `decisionEngine.ts` (future)

---

### RULE RC-023
**Name:** In Season Maintain Not Build  
**Trigger:** `athlete.seasonPhase === in_season` (future).  
**Engine Action:** Volume -30%; skill/power touch; strength maintain.  
**Priority:** Medium  
**Module:** `decisionEngine.ts` (future)

---

### RULE RC-024
**Name:** Off Season Build Capacity  
**Trigger:** `seasonPhase off_season` (future).  
**Engine Action:** Boost lower force and capacity debt resolution.  
**Priority:** Medium  
**Module:** `decisionEngine.ts` (future)

---

### RULE RC-025
**Name:** Habit Maintenance Red Day  
**Trigger:** Red readiness.  
**Engine Action:** Minimum 3 exercises; athlete completes check-in habit.  
**Priority:** High  
**Module:** `FM-020`

---

### RULE RC-026
**Name:** Readiness Limiting Factors Exposed  
**Trigger:** Any limiting factor.  
**Engine Action:** Display in UI + decision reasons.  
**Priority:** High  
**Module:** `decisionEngine.ts`, `readiness.ts`

---

### RULE RC-027
**Name:** Time Available Recovery Constraint  
**Trigger:** `availableMinutes` low.  
**Engine Action:** Density reduce, not skip session.  
**Priority:** High  
**Module:** `FM-015`

---

### RULE RC-028
**Name:** Merge Objectives When Time Poor  
**Trigger:** `objective.canMerge` + minutes < 45 (future).  
**Engine Action:** Combine upper+lower hybrid blueprint flag.  
**Priority:** Low  
**Module:** `decisionEngine.ts` (future)

---

### RULE RC-029
**Name:** Drop Low Priority When Overloaded  
**Trigger:** Multiple debts + red readiness (future).  
**Engine Action:** Drop accessories and optional objectives before primary.  
**Priority:** High  
**Module:** ENGINE.md

---

### RULE RC-030
**Name:** Long Term Sustainability Default  
**Trigger:** All programming defaults.  
**Engine Action:** Prefer rules that allow training tomorrow over max today.  
**Priority:** Critical  
**Module:** All modules — meta rule
