# Coach DNA Library

Internal knowledge base for ATHLETE OS.

This library captures **how elite coaches think** — not what they sell.

---

## Purpose

ATHLETE is an adaptive coaching engine. It does not ship fixed PDF programmes. It makes daily decisions from principles, constraints, athlete state, and training debt.

The Coach DNA Library exists so that when we ingest sample programmes, screenshots, notes, or PDFs from external systems, we extract **reusable programming DNA** — not workouts to paste into the product.

| This library IS | This library IS NOT |
|-----------------|---------------------|
| Programming principles | Biography or marketing copy |
| Session and weekly architecture patterns | Paid programme reproduction |
| Progression, intensity, and adaptation logic | Verbatim workout plans |
| Engine translation guidance | A substitute for ATHLETE_METHOD.md |
| A synthesis of influences | Dogma from any single coach |

---

## Authority Order

When documents conflict, resolve in this order:

1. [docs/ATHLETE_METHOD.md](../../docs/ATHLETE_METHOD.md) — coaching philosophy
2. [docs/AI_RULES.md](../../docs/AI_RULES.md) — engineering and AI behaviour
3. [docs/ENGINE.md](../../docs/ENGINE.md) — engine specification
4. [knowledge/blueprints/](../blueprints/) — training strategies and blueprint selection
5. **This library** — influence extraction and engine translation
6. User-provided samples — analysed into principles, never stored verbatim unless explicitly marked as the user's own notes

---

## Folder Contents

| File | Description |
|------|-------------|
| [schema.md](./schema.md) | Standard template for every coach/system entry |
| [ben-patrick-atg.md](./ben-patrick-atg.md) | Joint capacity, loaded mobility, end-range strength |
| [marcus-filly-fbb.md](./marcus-filly-fbb.md) | Sustainable hypertrophy, movement quality, intelligent accessories |
| [rebecca-hunter.md](./rebecca-hunter.md) | Athletic movement, power, sprint, jump, rotation, athletic conditioning |
| [olympic-lifting.md](./olympic-lifting.md) | Force production, power, technical progression |
| [athletic-performance.md](./athletic-performance.md) | Sprint, COD, elastic training, field transfer |
| [functional-patterns.md](./functional-patterns.md) | Gait, rotation, foot function, integrated movement |
| [mike-boyle.md](./mike-boyle.md) | Joint-by-joint, progression/regression, athletic prep |
| [joel-jamieson.md](./joel-jamieson.md) | Energy systems, high/low conditioning, recovery metrics |
| [david-grey.md](./david-grey.md) | Foot/gait, phased LBB/UBB architecture, sensory-isometric progressions |
| [synthesis.md](./synthesis.md) | **ATG + FBB + Hunter** unified synthesis — platform-defining philosophy |
| [../engine-rules/](../engine-rules/) | **340+ implementable engine rules** (executable coaching logic) |

---

## How To Use This Library

### When designing engine behaviour

1. Read [synthesis.md](./synthesis.md) for the unified ATHLETE position (Strong · Powerful · Mobile · Athletic · Capable · Resilient · Ready).
2. Open the relevant coach/system doc for the quality you are implementing (e.g. robustness → ATG; density → FBB; jump/sprint → Hunter).
3. Apply the **Engine Translation** section to the target module (`decisionEngine`, `sessionBuilder`, `prescription`, etc.).
4. Validate against ATHLETE_METHOD — if an influence conflicts with pain adaptation, daily regeneration, or explainability, **ATHLETE wins**.

### When the user provides sample programmes

1. Do **not** paste workouts into this library.
2. Read the sample against [schema.md](./schema.md).
3. Extract principles into the relevant coach doc or a dated addendum (e.g. `ben-patrick-atg.md` → new subsection: *Observed patterns from user sample, 2026-07*).
4. Update [synthesis.md](./synthesis.md) only if the synthesis changes.
5. Translate principles into engine rules — never into hardcoded exercise lists.

### When adding a new coach or system

1. Copy the template from [schema.md](./schema.md).
2. Create `knowledge/coach-dna/<slug>.md`.
3. Link from this README.
4. Add synthesis cross-references in [synthesis.md](./synthesis.md).

---

## Copyright Rules

- Summarise patterns, structures, and principles only.
- Do not reproduce paid content.
- Do not paste long workout plans from any source.
- Do not store verbatim external workouts unless the user explicitly confirms they are their own notes.
- ATHLETE is **inspired by** these systems; it does **not imitate** any single one.

---

## Secondary Influences

The following coaches are documented in standalone files or woven into [synthesis.md](./synthesis.md):

| Coach | File | Primary contribution |
|-------|------|---------------------|
| Mike Boyle | [mike-boyle.md](./mike-boyle.md) | Joint-by-joint, progression/regression, athletic prep sequencing |
| Joel Jamieson | [joel-jamieson.md](./joel-jamieson.md) | Conditioning hierarchy, high/low model, energy systems |
| David Grey | [david-grey.md](./david-grey.md) | Foot function, gait, phased LBB/UBB architecture |
| Dan John | synthesis only | Simplicity, fundamental patterns, carry and hinge emphasis |
| Kelly Starrett | synthesis only | Mobility as performance, tissue capacity, daily maintenance |
| Eric Helms | synthesis only | Evidence-based progression, RPE, autoregulation |
| Mike Israetel | synthesis only | Volume landmarks, fatigue management (capability lens) |
| JB Morin | synthesis only | Force-velocity profiling, sprint and power science |
| Derek Hansen | synthesis only | Sprint mechanics, acceleration, elastic training |

---

## Status

| Entry | Status |
|-------|--------|
| Schema | Complete |
| Primary systems (ATG, FBB, Hunter + 3) | Complete |
| Secondary systems (3) | Complete — Boyle, Jamieson, David Grey |
| Synthesis | Complete |
| User sample intake (2026-07) | Scribd links mapped to Boyle L1, Jamieson UMC, DGR LBB/UBB — principles extracted, **no PDF content imported** |

When samples arrive, analyse them into principles. Do not expand this library with copied programmes.

### User-linked documents (2026-07)

| URL topic | Mapped to | Notes |
|-----------|-----------|-------|
| Mike Boyle Strength Training Manual Level 1 | [mike-boyle.md](./mike-boyle.md) | Joint-by-joint + Level 1 fundamentals |
| Joel Jamieson Ultimate MMA Conditioning | [joel-jamieson.md](./joel-jamieson.md) | Energy systems + high/low model |
| Joel Jamieson (general) | [joel-jamieson.md](./joel-jamieson.md) | Same synthesis |
| UBB1 PDF | [david-grey.md](./david-grey.md) | Upper Body Basics Phase 1 architecture |
| David Grey Lower Body Basics Phase 1 | [david-grey.md](./david-grey.md) | LBB Phase 1 architecture |
| Phase 2 | [david-grey.md](./david-grey.md) | Phase-gating + LBB2/UBB2 progression principles |
