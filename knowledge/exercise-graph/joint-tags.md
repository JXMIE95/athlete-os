# Joint Tags

Vocabulary for **joint stress** and **pain-aware** exercise selection.

---

## Joint Stress (`jointStress`)

Per-joint tiers from [types/exercise.ts](../../types/exercise.ts):

| Tier | Meaning |
|------|---------|
| `low` | Minimal joint load |
| `moderate` | Trainable with readiness |
| `high` | Significant stress — gate under pain/amber/red |

### Tracked joints

- `shoulder`
- `hip`
- `lowerBack`
- `knee`
- `ankle`

Missing joint key = negligible stress for that joint.

---

## Pain Modifiers (`painModifiers`)

Soft adjustments when pain is present but session continues:

```ts
{
  area: Contraindication;
  action: "prefer" | "reduce_load" | "reduce_rom" | "swap";
  severity: number; // threshold 1–10
  swapTo?: string;  // exercise ID
}
```

**Hierarchy:** `contraindications` (hard) > `painModifiers` (soft) > preference.

---

## Selection Rules

| Readiness / pain | Engine behaviour |
|------------------|----------------|
| Pain ≥ 4 on joint | Deprioritise exercises with `high` stress on that joint |
| Pain ≥ 6 | Treat as contraindication unless `painModifiers` swap exists |
| Red readiness | Cap joint stress at `moderate` |
| Return-to-sport blueprint | Prefer `low` stress defaults |

---

## Common Pain → Swap Patterns

| Pain area | Deprioritise | Prefer |
|-----------|--------------|--------|
| Shoulder overhead | overhead-press, handstand | landmine-press, floor-press |
| Lower back | conventional-deadlift, good-morning | trap-bar-deadlift, chest-supported-row |
| Knee | deep squat, jump | box-squat, split-squat partial ROM |

Documented in graph overrides — not hardcoded in engines long-term.
