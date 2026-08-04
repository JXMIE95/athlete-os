# Decision Tree

Master coaching decision hierarchy for ATHLETE OS. Every session passes through this tree.

**Engine entry:** `buildDecision` → `buildSession` → `prescribeExercise`

---

## Global Hierarchy (ENGINE.md)

```
1. Safety          → AD-026, AD-015, AD-003
2. Recovery        → FM-*, RC-*
3. Long-term goal  → PR-004, RC-030
4. Weekly objectives → DT-040, trainingDebt
5. Performance quality → MP-001, ST-010
6. Fatigue management → FM-028
7. Preference      → AD-025
```

Safety always wins. Method changes before mission changes (AD-028).

---

## Session Build Decision Tree

```
START: buildSession({ athlete, state, mission, exercisePerformance })
│
├─► STEP 1: Is athlete healthy enough to train?
│   │
│   ├─ NO (acute medical flag — future) → DT-002
│   └─ YES → continue
│
├─► STEP 2: What is readiness status?
│   │
│   ├─ GREEN (≥75)  → DT-010 → full blueprint + filler
│   ├─ AMBER (55-74)→ DT-011 → trim accessories, maintain primary
│   └─ RED (<55)    → DT-012 → quality / mobility / aerobic bias
│
├─► STEP 3: What blueprint is active?
│   │
│   └─ getBlueprintForMission(mission.id) → DT-020
│
├─► STEP 4: What movement qualities are missing? (training debt)
│   │
│   └─ debtLeader + objective queue → DT-040 (influences NEXT mission;
│       current session uses active mission blueprint)
│
├─► STEP 5: What joints need exposure? (pain + weak links)
│   │
│   ├─ Active pain? → DT-030 pain activation + joint stress
│   └─ No pain → standard primer robustness
│
├─► STEP 6: What primary lift/pattern is required?
│   │
│   └─ Resolve required blueprint slots → DT-050
│
├─► STEP 7: What accessory work supports it?
│   │
│   └─ Accessory + robustness + carry + rotate slots → DT-060
│
├─► STEP 8: How much fatigue remains? (time + readiness)
│   │
│   ├─ Under time budget? → DT-070 filler
│   └─ Over time / red → DT-071 trim
│
├─► STEP 9: Conditioning?
│   │
│   ├─ Capacity mission → DT-080 full conditioning
│   └─ Force mission → DT-081 finisher only or none
│
└─► STEP 10: Recovery messaging?
    │
    └─ DT-090 reasons[], limiting factors, notes
```

---

## Step Rules

### STEP 1 — Health Gate

### RULE DT-001
**Name:** Default Train Unless Acute Medical  
**Trigger:** No `acuteMedicalBlock` flag.  
**Engine Action:** Proceed to Step 2.  
**Priority:** Critical  
**Module:** `sessionBuilder.ts`

---

### RULE DT-002
**Name:** Acute Medical Block  
**Trigger:** `acuteMedicalBlock === true` (future).  
**Engine Action:** Return mobility-only session or refer-out message; no loading.  
**Priority:** Critical  
**Exceptions:** Not implemented MVP  
**Module:** Future

---

### RULE DT-003
**Name:** Pain Is Not No Train  
**Trigger:** Pain present without acute medical.  
**Engine Action:** Always proceed to Step 2 — AD-001.  
**Priority:** Critical  
**Module:** `painAdaptation.ts`

---

### STEP 2 — Readiness Branch

### RULE DT-010
**Name:** Green Branch Full Session  
**Trigger:** `readiness.status === "green"`.  
**Engine Action:** Apply FM-001; enable filler; `maxDifficulty` uncapped if score ≥ 70.  
**Priority:** Critical  
**Module:** `readiness.ts`, `FM-001`

---

### RULE DT-011
**Name:** Amber Branch Partial Trim  
**Trigger:** `readiness.status === "amber"`.  
**Engine Action:** FM-002, FM-003, FM-004; filler max 2.  
**Priority:** Critical  
**Module:** `FM-*`

---

### RULE DT-012
**Name:** Red Branch Quality Session  
**Trigger:** `readiness.status === "red"`.  
**Engine Action:** FM-005, FM-006, FM-007; no filler; power regress.  
**Priority:** Critical  
**Module:** `FM-*`

---

### RULE DT-013
**Name:** Readiness Calculated From Observables  
**Trigger:** Check-in submit.  
**Engine Action:** `calculateReadiness(state)` — never user-entered score.  
**Priority:** Critical  
**Module:** `readiness.ts`

---

### RULE DT-014
**Name:** Limiting Factors Propagate  
**Trigger:** Any readiness penalty.  
**Engine Action:** Pass `limitingFactors` to decision + session reasons.  
**Priority:** High  
**Module:** `readiness.ts`, `decisionEngine.ts`

---

### RULE DT-015
**Name:** Red Mission Swap Consideration  
**Trigger:** Red + high fatigue mission selected.  
**Engine Action:** (Future) suggest mobility mission; MVP: adapt in-place.  
**Priority:** Medium  
**Module:** `decisionEngine.ts`

---

### STEP 3 — Blueprint Selection

### RULE DT-020
**Name:** Mission ID Maps Blueprint  
**Trigger:** `buildSession` start.  
**Engine Action:**
- `lower-force` → `develop_lower_force`
- `upper-strength` → `develop_upper_force`
- `power` → `develop_power`
- `zone-2` → `develop_capacity`
- `mobility` → `improve_mobility`  
**Priority:** Critical  
**Module:** `sessionBlueprints.ts`

---

### RULE DT-021
**Name:** Blueprint Block Order Immutable  
**Trigger:** Component array iteration.  
**Engine Action:** Iterate `blueprint.components` in file order — SB-001.  
**Priority:** Critical  
**Module:** `sessionBuilder.ts`

---

### RULE DT-022
**Name:** Core Components Before Filler Flag  
**Trigger:** `component.filler`.  
**Engine Action:** SB-002, SB-020.  
**Priority:** High  
**Module:** `sessionBuilder.ts`

---

### STEP 4 — Training Debt / Qualities

### RULE DT-040
**Name:** Debt Boosts Mission Score  
**Trigger:** `buildDecision` scoring.  
**Engine Action:** `debtBoostForObjective(objective.id, trainingDebt)` added to score.  
**Priority:** High  
**Module:** `decisionEngine.ts`, `trainingDebt.ts`

---

### RULE DT-041
**Name:** Debt Reason In Decision  
**Trigger:** Chosen objective matches debt leader.  
**Engine Action:** Reason: debt increasing for {objective}.  
**Priority:** High  
**Module:** `decisionEngine.ts`

---

### RULE DT-042
**Name:** Active Objectives Pending First  
**Trigger:** `activeObjectives()`.  
**Engine Action:** pending → deferred → non-dropped.  
**Priority:** High  
**Module:** `decisionEngine.ts`

---

### RULE DT-043
**Name:** Low Time Penalize High Fatigue Mission  
**Trigger:** `availableMinutes < 60` + fatigueCost > 70.  
**Engine Action:** score -= 25.  
**Priority:** High  
**Module:** `decisionEngine.ts`

---

### RULE DT-044
**Name:** Low Readiness Penalize Fatigue Cost  
**Trigger:** `readiness.score < 60`.  
**Engine Action:** score -= objective.fatigueCost.  
**Priority:** High  
**Module:** `decisionEngine.ts`

---

### RULE DT-045
**Name:** Default Mission Reason  
**Trigger:** No debt match.  
**Engine Action:** "{name} is the highest-value mission today."  
**Priority:** Medium  
**Module:** `decisionEngine.ts`

---

### STEP 5 — Joint Exposure

### RULE DT-030
**Name:** Pain Activation First  
**Trigger:** `getActivePainAreas().length > 0`.  
**Engine Action:** Prepend activation block — MP-021.  
**Priority:** Critical  
**Module:** `painAdaptation.ts`

---

### RULE DT-031
**Name:** Joint Stress From Pain Map  
**Trigger:** `deriveMaxJointStress`.  
**Engine Action:** SB-008 severity thresholds 4 and 7.  
**Priority:** Critical  
**Module:** `sessionBuilder.ts`

---

### RULE DT-032
**Name:** Weak Link Primer No Pain  
**Trigger:** No pain + lower mission.  
**Engine Action:** Mobility primer + future tibialis filler bias — ES-017.  
**Priority:** Medium  
**Module:** `sessionDensity.ts`

---

### RULE DT-033
**Name:** Upper Back Shoulder Coupling  
**Trigger:** Pain either area.  
**Engine Action:** AD-004 shared shoulder stress score.  
**Priority:** High  
**Module:** `painAdaptation.ts`

---

### STEP 6 — Primary Pattern

### RULE DT-050
**Name:** Required Slot Resolution  
**Trigger:** Non-optional non-filler component.  
**Engine Action:** `resolveComponent` with full criteria — MP-002.  
**Priority:** Critical  
**Module:** `sessionBuilder.ts`

---

### RULE DT-051
**Name:** Primary Strength Prescription  
**Trigger:** Strength match found.  
**Engine Action:** `prescribeExercise` with ST-* rules.  
**Priority:** Critical  
**Module:** `prescription.ts`

---

### RULE DT-052
**Name:** Zero Match Emergency  
**Trigger:** `exercises.length === 0`.  
**Engine Action:** SB-021 emergency fallback.  
**Priority:** Critical  
**Module:** `sessionBuilder.ts`

---

### RULE DT-053
**Name:** Deduplicate Before Add  
**Trigger:** Each resolve.  
**Engine Action:** SB-005.  
**Priority:** High  
**Module:** `sessionBuilder.ts`

---

### STEP 7 — Accessory Support

### RULE DT-060
**Name:** Accessory After Primary Built  
**Trigger:** Blueprint accessory components.  
**Engine Action:** Resolved after strength in blueprint order.  
**Priority:** High  
**Module:** `sessionBlueprints.ts`

---

### RULE DT-061
**Name:** Carry Anti Rotation Required  
**Trigger:** Lower/upper force blueprints.  
**Engine Action:** carry + rotate/core slots per synthesis stack.  
**Priority:** High  
**Module:** `sessionBlueprints.ts`

---

### RULE DT-062
**Name:** Robustness In Accessory Pool  
**Trigger:** Filler on lower mission.  
**Engine Action:** `tendon_capacity` exercises first — MP-019.  
**Priority:** Medium  
**Module:** `sessionDensity.ts`

---

### RULE DT-063
**Name:** Trim Accessories Before Primary Under Fatigue  
**Trigger:** Amber/red/time pressure.  
**Engine Action:** FM-028 order.  
**Priority:** Critical  
**Module:** `prescription.ts`

---

### STEP 8 — Fatigue / Time Budget

### RULE DT-070
**Name:** Filler If Under 85 Percent Time  
**Trigger:** `estimated < availableMinutes * 0.85` + green/amber gates.  
**Engine Action:** `fillSessionToTimeBudget` — SB-003.  
**Priority:** High  
**Module:** `sessionDensity.ts`

---

### RULE DT-071
**Name:** Trim If Over Time  
**Trigger:** `estimated > availableMinutes`.  
**Engine Action:** (Future) remove filler first; reduce accessory sets; never cut activation.  
**Priority:** High  
**Module:** `sessionBuilder.ts` (future)

---

### RULE DT-072
**Name:** Short Session Set Cap  
**Trigger:** `availableMinutes < 45`.  
**Engine Action:** FM-015.  
**Priority:** High  
**Module:** `prescription.ts`

---

### STEP 9 — Conditioning

### RULE DT-080
**Name:** Capacity Mission Conditioning Primary  
**Trigger:** `develop_capacity`.  
**Engine Action:** CD-001 conditioning slot required.  
**Priority:** Critical  
**Module:** `sessionBlueprints.ts`

---

### RULE DT-081
**Name:** Force Mission Conditioning Optional  
**Trigger:** Force missions.  
**Engine Action:** CD-002 no HIIT filler; CD-003 sled finisher only green.  
**Priority:** High  
**Module:** `sessionDensity.ts`

---

### RULE DT-082
**Name:** Red No Hard Conditioning  
**Trigger:** Red readiness.  
**Engine Action:** CD-006.  
**Priority:** Critical  
**Module:** `conditioning.md`

---

### STEP 10 — Recovery Messaging

### RULE DT-090
**Name:** Minimum Reasons Set  
**Trigger:** Session complete.  
**Engine Action:** Mission, blueprint, readiness, count, duration, joint filter note — SB-018.  
**Priority:** High  
**Module:** `sessionBuilder.ts`

---

### RULE DT-091
**Name:** Pain Adaptation Reasons  
**Trigger:** Pain active.  
**Engine Action:** AD-021 + decision engine pain copy.  
**Priority:** High  
**Module:** `painAdaptation.ts`, `decisionEngine.ts`

---

### RULE DT-092
**Name:** Filler Reason  
**Trigger:** Fillers added.  
**Engine Action:** sessionDensity reason string with count and minutes.  
**Priority:** Medium  
**Module:** `sessionDensity.ts`

---

### RULE DT-093
**Name:** Selection Reason Per Exercise  
**Trigger:** Each SessionExercise.  
**Engine Action:** Non-empty `selectionReason` — SB-017.  
**Priority:** High  
**Module:** `prescription.ts`

---

## Decision Engine Tree (Mission Selection)

```
START: buildDecision({ athlete, state, objectives, trainingDebt })
│
├─► Filter activeObjectives() — DT-042
├─► For each candidate:
│   ├─ base score = priority + urgency — DT-040
│   ├─ + debtBoost — DT-040
│   ├─ - fatigueCost if readiness < 60 — DT-044
│   ├─ - 25 if minutes < 60 and fatigueCost > 70 — DT-043
│   ├─ - pain penalties — AD-009/010/011
│   └─ final score
├─► Select max score objective
├─► Build reasons[] — DT-041, DT-045, DT-014, DT-091
└─► RETURN CoachDecision
```

---

## Prescription Sub-Tree (per exercise)

```
prescribeExercise(exercise, ...)
│
├─► Template from category — ST/PW/MB/CD defaults
├─► setsFor(time, readiness) — FM-015, FM-016, FM-017
├─► targetRPE(trainingAge, readiness, category)
├─► loadPercent(trainingAge, readiness) if strength
├─► workingWeightFromHistory — PR-008/009
├─► shouldReduceVolumeForPain — FM-026
├─► estimatedMinutes
└─► selectionReason + notes
```

---

## Regression Sub-Tree (when triggers fire)

```
Regression trigger (pain | quality | readiness | equipment)
│
├─► RG-016 order: sets → load → ROM → swap → pattern
├─► findExerciseWithFallback — RG-021
├─► regressionOptions[0] — RG-006
├─► painContraindications if severe — AD-003
└─► AD-020 explain
```

---

## Progression Sub-Tree (session history)

```
Previous session result exists
│
├─► lastRPE vs targetRPE
│   ├─ undershoot → PR-008 load up (if green + no pain)
│   ├─ overshoot → PR-009 load down
│   └─ neutral → PR-027 repeat
├─► PR-007 one variable only
└─► PR-020 block if red
```

---

## Rule Index by Priority

| Priority | Count focus |
|----------|-------------|
| Critical | Safety, pain train, block order, readiness gates, dedup, mission preserve |
| High | Fatigue tiers, joint stress, progression RPE, accessory trim |
| Medium | Filler, debt, weak link bias |
| Low | Copy, metadata, future flags |

---

## Implementation Checklist for Developers

When implementing a new engine feature:

1. Identify decision tree step (1-10)
2. Find existing rules in domain file
3. Add rule ID comment in code: `// RULE: FM-026`
4. Update this tree if new branch added
5. Never contradict ENGINE.md hierarchy
6. Every branch must emit `reasons[]` (DT-090)

---

## Cross-Reference Map

| Step | Primary rule files |
|------|-------------------|
| 1 Health | AD-001, DT-002 |
| 2 Readiness | fatigue-management.md, readiness.ts |
| 3 Blueprint | session-builder.md, movement-priority.md |
| 4 Debt | recovery.md, decisionEngine |
| 5 Joints | adaptation.md, mobility.md |
| 6 Primary | strength.md, power.md, exercise-selection.md |
| 7 Accessory | strength.md, session-builder.md |
| 8 Fatigue/time | fatigue-management.md, sessionDensity |
| 9 Conditioning | conditioning.md |
| 10 Recovery msg | adaptation.md AD-020 |

---

**Total implementable rules across `knowledge/engine-rules/`:** 340+ discrete RULE entries.

ATHLETE makes coaching decisions from this tree — not from any single coach's programme PDF.
