# Power Rules

Explosive work, velocity intent, plyometrics, throws, Olympic derivatives.

---

### RULE PW-001
**Name:** Power Early In Session  
**Trigger:** Power component in blueprint.  
**Engine Action:** Resolve power slots before strength slots in output order.  
**Priority:** Critical  
**Module:** `MP-004`, `sessionBuilder.ts`

---

### RULE PW-002
**Name:** Low Rep Power Prescription  
**Trigger:** `category === "power"`.  
**Engine Action:** Default 5x3, tempo X, rest 90s+, targetRPE 5-6.  
**Priority:** Critical  
**Module:** `prescriptionDefaults.ts`, `prescription.ts`

---

### RULE PW-003
**Name:** Velocity Intent Note  
**Trigger:** Power prescription generated.  
**Engine Action:** Notes include "Explosive intent. Stop if output drops."  
**Priority:** High  
**Module:** `prescriptionDefaults.ts`

---

### RULE PW-004
**Name:** Stop When Output Drops  
**Trigger:** User logs RPE > 7 on power set (future).  
**Engine Action:** End power block early; do not complete remaining sets.  
**Priority:** High  
**Module:** `sessionResults.ts` (future)

---

### RULE PW-005
**Name:** Power Requires Green Or Amber  
**Trigger:** Power exercise selection.  
**Engine Action:** Red → omit or regression hop/skill only.  
**Priority:** Critical  
**Module:** `MP-008`, `FM-005`

---

### RULE PW-006
**Name:** Full Rest Power Sets  
**Trigger:** Power prescription.  
**Engine Action:** Rest minimum 90s; 2 min if readiness amber.  
**Priority:** High  
**Module:** `prescription.ts`

---

### RULE PW-007
**Name:** No Power Grind  
**Trigger:** `targetRPE` on power.  
**Engine Action:** Cap targetRPE at 6 green, 5 amber, 5 red (omit).  
**Priority:** High  
**Module:** `prescription.ts`

---

### RULE PW-008
**Name:** Throw Without Med Ball Substitute  
**Trigger:** Throw slot + no medicine_ball.  
**Engine Action:** Search rotate pattern landmine/cable chop `develop_power` intent.  
**Priority:** High  
**Module:** `RG-013`, `sessionBlueprints.ts`

---

### RULE PW-009
**Name:** Jump Joint Stress Caps  
**Trigger:** Knee/ankle pain ≥ 4.  
**Engine Action:** `maxJointStress.knee/ankle` low; difficulty ≤ 2.  
**Priority:** Critical  
**Module:** `exerciseSearch.ts`

---

### RULE PW-010
**Name:** Red Omit Max Jump  
**Trigger:** `readiness.red`.  
**Engine Action:** Skip jump category power OR submax only.  
**Priority:** Critical  
**Module:** `FM-005`

---

### RULE PW-011
**Name:** Olympic Derivative Difficulty Cap  
**Trigger:** Hinge power clean/pull selection.  
**Engine Action:** `maxDifficulty` per readiness; beginners max 3.  
**Priority:** High  
**Module:** `exerciseSearch.ts`

---

### RULE PW-012
**Name:** Power Progression Complexity Not Load  
**Trigger:** Power progression event.  
**Engine Action:** Use `progressionOptions` exercise swap; load change secondary.  
**Priority:** High  
**Module:** `PR-021`

---

### RULE PW-013
**Name:** Med Ball Throw Intent  
**Trigger:** Throw search.  
**Engine Action:** `movementPattern: throw`, `category: power`, equipment medicine_ball.  
**Priority:** High  
**Module:** `exerciseSearch.ts`

---

### RULE PW-014
**Name:** KB Swing Hinge Power  
**Trigger:** Hinge power slot, kettlebell available.  
**Engine Action:** Valid power hinge; joint stress moderate.  
**Priority:** Medium  
**Module:** `exerciseSearch.ts`

---

### RULE PW-015
**Name:** Power Debt Mission Boost  
**Trigger:** Power objective debt > 0.  
**Engine Action:** `decisionEngine` boost develop_power score.  
**Priority:** High  
**Module:** `trainingDebt.ts`

---

### RULE PW-016
**Name:** Plyometric Readiness Composite  
**Trigger:** Jump exercise before selection.  
**Engine Action:** Require readiness ≥ amber AND knee pain < 4 AND ankle pain < 4 OR regression hop.  
**Priority:** Critical  
**Module:** `MP-008`

---

### RULE PW-017
**Name:** Power Mission Blueprint Minimum  
**Trigger:** `develop_power` build.  
**Engine Action:** warmup + jump + throw/rotate + hinge + carry + mobility minimum.  
**Priority:** High  
**Module:** `sessionBlueprints.ts`

---

### RULE PW-018
**Name:** Contrast Training Not Auto  
**Trigger:** Session build.  
**Engine Action:** Do not auto-pair heavy strength immediately with jump (future flag).  
**Priority:** Medium  
**Module:** `sessionBuilder.ts`

---

### RULE PW-019
**Name:** Skill Power Locomotion  
**Trigger:** Sprint/acceleration exercises.  
**Engine Action:** Category skill or power; full recovery between reps.  
**Priority:** High  
**Module:** `exerciseSearch.ts`

---

### RULE PW-020
**Name:** Power Set Cap Amber  
**Trigger:** Amber readiness.  
**Engine Action:** Max 3 sets power.  
**Priority:** High  
**Module:** `FM-017`

---

### RULE PW-021
**Name:** Shoulder Pain Throw Limit  
**Trigger:** Shoulder pain ≥ 4.  
**Engine Action:** Exclude throw; use rotate submax only.  
**Priority:** High  
**Module:** `painAdaptation.ts`

---

### RULE PW-022
**Name:** Lower Back Pain Olympic Limit  
**Trigger:** Lower back pain ≥ 6.  
**Engine Action:** Exclude clean/snatch; allow pull regression or KB swing light.  
**Priority:** High  
**Module:** `exerciseSearch.ts`

---

### RULE PW-023
**Name:** Power Estimated Minutes Low  
**Trigger:** Power prescription estimate.  
**Engine Action:** High rest → fewer minutes per set in `estimateMinutes`.  
**Priority:** Low  
**Module:** `prescription.ts`

---

### RULE PW-024
**Name:** Explosive Repeat Not Default  
**Trigger:** Auto conditioning.  
**Engine Action:** Jamieson explosive repeat requires explicit template.  
**Priority:** Low  
**Module:** `conditioning.md`

---

### RULE PW-025
**Name:** Power Selection Reason  
**Trigger:** Power exercise prescribed.  
**Engine Action:** Mention CNS freshness and intent in `selectionReason`.  
**Priority:** Low  
**Module:** `prescription.ts`
