# Olympic Weightlifting Methodology

> Develop force production, power, and movement quality through progressive technical mastery of the barbell snatch and clean & jerk family.

## Core Philosophy

Olympic lifting is **physics applied through technique**. Success depends on positions, timing, and aggression in the right places — not on grinding strength alone. The lifts teach triple extension, receiving positions, and force transfer at high velocity.

Methodology emphasises **long technical runway**: pulls, hangs, powers, and positional drills before full competition lifts. Strength supports technique; technique channels strength.

## What Problem This System Solves

- Athletes who are strong but cannot express force quickly
- Power programmes that jump to max effort without positional competence
- Gym lifters with poor hip-shoulder sequencing and bar path
- Sports needing explosive hip extension and overhead stability

## Ideal Athlete/User

- Field athletes needing power and rate of force development
- Strength athletes adding explosive qualities
- Coaches using **derivatives** (hang clean, power clean, pulls) not only full lifts
- Athletes with mobility and wrist/shoulder tolerance for receiving positions

Not every ATHLETE user needs full competition lifts — derivatives often suffice.

## Session Architecture

Classical Olympic session architecture:

1. **Movement prep** — hips, ankles, T-spine, wrists; barbell muscle snatch or PVC patterns
2. **Technique / positional work** — pulls, hangs, blocks — low load, high precision
3. **Primary lift or derivative** — work to daily max **technical** quality, not ego max
4. **Strength support** — front squat, overhead squat, pull variations
5. **Accessory** — posterior chain, overhead stability, core brace
6. **Optional pulls or deadlift support**

Sessions are **technique-sparing** — stop when bar path or catch degrades.

## Weekly Architecture

- Lift variations distributed across week — not same full lift daily destroyed
- Heavy days vs technique days vs strength support days
- Front squat and pull strength cycles support lift performance
- Deload via load and complexity reduction before competition peaks
- Upper back, wrist, and hip mobility maintained throughout

## Movement Priorities

| Priority | Patterns |
|----------|----------|
| Primary | Hinge explosive (clean/snatch pull family), squat receiving positions |
| Primary | Overhead stability (jerk, press support) |
| High | Triple extension sequencing, bar path consistency |
| Supporting | Front squat, overhead squat, deadlift variations |
| Lower | Bodybuilding isolation unrelated to lift support |

## Strength Strategy

- **Strength is supportive** — front squat, back squat, pulls at RPE 7–9
- Positions matter: upright torso, elbow speed, foot work in receiving
- Unilateral work secondary unless addressing identified asymmetry
- Grind reps avoided on explosive movements

## Power Strategy

- Centre of gravity for the system
- **Velocity intent** — every rep fast or not counted
- Derivatives scale by technical readiness: muscle clean → hang → floor
- Complexes link pull + squat + jerk for coordination (architecture pattern, not fixed workout)
- Full recovery between explosive sets (2–3 min+)

## Mobility Strategy

- Ankle dorsiflexion, hip flexion, T-spine extension, shoulder flexion for receiving
- Daily wrist and shoulder prep for overhead work
- Mobility tested in squat positions with barbell, not only passive
- Cannot catch what you cannot position

## Conditioning Strategy

- Olympic lifters traditionally minimise interference — conditioning separate or very low dose
- ATHLETE adaptation: zone 2 on capacity days; avoid fatiguing pulls before power days
- No high-rep metcon before technique sessions

## Robustness / Joint Capacity Strategy

- Wrist and elbow prep for hook grip and receiving
- Overhead stability and rotator cuff balance
- Knee tracking in catch positions
- Posterior chain strength for pull integrity

## Exercise Selection Rules

1. Technical quality today → choose derivative that matches skill level
2. Intent is explosive hip extension + stable receive
3. Equipment: barbell primary; dumbbell/kettlebell cleans as regressions
4. Stop selection when readiness red — regress to pull or jump
5. Contraindications: wrist, shoulder, lower back filter receiving movements

## Progression Rules

- Positional drills → hang → floor → full lift
- Load increases when same positions at higher speed
- Add complexity (from power to squat catch) after power mastery
- Regression immediate when catch is forward, slow, or painful
- Weekly load waves common in formal programmes — ATHLETE uses RPE/history instead of fixed %

## Intensity Rules

- Daily max = best **technical** rep, not absolute load PR
- RPE 6–8 on strength support; explosive work stops at velocity drop
- No grinding cleans or snatches
- Percentage-based cycles exist in sport methodology — ATHLETE prefers RPE + history autoregulation

## Volume Rules

- Low reps on explosive lifts (1–3 typical)
- Moderate sets when technique holds (4–6 sets possible on derivatives)
- Total session volume moderated by CNS cost
- Accessory volume supports, does not replace, primary intent

## Adaptation Rules

- Wrist/shoulder pain → pulls only, no catch, landmine or KB alternatives
- Poor readiness → technique day at 60–70% feel, or swap to jump/throw power mission
- Equipment → KB swing, trap bar jump, med ball throw preserves power intent
- Missed lifts → do not repeat failed max; regress derivative

## Common Patterns

- Pull + front squat complexes (architecture)
- Hang variations before floor
- Block pulls for positional strength
- Jerk support: push press, overhead hold
- Session ends when bar speed drops — not when set count completes

## Common Mistakes To Avoid

- Programming full snatch for athletes without technical coaching history
- High-rep Olympic lifts for conditioning
- Ignoring strength support work
- Copying national-team volume for recreational athletes
- Treating derivatives as "lesser" — they are often the right ATHLETE tool

## What ATHLETE Should Borrow

- **Power blueprint slots**: jump → throw/rotate → hinge power derivative
- **Velocity intent** in prescription notes for power category
- **Technical progression metadata** on exercises (regressionOptions chains)
- **Stop when output drops** — future session feedback loop
- **Front squat / pull** as lower-body strength variants when barbell back squat contraindicated
- **Full rest** on power prescriptions (90s–3min)

## What ATHLETE Should Not Copy

- Fixed percentage programmes from national governing bodies
- Competition peaking calendars for general athletes
- Full competition lift requirement for every power mission
- Verbatim club or federation training plans
- Volume prescriptions designed for full-time lifters

## Engine Translation

### Decision Engine

- `develop_power` mission prioritised when power debt accumulates
- Low readiness penalises high-difficulty Olympic derivatives (difficulty 4–5)
- Wrist/shoulder pain reduces score for catch-heavy exercises

### Session Builder

- Power blueprint: jump → throw → rotate (landmine) → squat strength → hinge power → carry
- Hinge + power category for KB swing, clean pull, hang clean when equipment allows
- No high-rep power prescriptions

### Blueprint Selection

- Olympic influence strongest on `develop_power` and hinge posterior_chain slots
- Upper force uses push press / landmine press as power-support, not mandatory jerk

### Exercise Search

- `primaryGoal: power` + `movementPattern: hinge` for derivatives
- `difficulty` ceiling from readiness
- Equipment: barbell, kettlebell; medicine_ball for throw fallback

### Prescription Engine

- Power template: 5×3, tempo X, rest 90s–2min, RPE 6
- Strength support: 4×6, controlled tempo
- Amber readiness: cap power sets at 3
- Red readiness: swap power slot to skill or low-amplitude plyometric

### Readiness Engine

- Red + power mission → limit maxDifficulty to 2–3
- CNS-heavy fatigue cost on clean/snatch IDs for weekly load (future)

### Adaptation Engine

- Shoulder severe pain → contraindication filters overhead catch movements
- Explain: *"Hang pull substituted — preserves hip extension without receiving stress"*

---

*Related secondary influences: JB Morin (force-velocity), Dan John (simplicity in derivatives), Derek Hansen (elastic complement).*

*See [synthesis.md](./synthesis.md) for unified ATHLETE position.*
