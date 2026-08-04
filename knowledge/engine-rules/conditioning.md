# Conditioning Rules

Energy system placement, intensity, and interference with strength/power.

---

### RULE CD-001
**Name:** Conditioning Owns Capacity Mission  
**Trigger:** `mission.intent === "develop_capacity"`.  
**Engine Action:** Primary slot `category: conditioning`; duration default 20 min zone 2.  
**Priority:** Critical  
**Module:** `sessionBlueprints.ts`, `prescriptionDefaults.ts`

---

### RULE CD-002
**Name:** No HIIT Filler On Strength Missions  
**Trigger:** Mission in `develop_lower_force`, `develop_upper_force`, `develop_power`.  
**Engine Action:** Filler pool excludes glycolytic high-fatigue conditioning.  
**Priority:** Critical  
**Module:** `sessionDensity.ts`

---

### RULE CD-003
**Name:** Low Soreness Finisher Allowed  
**Trigger:** Lower force mission + green readiness + time remaining.  
**Engine Action:** Allow locomotion/sled exercises with `fatigueScore < 20` as last slot.  
**Priority:** Medium  
**Module:** `sessionDensity.ts` (future)

---

### RULE CD-004
**Name:** Zone 2 Default Intensity  
**Trigger:** Capacity prescription.  
**Engine Action:** Notes: "Steady aerobic pace. Stay in zone 2."; no RPE above 6 target.  
**Priority:** High  
**Module:** `prescriptionDefaults.ts`

---

### RULE CD-005
**Name:** Conditioning Complements Not Destroys  
**Trigger:** FBB conditioning block on hybrid day (future).  
**Engine Action:** Conditioning duration ≤ 15 min when strength primary same session.  
**Priority:** High  
**Module:** `prescription.ts` (future)

---

### RULE CD-006
**Name:** Red Readiness No Hard Conditioning  
**Trigger:** `readiness.red`.  
**Engine Action:** Only cardiac output / easy walk / mobility locomotion.  
**Priority:** Critical  
**Module:** `FM-006`

---

### RULE CD-007
**Name:** Amber Conditioning Duration Cut  
**Trigger:** Amber + conditioning slot.  
**Engine Action:** Duration * 0.75.  
**Priority:** High  
**Module:** `FM-004`

---

### RULE CD-008
**Name:** High Low Weekly Placement  
**Trigger:** Weekly plan (future).  
**Engine Action:** Hard conditioning not same day as max strength + max power.  
**Priority:** High  
**Module:** `decisionEngine.ts` (future)

---

### RULE CD-009
**Name:** Alactic Work Not Conditioning Category  
**Trigger:** Power jumps/throws.  
**Engine Action:** Categorize as `power`, not `conditioning`.  
**Priority:** High  
**Module:** `prescription.ts`

---

### RULE CD-010
**Name:** Lactic Intervals Sparingly  
**Trigger:** Default athlete programming.  
**Engine Action:** No lactic intervals unless combat sport flag (future).  
**Priority:** Medium  
**Module:** `decisionEngine.ts` (future)

---

### RULE CD-011
**Name:** Aerobic Base Debt Priority  
**Trigger:** `trainingDebt` for capacity objective > 2.  
**Engine Action:** Boost `develop_capacity` mission score + debt boost.  
**Priority:** High  
**Module:** `trainingDebt.ts`, `decisionEngine.ts`

---

### RULE CD-012
**Name:** Conditioning After Strength Same Session  
**Trigger:** Combined session architecture.  
**Engine Action:** Conditioning slot index > all strength indices.  
**Priority:** High  
**Module:** `MP-023`

---

### RULE CD-013
**Name:** Carry As Low Conditioning  
**Trigger:** Carry finisher.  
**Engine Action:** Prescribe distance/time; `fatigueScore` moderate — not metcon.  
**Priority:** Medium  
**Module:** `prescription.ts` (future)

---

### RULE CD-014
**Name:** Sled Drag Blood Flow  
**Trigger:** ATG finisher + sled equipment.  
**Engine Action:** Prefer backward/forward sled drag class; duration not sets.  
**Priority:** Medium  
**Module:** `exerciseSearch.ts`

---

### RULE CD-015
**Name:** Conditioning Duration Cap By Time  
**Trigger:** `availableMinutes < 60`.  
**Engine Action:** Max conditioning duration = `availableMinutes * 0.35`.  
**Priority:** High  
**Module:** `prescription.ts` (future)

---

### RULE CD-016
**Name:** No Conditioning Before Power  
**Trigger:** Power mission same session.  
**Engine Action:** Conditioning forbidden before power slots.  
**Priority:** Critical  
**Module:** `sessionBlueprints.ts`

---

### RULE CD-017
**Name:** Sport Specific Conditioning Future  
**Trigger:** Athlete sport profile (future).  
**Engine Action:** Map work:rest ratio to interval prescription.  
**Priority:** Low  
**Module:** `prescription.ts` (future)

---

### RULE CD-018
**Name:** Conditioning Mission Fatigue Cost Low  
**Trigger:** Capacity objective.  
**Engine Action:** `fatigueCost` typically 30; prefer on amber days.  
**Priority:** Medium  
**Module:** `data/objectives.ts`

---

### RULE CD-019
**Name:** Interference Check Next Day  
**Trigger:** Heavy legs today (future).  
**Engine Action:** Tomorrow bias upper or capacity, not power.  
**Priority:** Medium  
**Module:** `decisionEngine.ts` (future)

---

### RULE CD-020
**Name:** Explain Conditioning Choice  
**Trigger:** Capacity mission selected.  
**Engine Action:** Reason: aerobic base / debt / recovery support.  
**Priority:** Medium  
**Module:** `decisionEngine.ts`

---

### RULE CD-021
**Name:** Mixed Conditioning FBB Optional  
**Trigger:** Green + time surplus + upper force (future).  
**Engine Action:** 8-12 min mixed modal `fatigueScore < 45` max.  
**Priority:** Low  
**Module:** `sessionDensity.ts` (future)

---

### RULE CD-022
**Name:** EMOM Not Default Engine Pattern  
**Trigger:** Any auto session.  
**Engine Action:** Do not auto-generate EMOM without explicit template flag.  
**Priority:** Medium  
**Module:** `prescription.ts`

---

### RULE CD-023
**Name:** Row Bike Swim Equipment Filter  
**Trigger:** Capacity search.  
**Engine Action:** Match available equipment; bodyweight locomotion fallback.  
**Priority:** High  
**Module:** `exerciseSearch.ts`

---

### RULE CD-024
**Name:** Capacity Session Minimum Components  
**Trigger:** `develop_capacity` build.  
**Engine Action:** warmup + conditioning + core + carry + mobility — core required.  
**Priority:** High  
**Module:** `sessionBlueprints.ts`

---

### RULE CD-025
**Name:** Jamieson Middle Zone Avoidance  
**Trigger:** Auto prescription of conditioning intensity.  
**Engine Action:** Target RPE 4-6 steady OR RPE 9+ brief alactic — avoid RPE 7-8 steady default.  
**Priority:** High  
**Module:** `prescription.ts` (future)
