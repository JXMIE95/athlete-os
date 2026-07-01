# ATHLETE OS Engine

ATHLETE OS is an adaptive coaching engine, not a fixed workout app.

Its job is to answer one question:

> What is the highest-value training decision for this athlete today?

## Core Philosophy

The engine does not blindly follow a calendar.

It manages training priorities, athlete state, and training debt.

The objective is never abandoned unless the cost outweighs the benefit. The method changes before the mission changes.

## Core Objects

### Athlete

The athlete is the person using the system.

Includes:

- Goals

- Age, height, weight

- Training age

- Baseline lifts

- Injury history

- Available training days

- Equipment access

- Preferences

### Athlete State

State changes day to day.

Includes:

- Sleep

- Energy

- Stress

- Pain

- Available time

- Equipment available

- Last session result

- Missed sessions

- Readiness

### Training Objective

An objective is a training priority.

Examples:

- Lower strength

- Upper strength

- Power

- Zone 2

- Calisthenics skill

- Mobility

- Conditioning

Each objective has:

- Priority

- Deadline

- Fatigue cost

- Recovery cost

- Can merge

- Can defer

- Status

### Training Debt

Training debt is the gap between planned priorities and completed priorities.

If an objective is missed, debt increases.

The engine decides whether to:

- Move it

- Merge it

- Reduce it

- Drop it

- Carry it forward

## Decision Hierarchy

The engine decides in this order:

1. Safety

2. Recovery

3. Long-term goal

4. Weekly objectives

5. Performance quality

6. Fatigue management

7. Preference

Safety always wins.

## Adaptation Rules

### Missed Session

If a session is missed:

- Preserve high-priority objectives

- Drop or reduce low-priority accessories

- Avoid cramming excessive volume into the next session

- Rebuild the weekly queue

### Missed Exercise

If a main lift or high-priority exercise is missed:

- Preserve the movement intent if possible

- Add it later only if recovery allows

If a low-priority accessory is missed:

- Do not automatically add it back

### Equipment Unavailable

The engine replaces exercises by matching:

- Training intent

- Movement pattern

- Primary goal

- Joint stress

- Available equipment

### Pain Flag

If pain is high:

- Reduce load

- Reduce range if needed

- Swap to lower-stress variation

- Preserve the objective where possible

### Poor Readiness

If readiness is low:

- Keep skill and mobility

- Reduce volume

- Avoid high-risk power work

- Maintain habit and movement quality

## Weekly Objective Queue

The app does not think mainly in fixed days.

It thinks in objectives.

Example weekly queue:

1. Lower strength

2. Upper strength

3. Power

4. Zone 2

5. Calisthenics skill

6. Mobility

Completed objectives are removed.

Missed objectives remain or are reprioritized.

## Engine API Goal

Eventually the engine should work like this:

```ts

const session = buildSession({

  athlete,

  state,

  objectives,

  events,

});