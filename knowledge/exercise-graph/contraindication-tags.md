# Contraindication Tags

Vocabulary for **hard safety exclusions**.

---

## Contraindication (`contraindications`)

From [types/exercise.ts](../../types/exercise.ts):

| Tag | Typical exercises to flag |
|-----|---------------------------|
| `shoulder` | overhead press, dips, upright row |
| `hip` | deep squat, sumo deadlift |
| `lower_back` | conventional deadlift, good morning |
| `knee` | deep lunge, ATG split squat |
| `ankle` | single-leg hops, deep squat |
| `wrist` | front squat, clean grip |
| `elbow` | skull crusher, heavy curl |

---

## Hard vs Soft Gates

| Type | Field | Behaviour |
|------|-------|-----------|
| Hard | `contraindications` | Exercise excluded when pain area active |
| Soft | `painModifiers` | Score penalty or swap suggestion |

**Safety > Readiness > Movement Quality > Debt > Preference**

---

## Pain Adaptation Integration

`painContraindications(state)` produces active contraindications from check-in.

Exercise Selector calls `graphHasContraindication(node, excluded)` — returns true → score −1000.

---

## Return to Sport

Under `return-to-sport` blueprint:

- Exercises with any `high` joint stress on painful area are deprioritised
- `contraindications` matching active pain → excluded unless regression path exists

---

## Engine Checklist

- [x] Exercise Selector — hard exclude on contraindication match
- [x] Movement Engine — `exerciseFulfillsRequirement` respects contraindications
- [x] Prescription Engine — regression notes reference `regressionOptions`
- [ ] Future: explicit contraindication matrix in Coach Lab
