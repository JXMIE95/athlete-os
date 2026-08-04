# Progression Tags

Vocabulary for **exercise ladders** — how athletes advance and regress.

---

## Progression Options (`progressionOptions`)

Array of exercise IDs representing **harder** variants:

- Same movement pattern and intent
- Higher complexity, load, or skill demand
- Must exist in exercise registry

Example: `goblet-squat` → `front-squat` → `high-bar-squat`

---

## Regression Options (`regressionOptions`)

Array of exercise IDs representing **easier** variants:

- Preserve movement intent
- Reduce complexity, load, ROM, or skill
- Used by Prescription Engine regression notes and pain adaptation

Example: `high-bar-squat` → `box-squat` → `goblet-squat`

---

## Alternatives (`alternatives`)

Same-intent **swaps** — similar training effect, different tool:

- Equipment swaps (barbell → dumbbell)
- Pain-friendly swaps (overhead → landmine)
- Not necessarily harder or easier

---

## Graph Rules

1. Progressions form **directed edges** — `A.progressionOptions` contains `B.id`.
2. Regressions should be **approximate inverses** where possible.
3. Cycles are invalid — no A → B → A loops unless intentional tier system.
4. Engines never auto-progress without Adaptation/Learning evidence.

---

## Movement Engine Integration

`evaluateExerciseProgressionFit()` uses graph edges to check whether athlete progression level supports a node.

---

## Prescription Integration

When `regressionFlags` active, Prescription Engine surfaces `regressionOptions[0]` in `regressionNotes`.
