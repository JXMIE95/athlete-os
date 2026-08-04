# Movement Priority Rules

Ordered rules for movement pattern sequencing, slot priority, and pattern preservation.

---

### RULE MP-001
**Name:** Never Progress Load Before Movement Quality  
**Purpose:** Prevent force production without control (ATG + FBB).  
**Trigger:** `lastRPE > lastTargetRPE + 1` OR `readiness.status === "red"` OR any `pain.severity >= 4` on joint stressed by exercise.  
**Engine Action:**
- Do not increment `targetWeight` in `workingWeightFromHistory`
- Prefer `regressionOptions[0]` if next load would be prescribed
- Append reason: movement quality gates load today  
**Priority:** Critical  
**Exceptions:** None for general population  
**Module:** `prescription.ts`, `lib/progression.ts`

---

### RULE MP-002
**Name:** Never Remove Primary Movement Intent  
**Purpose:** Mission survives; method flexes (ENGINE.md).  
**Trigger:** Exercise search returns zero matches for required (non-optional, non-filler) blueprint slot.  
**Engine Action:**
- Invoke `findExerciseWithFallback` full relaxation chain
- If still zero: relax `movementPattern` one step within same intent family (squat → single-leg squat pattern)
- If still zero: log reason; do NOT drop mission — use emergency fallback block  
**Priority:** Critical  
**Exceptions:** `optional: true` or `filler: true` slots may drop  
**Module:** `sessionBuilder.ts`, `exerciseSearch.ts`

---

### RULE MP-003
**Name:** Remove Accessories Before Compounds  
**Purpose:** FBB fatigue management — primary intent preserved.  
**Trigger:** `readiness.status === "amber"` OR `availableMinutes < 45` OR `estimatedSessionMinutes > availableMinutes`.  
**Engine Action:**
- Remove filler components first
- Remove optional blueprint components second
- Reduce accessory slot sets by 1 (floor 2) third
- Do NOT remove primary strength/power slots before accessories exhausted  
**Priority:** High  
**Exceptions:** Robustness activation for active pain (AD rules) never removed  
**Module:** `sessionBuilder.ts`, `prescription.ts`

---

### RULE MP-004
**Name:** Power Precedes Maximal Strength Same Session  
**Purpose:** CNS freshness for velocity (FBB block order).  
**Trigger:** Blueprint contains both `power` and `strength` components.  
**Engine Action:**
- Emit exercises in blueprint order: power components before strength components
- Never reorder strength before power in `buildSession` output  
**Priority:** Critical  
**Exceptions:** `readiness.status === "red"` → skip power slots, keep strength at submax (PW-010)  
**Module:** `sessionBuilder.ts`

---

### RULE MP-005
**Name:** Mobility Precedes Loaded Mobility  
**Purpose:** ATG sensory and ROM prep before load.  
**Trigger:** Session includes both `category: mobility` and `category: strength` slots.  
**Engine Action:**
- Warmup and mobility primer slots precede all strength slots in output array
- Pain activation prepends before warmup (AD-001)  
**Priority:** Critical  
**Exceptions:** None  
**Module:** `sessionBuilder.ts`

---

### RULE MP-006
**Name:** Loaded Mobility Precedes Primary Strength  
**Purpose:** ATG tissue prep before grind.  
**Trigger:** Blueprint has mobility primer + strength component.  
**Engine Action:**
- Mobility primer resolved and placed immediately before first strength prescription  
**Priority:** High  
**Exceptions:** Red readiness may expand mobility block and shrink strength (FM-020)  
**Module:** `sessionBuilder.ts`

---

### RULE MP-007
**Name:** Sprinting Follows Preparation  
**Purpose:** Skill before max intent (athletic performance).  
**Trigger:** Selected exercise `movementPattern === "locomotion"` AND `primaryGoal === "power"` (sprint class).  
**Engine Action:**
- Require prior slot `category: warmup` OR `category: skill` in session
- If readiness red: swap sprint for march/skip regression (`difficulty <= 2`)  
**Priority:** High  
**Exceptions:** Capacity mission may omit sprint entirely  
**Module:** `sessionBuilder.ts`, `exerciseSearch.ts`

---

### RULE MP-008
**Name:** Plyometrics Require Green or Amber Readiness  
**Purpose:** Landing competence under fatigue risk.  
**Trigger:** Exercise `category === "power"` AND `movementPattern === "jump"`.  
**Engine Action:**
- If `readiness.status === "red"`: exclude from search OR substitute `difficulty <= 2` jump regression
- If `pain.knee.severity >= 4` OR `pain.ankle.severity >= 4`: cap `maxJointStress.knee` and `ankle` at `"low"`  
**Priority:** Critical  
**Exceptions:** Submax hop at difficulty 1 allowed amber with knee pain ≤ 3  
**Module:** `exerciseSearch.ts`, `sessionBuilder.ts`

---

### RULE MP-009
**Name:** Bilateral Precedes Maximal Unilateral Loading  
**Purpose:** Stability base before single-leg intensity (ATG).  
**Trigger:** Same session contains bilateral strength slot and single-leg slot.  
**Engine Action:**
- Bilateral strength slot appears before single-leg slot in exercise array
- If time truncated: keep single-leg, reduce bilateral sets — not reverse  
**Priority:** Medium  
**Exceptions:** Unilateral-only mission blueprint (single_leg as primary)  
**Module:** `sessionBuilder.ts`

---

### RULE MP-010
**Name:** Carry Follows Primary Strength  
**Purpose:** FBB — brace under load after force production trained.  
**Trigger:** Blueprint includes `carry` component.  
**Engine Action:**
- Place carry after strength components, before cooldown mobility
- If `readiness.red`: reduce carry duration/sets 50%, do not omit unless time < 30min  
**Priority:** Medium  
**Exceptions:** Capacity mission may place carry before conditioning  
**Module:** `sessionBuilder.ts`

---

### RULE MP-011
**Name:** Rotate Paired With Push or Pull Weekly  
**Purpose:** FP + FBB — transverse plane not omitted.  
**Trigger:** Weekly objective queue lacks rotate pattern for 7+ days (future debt).  
**Engine Action:**
- Boost accessory slot `movementPattern: rotate` in next upper or lower mission
- Add rotate filler candidate in `FILLER_POOL`  
**Priority:** Medium  
**Exceptions:** None  
**Module:** `decisionEngine.ts`, `sessionDensity.ts` (future)

---

### RULE MP-012
**Name:** Hinge Required on Lower Force Missions  
**Purpose:** Posterior chain completeness (synthesis stack).  
**Trigger:** `mission.intent === "develop_lower_force"`.  
**Engine Action:**
- Blueprint MUST include `posterior_chain` OR `movementPattern: hinge` component
- If search fails: fallback to hinge pattern any category  
**Priority:** High  
**Exceptions:** Severe `lowerBack` pain ≥ 8 → hinge slot uses `jointStress.lowerBack: low` only  
**Module:** `sessionBlueprints.ts`, `sessionBuilder.ts`

---

### RULE MP-013
**Name:** Unilateral Required on Lower Force Missions  
**Purpose:** ATG structural balance.  
**Trigger:** `mission.intent === "develop_lower_force"`.  
**Engine Action:**
- Blueprint includes `single_leg` component — not optional
- Prescription uses unilateral or split stance exercise  
**Priority:** High  
**Exceptions:** None  
**Module:** `sessionBlueprints.ts`

---

### RULE MP-014
**Name:** Push and Pull Both Required Upper Force  
**Purpose:** FBB structural balance.  
**Trigger:** `mission.intent === "develop_upper_force"`.  
**Engine Action:**
- Blueprint includes `upper_push` AND `upper_pull` — both required
- If shoulder pain moderate: reduce push volume, maintain pull  
**Priority:** High  
**Exceptions:** Severe shoulder ≥ 8 may drop push, keep pull + mobility  
**Module:** `sessionBlueprints.ts`, `painAdaptation.ts`

---

### RULE MP-015
**Name:** No Duplicate Movement Pattern Same Session  
**Purpose:** FBB anti-redundancy.  
**Trigger:** `usedExerciseIds` contains exercise OR same `movementPattern` + `category` already selected from non-filler slot.  
**Engine Action:**
- Skip duplicate; attempt next search candidate
- Filler may use different pattern than primary  
**Priority:** High  
**Exceptions:** Mobility pattern may appear twice if one warmup one cooldown  
**Module:** `sessionBuilder.ts`

---

### RULE MP-016
**Name:** Crawl and Core Not Interchangeable  
**Purpose:** Brace vs contralateral — distinct intents.  
**Trigger:** Blueprint slot `kind: core`.  
**Engine Action:**
- Search `movementPattern: core` OR `brace` — not locomotion
- Prefer `primaryGoal: strength` for core slot unless mobility mission  
**Priority:** Medium  
**Exceptions:** Mobility mission may use core-pattern mobility exercises  
**Module:** `exerciseSearch.ts`

---

### RULE MP-017
**Name:** Throw Before Fatigue Accumulation  
**Purpose:** Power velocity intent.  
**Trigger:** Power mission with `movementPattern: throw`.  
**Engine Action:**
- Throw slot position ≤ 3 in exercise order (after prep, before heavy strength)
- Prescription `sets <= 5`, `reps <= 5`  
**Priority:** High  
**Exceptions:** No medicine ball → rotate pattern substitute same position (PW-008)  
**Module:** `sessionBuilder.ts`, `prescription.ts`

---

### RULE MP-018
**Name:** Locomotion Warmup Before Field Patterns  
**Purpose:** Grey/Hunter prep sequencing.  
**Trigger:** Any `skill` or sprint exercise in session.  
**Engine Action:**
- First slot `movementPattern: locomotion` with `category: warmup` OR `skill` difficulty ≤ 2  
**Priority:** High  
**Exceptions:** Mobility-only mission  
**Module:** `sessionBuilder.ts`

---

### RULE MP-019
**Name:** Ability Before Performance Slot Fill  
**Purpose:** ATG — robustness slots filled before optional performance fillers.  
**Trigger:** `fillSessionToTimeBudget` selecting filler candidates.  
**Engine Action:**
- Rank filler: `primaryGoal: tendon_capacity` > `mobility` > `hypertrophy` > `power`
- On lower missions: prefer ankle/knee/hip robustness exercises  
**Priority:** Medium  
**Exceptions:** Power debt high → allow power filler (DT-040)  
**Module:** `sessionDensity.ts`

---

### RULE MP-020
**Name:** Emergency Session Minimum Pattern Coverage  
**Purpose:** Never zero-exercise session.  
**Trigger:** `exercises.length === 0` after blueprint resolution.  
**Engine Action:**
- Insert push, pull, mobility fallback slots via `buildEmergencySession`
- Minimum 3 exercises  
**Priority:** Critical  
**Exceptions:** None  
**Module:** `sessionBuilder.ts`

---

### RULE MP-021
**Name:** Pain Activation Precedes All Movement  
**Purpose:** ATG movement as rehab.  
**Trigger:** `getActivePainAreas(state).length > 0`.  
**Engine Action:**
- Prepend `buildPainActivationBlock` exercises to session array
- Add activation IDs to `usedExerciseIds`  
**Priority:** Critical  
**Exceptions:** None  
**Module:** `sessionBuilder.ts`, `painAdaptation.ts`

---

### RULE MP-022
**Name:** Cooldown Mobility Last  
**Purpose:** FBB session closure.  
**Trigger:** Blueprint includes final `mobility` component with `searchIntent: improve_mobility`.  
**Engine Action:**
- Place final mobility exercise after carry/conditioning, before filler
- Filler never after cooldown mobility  
**Priority:** Medium  
**Exceptions:** Time < 30min may drop cooldown, not primary mobility primer  
**Module:** `sessionBuilder.ts`

---

### RULE MP-023
**Name:** Conditioning Last on Strength Missions  
**Purpose:** FBB — complement not compete.  
**Trigger:** `mission.intent` in `develop_lower_force`, `develop_upper_force`, `develop_power`.  
**Engine Action:**
- No `category: conditioning` duration block before strength slots
- Zone 2 only on `develop_capacity` mission OR filler with `fatigueScore < 30`  
**Priority:** High  
**Exceptions:** Low-soreness sled finisher `fatigueScore < 20` allowed last slot  
**Module:** `sessionBuilder.ts`, `sessionDensity.ts`

---

### RULE MP-024
**Name:** Skill Before Strength on Power Mission  
**Purpose:** Rebecca Hunter / FBB power day architecture.  
**Trigger:** `mission.intent === "develop_power"`.  
**Engine Action:**
- Order: warmup → jump → throw/rotate → strength
- Skill `locomotion` exercises before `category: strength` in blueprint  
**Priority:** High  
**Exceptions:** Red readiness removes jump, keeps skill locomotion  
**Module:** `sessionBlueprints.ts`

---

### RULE MP-025
**Name:** Anti-Rotation With Upper Force  
**Purpose:** FBB + FP integration.  
**Trigger:** `develop_upper_force` session built.  
**Engine Action:**
- Include `movementPattern: rotate` OR `pull` accessory with `primaryGoal: tendon_capacity` in blueprint or filler  
**Priority:** Medium  
**Exceptions:** None  
**Module:** `sessionBlueprints.ts`

---

### RULE MP-026
**Name:** Spine Mobility Before Axial Load  
**Purpose:** ATG spinal capacity.  
**Trigger:** `pain.lowerBack.severity >= 1` OR `pain.neck.severity >= 1`.  
**Engine Action:**
- Mobility primer must include `jointStress.lowerBack: low` exercise
- Cap axial load exercises `jointStress.lowerBack` at moderate if pain 4–7  
**Priority:** High  
**Exceptions:** None  
**Module:** `sessionBuilder.ts`, `deriveMaxJointStress`

---

### RULE MP-027
**Name:** Foot Ankle Before Jump  
**Purpose:** ATG + Grey — foot function gate.  
**Trigger:** Session contains jump pattern.  
**Engine Action:**
- If `pain.ankle` or `pain.knee` active: require prior tibialis/ankle CARs class in activation or primer
- Search jump with joint stress caps per pain  
**Priority:** High  
**Exceptions:** None  
**Module:** `painAdaptation.ts`, `sessionBuilder.ts`

---

### RULE MP-028
**Name:** Pattern Over Muscle Group  
**Purpose:** ATHLETE_METHOD architecture.  
**Trigger:** Any blueprint or search criteria construction.  
**Engine Action:**
- `movementPattern` required on all non-conditioning slots
- Never filter `primaryMuscles` for slot filling  
**Priority:** Critical  
**Exceptions:** Conditioning slot uses locomotion pattern  
**Module:** `sessionBuilder.ts`, `exerciseSearch.ts`

---

### RULE MP-029
**Name:** One Primary Pattern Per Slot  
**Purpose:** Blueprint 1:1 slot-to-exercise mapping.  
**Trigger:** `resolveComponent` called.  
**Engine Action:**
- Return exactly one `SessionExercise` per component
- No supersets in single slot (future: paired metadata)  
**Priority:** High  
**Exceptions:** Pain activation may add multiple exercises per area by design  
**Module:** `sessionBuilder.ts`

---

### RULE MP-030
**Name:** Mission Intent Matches Blueprint Mission  
**Purpose:** Pipeline integrity.  
**Trigger:** `getBlueprintForMission(mission.id)`.  
**Engine Action:**
- Blueprint `mission` field must align with objective intent mapping
- Search uses `component.searchIntent ?? blueprint.mission`  
**Priority:** Critical  
**Exceptions:** Mobility primer on upper day uses `searchIntent: improve_mobility`  
**Module:** `sessionBlueprints.ts`, `sessionBuilder.ts`
