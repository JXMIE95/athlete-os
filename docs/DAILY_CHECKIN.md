# ATHLETE Daily Check-In

> Every training day begins with a coaching conversation.

Version 1 · Source: `types/checkin.ts` · `engine/checkinEngine.ts`

---

## Philosophy

The Daily Coach Engine is the **true entry point** into the coaching pipeline.

It does not create workouts. It determines:

- Whether the athlete should train
- What should be emphasised today
- How today's plan should be modified **before** Session Builder runs

```
Onboarding (once)
        ↓
Daily Check-In (every training day)
        ↓
Blueprint → Movement → Debt → Exercise → Prescription → Session Builder
        ↓
Completed Session → Adaptation → Learning
```

### Hierarchy (non-negotiable)

1. **Safety** overrides everything
2. **Pain** overrides preference
3. **Readiness** overrides progression
4. **Learning** influences messaging
5. **Training debt** influences emphasis

---

## Check-In Sections

### Recovery

| Field | Maps to |
|-------|---------|
| Sleep duration | `recovery.sleepHours` → `AthleteState.sleepHours` |
| Sleep quality (1–10) | Recovery modifier |
| Energy (1–10) | `AthleteState.energy` |
| Stress (1–10) | `AthleteState.stress` |
| Motivation (1–10) | `AthleteState.motivation` |
| Muscle soreness (1–10) | `AthleteState.soreness` |
| Joint pain (per area) | `AthleteState.pain` |
| Illness | Recovery modifier, recommendation |

### Performance

| Field | Purpose |
|-------|---------|
| Readiness (1–10) | Self-reported — blended into daily readiness |
| Confidence (1–10) | Intensity and progression caution |
| Desire to train (1–10) | Rest day vs shortened session |
| Mental focus (1–10) | Fatigue modifier |

### Lifestyle

| Field | Purpose |
|-------|---------|
| Available minutes | `AthleteState.availableMinutes`, density |
| Available equipment today | Exercise search filter |
| Travel | Recovery penalty, blueprint confidence |
| Workload today | Recovery modifier |
| Nutrition yesterday | Recovery modifier |
| Hydration (1–10) | Recovery modifier |

### Optional Wearables

| Field | Purpose |
|-------|---------|
| HRV | Recovery modifier |
| Resting heart rate | Context (future) |
| Recovery score (0–100) | Recovery modifier |

---

## Engine API

| Function | Output |
|----------|--------|
| `completeDailyCheckIn(input, context?)` | Full `DailyAthleteState` |
| `generateDailyState(checkIn)` | Legacy `AthleteState` |
| `calculateDailyReadiness(checkIn, context?)` | Blended readiness |
| `calculateRecoveryModifier(checkIn, context?)` | Sleep, nutrition, illness, wearables |
| `calculateFatigueModifier(checkIn, context?)` | Soreness, stress, session history |
| `calculatePainModifier(checkIn)` | Joint pain severity |
| `calculateSessionModifier(...)` | Downstream engine knobs |
| `recommendTrainingOption(...)` | Training recommendation |
| `generateCoachMessage(...)` | Explained coaching message |
| `applyModifierToReadiness(...)` | Adjusted `ReadinessReport` for pipeline |
| `resolveTodayEquipment(checkIn, athlete?)` | Effective equipment list |

---

## Output: DailyAthleteState

```typescript
{
  athleteState,           // Legacy bridge
  overallReadiness,       // score, tier, limitingFactors
  fatigueLevel,           // 0–100
  recoveryScore,          // 0–100
  painScore,              // 0–100
  recoveryModifier,
  fatigueModifier,
  painModifier,
  sessionModifier,        // Volume, intensity, blueprint, debt knobs
  trainingRecommendation,
  coachMessage,
}
```

---

## Training Recommendations

| Recommendation | When |
|----------------|------|
| `proceed_as_planned` | Green readiness, low fatigue, minimal pain |
| `reduce_volume` | Amber readiness or elevated fatigue |
| `reduce_intensity` | Low confidence / recovery |
| `maintain_intensity_reduce_accessories` | Sleep deficit, recent lower-body load |
| `mobility_emphasis` | Pain + amber/red readiness |
| `recovery_session` | Red readiness, severe pain |
| `zone2_session` | High fatigue, red tier without severe pain |
| `walk_only` | Very low readiness but desire to move |
| `rest_day` | Illness, very low desire + readiness |
| `blueprint_downgrade` | Sustained low readiness days |

---

## Session Modifiers

`SessionModifier` adjusts downstream engines:

| Field | Affects |
|-------|---------|
| `volumeMultiplier` | Prescription sets, session density |
| `intensityMultiplier` | Load / RPE targets |
| `accessoryMultiplier` | Accessory slot volume |
| `conditioningMultiplier` | Conditioning dose |
| `blueprintConfidenceDelta` | Blueprint engine confidence |
| `blueprintDowngrade` | Force strategy downgrade |
| `mobilityEmphasis` | Movement engine priorities |
| `recoveryEmphasis` | Recovery-biased session |
| `debtWeightMultiplier` | Training debt influence |
| `preferZone2` | Conditioning style |
| `allowPowerWork` | Power / plyo gating |
| `allowSprintWork` | Sprint gating |
| `prescriptionRpeDelta` | Prescription engine RPE |
| `maxDifficultyCap` | Exercise selector difficulty |
| `movementPriorityBias` | Movement engine ranking |

---

## Example Check-Ins

### High readiness

```typescript
const checkIn = createEmptyDailyCheckIn();
checkIn.recovery.sleepHours = 8;
checkIn.recovery.sleepQuality = 8;
checkIn.recovery.energy = 8;
checkIn.performance.readiness = 8;
checkIn.recovery.muscleSoreness = 2;

const result = completeDailyCheckIn(checkIn);
// recommendation: proceed_as_planned
// tier: green
```

### Sleep deficit, primary work preserved

```typescript
checkIn.recovery.sleepHours = 5;
checkIn.recovery.sleepQuality = 4;
checkIn.recovery.energy = 6;
checkIn.performance.readiness = 6;

const result = completeDailyCheckIn(checkIn, {
  lowerBodySessionsLast3: 1,
});
// recommendation: maintain_intensity_reduce_accessories
// coach: "keep primary work but reduce accessory volume because sleep was below average"
```

### Lower-body fatigue accumulation

```typescript
checkIn.recovery.muscleSoreness = 7;
checkIn.recovery.energy = 5;

const result = completeDailyCheckIn(checkIn, {
  lowerBodySessionsLast3: 3,
});
// recommendation: maintain_intensity_reduce_accessories or reduce_volume
// coach: "accumulated lower-body fatigue... preserve movement quality"
```

### Severe knee pain

```typescript
checkIn.recovery.jointPain.find(p => p.area === "knee")!.status = {
  hasPain: true,
  severity: 7,
};

const result = completeDailyCheckIn(checkIn);
// recommendation: mobility_emphasis or recovery_session
// sessionModifier.allowPowerWork: false
```

---

## Integration

### Current state

`completeDailyCheckIn()` produces `athleteState` compatible with existing `buildSession()`.

### Target pipeline

```typescript
const daily = completeDailyCheckIn(checkIn, { athlete, learningProfile });

// Pass to existing engines
const readiness = applyModifierToReadiness(
  daily.overallReadiness,
  daily.sessionModifier
);

buildSession({
  athlete,
  state: daily.athleteState,
  // Future: pass daily.sessionModifier to prescription/selector
});
```

### Remaining integration tasks

- [ ] Wire `completeDailyCheckIn()` into Dashboard before `buildSession`
- [ ] Pass `sessionModifier` to `prescriptionEngine` and `exerciseSelector`
- [ ] Pass `sessionModifier.blueprintConfidenceDelta` to `selectBlueprint`
- [ ] Pass `sessionModifier.debtWeightMultiplier` to `trainingDebtEngine`
- [ ] Replace `CheckInForm` fields with `DailyCheckInInput` sections
- [ ] Persist `DailyAthleteState` per day for trend analysis
- [ ] Feed consecutive low-readiness days from progress store

---

## Related Docs

- [ENGINE.md](./ENGINE.md) — full pipeline
- [ONBOARDING.md](./ONBOARDING.md) — baseline profile
- [knowledge/engine-rules/recovery.md](../knowledge/engine-rules/recovery.md) — recovery rules
