# Mike Boyle

> Train athletes with joint-aware progression, movement quality, and practical strength that survives the real world.

## Core Philosophy

Strength training for sport and life should respect **how joints work together**, not just how muscles look. Boyle (with Gray Cook) advanced the **joint-by-joint** model: the body is a stack of alternating mobility and stability demands. Training addresses the weak link in the chain, not only the site of pain.

Movement quality precedes load. Progressions and regressions are not optional — they are how adults and athletes stay on the platform for decades. Simplicity and transfer beat complexity and gym-only numbers.

## What Problem This System Solves

- Training programmes that create strong sagittal patterns but fragile knees, backs, and shoulders
- Bodybuilding splits applied to athletes who need force transfer
- Loading athletes before they can move well
- Rehab and performance living in separate worlds
- Pain treated only at the painful joint without upstream/downstream context

## Ideal Athlete/User

- Team sport and field athletes
- General population adults who want durable strength
- Athletes returning from injury with graded exposure needs
- Coaches who need clear regression paths without abandoning intent

Less ideal as pure hypertrophy peaking or Olympic technical mastery in isolation.

## Session Architecture

Boyle-influenced athletic sessions typically follow:

1. **Soft tissue / activation** — brief, targeted (not 30-minute foam roll sessions)
2. **Movement prep** — hip mobility, ankle mobility, T-spine, glute activation
3. **Power or speed** (when appropriate) — early, fresh, low volume
4. **Primary strength** — often single-leg or asymmetrical emphasis in modern Boyle programming
5. **Accessory / corrective** — scapular, cuff, core brace, posterior chain
6. **Optional conditioning** — placed to minimise interference

**Level 1 manual framing** (public methodology): teach fundamental movement patterns, build work capacity safely, introduce progression/regression logic before advanced periodisation.

## Weekly Architecture

- **Total body or movement-pattern split** — not bro splits
- Alternating stress: heavy / moderate / recovery rhythm
- Single-leg work distributed across week
- Power and strength coexist; volume managed for age and training age
- In-season vs off-season distinction — maintain strength, don't destroy athletes

## Movement Priorities

| Joint / pattern | Boyle emphasis |
|-----------------|----------------|
| Ankle | Mobility — dorsiflexion for squat and sprint |
| Knee | Stability — track over foot, control deceleration |
| Hip | Mobility — engine of athletic movement |
| Lumbar | Stability — brace, carry, anti-flexion |
| T-spine | Mobility — rotation and extension for overhead and sprint |
| Scapula | Stability — pull balance, upward rotation |
| Glenohumeral | Mobility + controlled stability |

Patterns: squat, hinge, push, pull, single-leg, carry. Olympic **derivatives** for power when appropriate — not mandatory for all clients.

## Strength Strategy

- **Single-leg emphasis** in modern Boyle work — real-world stability
- Bilateral lifts remain for load exposure when movement quality allows
- Rep ranges typically 5–8 for strength phases; higher for work capacity blocks
- Front squat, trap bar, landmine as joint-friendly tools
- Strength supports sport — not powerlifting identity

## Power Strategy

- Power early in session when CNS fresh
- Clean pulls, jumps, med ball — scaled to technical level
- Low rep, high quality, adequate rest
- Power decreases when readiness or pain demands

## Mobility Strategy

- **Joint-by-joint correctives** — ankle and hip mobility, T-spine rotation, not random stretching
- Mobility is prep, not a separate religion
- "Stretching" secondary to owning positions under load
- Wall slides, hip flexor mobility, ankle mobs as recurring tools (principle-level, not fixed lists)

## Conditioning Strategy

- Interference management — conditioning not destroying strength quality
- Aerobic base supports recovery (aligns with Jamieson)
- Sled, rower, intervals — purposeful, not random HIIT

## Robustness / Joint Capacity Strategy

- Scapular stability and rotator cuff as normal training
- Core bracing as force transfer, not sit-up volume
- Deceleration and landing competence for ACL and knee health
- Corrective work embedded in session — not a separate "prehab day" only

## Exercise Selection Rules

1. **Joint-by-joint needs** — mobility vs stability deficit drives selection
2. Movement pattern intent first
3. Regression available before load increase
4. Single-leg variants preferred when asymmetry or stability is limiter
5. Avoid exercises that violate joint primary function (e.g. heavy loaded mobility at unstable joint)

## Progression Rules

- **Progression/regression chains** — Cook/Boyle standard
- Master pattern → add load → add complexity (unilateral, offset)
- Age and training age reduce max loading and volume ceilings
- Step back when compensation visible — not when ego demands

## Intensity Rules

- Submaximal strength is default for general population athletes
- RPE and technical failure gate sets
- Power: stop when bar speed or jump height drops
- Older athletes: intensity moderated, quality elevated

## Volume Rules

- Enough to adapt, not enough to break — especially masters athletes
- Accessories support primary patterns; volume trimmed when time or readiness low
- No junk sets after form breakdown

## Adaptation Rules

- Pain → assess joint above/below, regress exercise, preserve pattern
- Poor movement screen → correctives and regressions before loading
- Equipment → trap bar, dumbbell, landmine substitutions
- Missed session → resume; no volume cramming

## Common Patterns

- Joint-by-joint corrective prep
- Single-leg strength after bilateral primer (or instead of, for some populations)
- Pull-before-push balance emphasis in upper body
- Carry and core brace finishers
- Phase-based learning (Level 1 → advanced) — fundamentals before complexity

## Common Mistakes To Avoid

- Treating joint-by-joint as "never load spine"
- Copying Boyle exercises without assessment logic
- Skipping regressions for deconditioned athletes
- Reproducing Boyle manuals as fixed workout PDFs
- Ignoring power and speed entirely in "functional" training

## What ATHLETE Should Borrow

- **`jointStress` metadata** on every exercise — Boyle joint-by-joint in engineering form
- **`contraindications`** filtering — severe pain excludes high-stress patterns
- **Progression/regression chains** in exercise metadata
- **Single-leg blueprint slots** — already in lower force architecture
- **Difficulty caps from readiness** — Boyle regression philosophy
- **Pain site ≠ problem site** — pain adaptation considers related joints

## What ATHLETE Should Not Copy

- Verbatim Mike Boyle Level 1 manual workouts from Scribd or paid courses
- Fixed exercise menus without daily adaptation
- Assessment-driven correctives that require in-person FMS without athlete data
- Any single Boyle phase plan as hardcoded session list
- Certification manual structure as product UX

## Engine Translation

### Decision Engine

- Pain at knee → penalise high knee-stress missions; boost mobility/robustness; do not zero training
- Upper back/shoulder pain → reduce pressing joint stress, preserve pull and scapular work
- `fatigueCost` respects age and training age (future athlete profile weighting)

### Session Builder

- Blueprint order: prep → power (if green) → strength → single-leg → carry → core
- `maxJointStress` derived from pain check-in — Boyle joint-by-joint logic
- Fallback search relaxes constraints in safe order — regression before skip

### Blueprint Selection

- Movement-pattern missions, not muscle-group days
- Posterior chain and single-leg required on lower force days

### Exercise Search

- `excludeContraindications` + `maxJointStress` implement joint-by-joint caps
- `difficulty` ascending sort — regression-first selection
- Unilateral exercises rank when stability intent

### Prescription Engine

- Volume reduced before mission abandoned
- Red readiness: reduce sets on grind lifts, keep skill/mobility
- Tempo control on strength for movement teaching (FBB overlap)

### Readiness Engine

- Limiting factors reference joint stress areas in plain language
- Soreness reduces eccentric load and jump volume

### Adaptation Engine

- Moderate pain: activation + stress limits (implemented)
- Swap to regressionOptions before dropping slot
- Explain: *"Goblet squat today — hip and back stress better managed while we keep lower force intent"*

---

## User-Referenced Sources (2026-07)

The user linked a Scribd-hosted **Mike Boyle Strength Training Manual Level 1** document. **Content was not imported** (copyright, paywall). Principles above are extracted from Boyle's publicly published joint-by-joint methodology and functional training philosophy.

When the user provides **their own notes** from Level 1, add a dated addendum here — principles only, no verbatim session plans.

---

*See [synthesis.md](./synthesis.md) for unified ATHLETE position.*
