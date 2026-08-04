# ATHLETE Engine Rules

Internal engineering manual. **Implementable decision logic** — not philosophy.

## Authority

1. [docs/ATHLETE_METHOD.md](../../docs/ATHLETE_METHOD.md)
2. [docs/AI_RULES.md](../../docs/AI_RULES.md)
3. [docs/ENGINE.md](../../docs/ENGINE.md)
4. [knowledge/blueprints/](../blueprints/) — training strategy (upstream)
5. [knowledge/movement-library/](../movement-library/) — movement layer (upstream of exercise search)
6. [knowledge/coach-dna/synthesis.md](../coach-dna/synthesis.md)
7. **This folder**

## Rule Format

```
### RULE {PREFIX}-{NNN}
**Name:** ...
**Purpose:** ...
**Trigger:** Boolean condition (deterministic where possible)
**Engine Action:** Ordered list of mutations
**Priority:** Critical | High | Medium | Low
**Exceptions:** ...
**Module:** engine/*.ts target
```

## Prefix Index

| Prefix | File | Rule count |
|--------|------|------------|
| MP | movement-priority.md | 30 |
| SB | session-builder.md | 30 |
| PR | progression.md | 30 |
| RG | regression.md | 30 |
| ES | exercise-selection.md | 40 |
| FM | fatigue-management.md | 35 |
| CD | conditioning.md | 25 |
| MB | mobility.md | 25 |
| PW | power.md | 25 |
| ST | strength.md | 30 |
| RC | recovery.md | 30 |
| AD | adaptation.md | 35 |
| DT | decision-tree.md | 35+ |
| M | movement-library/movement-engine-rules.md | 86 |

**Total: 340+ implementable rules** (+ 86 movement rules)

## Implementation Status

Rules describe **target behaviour**. Not all rules are implemented. Tag in code later with `// RULE: SB-012`.

## Existing Engine Constants (reference)

| Constant | Value | Source |
|----------|-------|--------|
| Readiness green | score ≥ 75 | `readiness.ts` |
| Readiness amber | 55–74 | `readiness.ts` |
| Readiness red | < 55 | `readiness.ts` |
| Moderate pain | severity 1–7 | `painActivation.ts` |
| Severe pain | severity ≥ 8 | `painActivation.ts` |
| Moderate activation count | 3 exercises/area | `painActivation.ts` |
| Severe activation count | 1 exercise/area | `painActivation.ts` |
| Time short session | availableMinutes < 45 | `prescription.ts` |
| Filler block | readiness ≠ red AND minutes ≥ 45 | `sessionDensity.ts` |
| Filler target | 85% availableMinutes | `sessionDensity.ts` |
