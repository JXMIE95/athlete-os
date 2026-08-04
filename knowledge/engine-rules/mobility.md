# Mobility Rules

Loaded mobility, prep, cooldown, and standards integration.

---

### RULE MB-001
**Name:** Mobility Primer Every Force Session  
**Trigger:** Mission in lower/upper/power force.  
**Engine Action:** Blueprint includes mobility component with `searchIntent: improve_mobility` before strength.  
**Priority:** Critical  
**Module:** `sessionBlueprints.ts`

---

### RULE MB-002
**Name:** Loaded Mobility Over Passive Default  
**Trigger:** Mobility slot selection.  
**Engine Action:** Prefer exercises with `primaryGoal: mobility` under load or active ROM; not static-only tags.  
**Priority:** High  
**Module:** `exerciseSearch.ts`

---

### RULE MB-003
**Name:** Pain Mobility Activation Overlap  
**Trigger:** Active pain area.  
**Engine Action:** Pain activation exercises may satisfy part of mobility primer intent for that joint.  
**Priority:** Medium  
**Module:** `painAdaptation.ts`

---

### RULE MB-004
**Name:** Spinal Mobility Before Axial Load  
**Trigger:** Lower back or neck pain ≥ 1.  
**Engine Action:** Mobility primer must include low spinal stress mobility pattern.  
**Priority:** High  
**Module:** `MP-026`

---

### RULE MB-005
**Name:** Hip Mobility Before Squat  
**Trigger:** Squat pattern strength slot in session.  
**Engine Action:** Primer includes hip `movementPattern: mobility` or squat accessory mobility.  
**Priority:** High  
**Module:** `sessionBlueprints.ts`

---

### RULE MB-006
**Name:** T Spine Before Overhead  
**Trigger:** Push/overhead strength slot.  
**Engine Action:** Primer includes rotate or mobility T-spine class.  
**Priority:** Medium  
**Module:** `exerciseSearch.ts` (future)

---

### RULE MB-007
**Name:** Ankle Mobility Before Jump  
**Trigger:** Jump slot scheduled.  
**Engine Action:** Ankle CARs or wall mobility in prep (MP-027).  
**Priority:** High  
**Module:** `sessionBuilder.ts`

---

### RULE MB-008
**Name:** Mobility Duration Prescription  
**Trigger:** `category: mobility`.  
**Engine Action:** Default 2 sets x 5/side, 30s rest OR warmup duration block 5 min.  
**Priority:** Medium  
**Module:** `prescriptionDefaults.ts`

---

### RULE MB-009
**Name:** Red Readiness Expand Mobility  
**Trigger:** `readiness.red`.  
**Engine Action:** Mobility sets +1; strength sets -1.  
**Priority:** High  
**Module:** `FM-007`

---

### RULE MB-010
**Name:** Cooldown Mobility Last Block  
**Trigger:** Final mobility component.  
**Engine Action:** Placed after carry/conditioning; before filler.  
**Priority:** Medium  
**Module:** `MP-022`

---

### RULE MB-011
**Name:** Mobility Mission Triple Block  
**Trigger:** `improve_mobility` mission.  
**Engine Action:** Minimum 3 mobility pattern slots + core + warmup.  
**Priority:** High  
**Module:** `sessionBlueprints.ts`

---

### RULE MB-012
**Name:** Standards Tracking Future  
**Trigger:** Athlete benchmark (future).  
**Engine Action:** Mobility progression PR-022 when standard met 3x.  
**Priority:** Low  
**Module:** `progression.ts` (future)

---

### RULE MB-013
**Name:** CARs Low Fatigue Daily  
**Trigger:** Filler or activation.  
**Engine Action:** hip-cars, shoulder-cars, ankle-cars class `fatigueScore < 15`.  
**Priority:** Medium  
**Module:** `sessionDensity.ts`

---

### RULE MB-014
**Name:** Squat Pattern Mobility ATG  
**Trigger:** ATG split squat, deep squat hold in library.  
**Engine Action:** Valid for mobility mission and lower force primer.  
**Priority:** Medium  
**Module:** `exerciseSearch.ts`

---

### RULE MB-015
**Name:** No Passive Only Session  
**Trigger:** Mobility mission build complete.  
**Engine Action:** At least one loaded or active end-range exercise per session.  
**Priority:** High  
**Module:** `sessionBuilder.ts` (future validation)

---

### RULE MB-016
**Name:** Mobility Tempo Slow  
**Trigger:** Mobility prescription.  
**Engine Action:** Notes include slow controlled; no explosive tempo.  
**Priority:** Medium  
**Module:** `prescription.ts`

---

### RULE MB-017
**Name:** Pain Severe Avoid End Range Load  
**Trigger:** `pain.severity >= 8` on joint.  
**Engine Action:** Mobility isometric and short ROM only for that joint.  
**Priority:** High  
**Module:** `painAdaptation.ts`

---

### RULE MB-018
**Name:** Warmup Category Duration  
**Trigger:** `category: warmup`.  
**Engine Action:** `duration: 5 min` default template.  
**Priority:** Medium  
**Module:** `prescriptionDefaults.ts`

---

### RULE MB-019
**Name:** Movement Prep Breathing  
**Trigger:** First warmup slot (FBB).  
**Engine Action:** Notes reference breathing and positional reset (future explicit breathing exercises).  
**Priority:** Low  
**Module:** `prescription.ts` (future)

---

### RULE MB-020
**Name:** Mobility Not Separate Day Required  
**Trigger:** Weekly plan.  
**Engine Action:** Mobility integrated every session + optional mobility mission in queue.  
**Priority:** High  
**Module:** `synthesis.md` architecture

---

### RULE MB-021
**Name:** Joint Theme Mobility  
**Trigger:** Knee pain active.  
**Engine Action:** Primer bias: patellar, tibialis, ankle wall, split squat mobility.  
**Priority:** High  
**Module:** `painActivation.ts`

---

### RULE MB-022
**Name:** Shoulder Theme Mobility  
**Trigger:** Shoulder pain active.  
**Engine Action:** wall-slide, shoulder-cars, band-pull-apart in activation/primer.  
**Priority:** High  
**Module:** `painActivation.ts`

---

### RULE MB-023
**Name:** Hip Theme Mobility  
**Trigger:** Hip pain active.  
**Engine Action:** hip-cars, 90-90, half-kneeling flexor, worlds greatest stretch class.  
**Priority:** High  
**Module:** `painActivation.ts`

---

### RULE MB-024
**Name:** Mobility Filler Last Resort  
**Trigger:** Time budget filler.  
**Engine Action:** Mobility filler only if robustness slots exhausted.  
**Priority:** Low  
**Module:** `sessionDensity.ts`

---

### RULE MB-025
**Name:** Explain Mobility Slot  
**Trigger:** Mobility exercise selected.  
**Engine Action:** `selectionReason` references prep for today's primary pattern.  
**Priority:** Medium  
**Module:** `prescription.ts`
