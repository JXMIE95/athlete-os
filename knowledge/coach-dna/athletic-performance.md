# Athletic Performance Coaching

> Integrate strength, power, speed, elasticity, and conditioning so gym work transfers to field, court, and track performance.

## Core Philosophy

Athletic performance coaching is **transfer-first**. The weight room is a laboratory for force, not the final exam. Every session should answer: *Will this make the athlete faster to the ball, harder to tackle, more stable on landing, or more repeatable in the fourth quarter?*

Training is multi-quality. Strength, power, speed, COD, elasticity, and aerobic capacity coexist in a weekly rhythm — none is optional for complete athletes.

## What Problem This System Solves

- Gym-strong athletes who cannot sprint, cut, or decelerate
- Sport coaches afraid of strength work; strength coaches who ignore sprint and COD
- Random cone drills without progression or force basis
- Conditioning that makes athletes slower and more injured
- Programmes that peak in the gym during competitive season

## Ideal Athlete/User

- Field, court, combat, and track athletes (amateur to advanced)
- Adults who identify as "athletes" not physique competitors
- Multi-sport and hybrid performers
- Anyone needing **complete quality coverage** in limited weekly days

## Session Architecture

Performance session archetypes rotate through the week:

**Strength emphasis day**
1. Prep (rhythm, activation)
2. Primary strength (squat or hinge)
3. Unilateral or single-leg support
4. Accessory robustness
5. Short power primer or omitted if fatigued

**Power / elastic day**
1. Prep (dynamic, low amplitude)
2. Jump or throw block
3. Olympic derivative or med ball
4. Elastic/reactive hops (low volume)
5. Mobility finisher

**Speed / COD day**
1. Extensive warmup (skips, drills)
2. Acceleration or max velocity work
3. Deceleration or COD progressions
4. Minimal lifting — support only
5. Long rest, quality reps only

**Capacity day**
1. Prep
2. Zone 2 or repeat-effort aerobic
3. Core / carry support
4. Mobility

## Weekly Architecture

- **Concurrent model** — qualities trained in parallel, emphasis rotates
- 3–4 lift days + 1–2 field/neuromuscular days typical for team sport
- Hard / easy alternation protects CNS
- In-season: maintain strength, reduce volume, preserve speed
- Off-season: build force and capacity, introduce speed progressions
- Training debt tracks under-served qualities (power, sprint, capacity)

## Movement Priorities

| Priority | Patterns |
|----------|----------|
| Primary | Sprint, jump-land, COD, decelerate |
| Primary | Squat, hinge, push, pull |
| High | Throw, rotate, carry, brace |
| High | Crawl / contralateral integration |
| Supporting | Hypertrophy accessories for weak links |
| Lower | Non-specific isolation, slow cardio as default |

## Strength Strategy

- Force for acceleration and collision — not powerlifting peaking by default
- Bilateral for load; unilateral for stability and asymmetry
- Rep ranges 3–8 for strength phases; strength supports power, not replaces
- Tempo varies by phase — controlled eccentrics in hypertrophy support blocks

## Power Strategy

- Horizontal and vertical power both matter — sport-dependent emphasis
- Jumps, bounds, throws, Olympic derivatives
- **Low volume, max intent**, full recovery
- Sequencing: strength not immediately before max speed same day when avoidable

## Mobility Strategy

- Dynamic prep standard — A/B skips, wickets, hip mobility
- Static work brief, post-session or targeted
- Mobility enables positions for sprint and lift — ankle, hip, T-spine

## Conditioning Strategy

- **Hierarchy** (Jamieson-influenced): aerobic base supports recovery and repeat sprint ability
- Zone 2 for engine; alactic power for explosiveness; glycolytic intervals sparingly
- Conditioning placement away from speed days when possible
- Repeat sprint ability (RSA) for team sports — short rests, quality maintenance

## Robustness / Joint Capacity Strategy

- Deceleration training as ACL and ankle insurance
- Nordic, Copenhagen, tibialis class work in micro-doses
- Neck and grip for collision sports when appropriate
- Landing mechanics coached every jump session

## Exercise Selection Rules

1. Transfer potential to sport movement
2. Fatigue cost vs session objective (do not COD after heavy squats same session if speed is priority)
3. Progression exists for skill movements
4. Equipment available at facility or home gym
5. Joint stress appropriate to pain and readiness

## Progression Rules

- Speed: distance progressions (10m → 20m → 30m), build-ups before max velocity
- Power: amplitude and complexity progressions
- Strength: load and volume waves
- COD: angle progressions (90° → 45° → reactive)
- Deload before competition — volume first

## Intensity Rules

- Speed days: submax until timing/quality proves readiness for max
- Power: stop at velocity loss
- Strength: RPE 7–9 depending on phase
- Conditioning: prescribed zones, not random suffering

## Volume Rules

- Speed volume low — distance × reps capped
- Strength moderate weekly sets by training age
- Avoid combining max speed + max squat + metcon in one session
- Session density adapts to `availableMinutes`

## Adaptation Rules

- Sport season → maintain qualities, cut volume
- Pain → swap high-impact for low-impact power (sled, throw)
- Readiness red → skill + mobility session, preserve habit
- Missed speed work → debt increases, next decision engine surfaces it

## Common Patterns

- Contrast training architecture (strength → explosive pairing) — used sparingly
- Complex training: heavy → jump with rest
- Triphasic influence: eccentric → isometric → concentric phases in blocks
- Microdosing robustness daily
- Theme weeks: acceleration emphasis, COD emphasis

## Common Mistakes To Avoid

- Copying college football volume for working adults
- Speed work fatigued after leg destruction
- Cone drills without deceleration competence
- Ignoring aerobic base entirely
- Treating athletic performance as "just add plyometrics"

## What ATHLETE Should Borrow

- **Multi-quality weekly objective queue** — lower, upper, power, capacity, mobility
- **Training debt** for under-served sprint/power/capacity
- **Session archetypes by mission** — blueprints mirror strength vs power vs capacity days
- **Sprint and COD** in exercise library as skill/power patterns
- **Deceleration** as trainable quality in athletic exercises
- **Concurrent programming** — not pure block periodisation unless athlete requests

## What ATHLETE Should Not Copy

- Sport-specific periodisation calendars without daily adaptation
- Team sport two-a-day structures
- Combine prep crash courses
- Verbatim college S&C programmes
- Fixed agility tests as entire sessions

## Engine Translation

### Decision Engine

- Score objectives using fatigue cost, readiness, pain, **and training debt**
- Power/sprint debt boosts `develop_power` mission score
- `availableMinutes` penalises high-fatigue missions when time short

### Session Builder

- Expanded blueprints: prep → primary → posterior chain → carry → core → finisher
- `fillSessionToTimeBudget` for comprehensive sessions
- Emergency fallback preserves push/pull/mobility minimum

### Blueprint Selection

- Mission ID maps to archetype blueprint (lower force, power, capacity, mobility)
- Athletic performance = **rotate emphasis**, not one blueprint forever

### Exercise Search

- Library domains: sprint, plyometrics, athletic, robustness, carries
- Intent matching preserves quality when equipment changes
- FatigueScore influences filler selection (low fatigue fillers first)

### Prescription Engine

- Category-specific templates: skill, power, strength, conditioning
- Time < 45 min reduces sets
- RPE from history drives load progression

### Readiness Engine

- Sleep, stress, soreness, pain → calculated readiness
- Limiting factors drive prescription caps

### Adaptation Engine

- Pain activation prep (moderate pain)
- Severe pain contraindications
- Coach reasons for every adaptation

---

*Related secondary influences: Mike Boyle (athletic prep), Joel Jamieson (conditioning hierarchy), JB Morin (force-velocity), Derek Hansen (sprint/elastic), Dan John (fundamentals).*

*See [synthesis.md](./synthesis.md) for unified ATHLETE position.*
