"use client";

import { useMemo, useState } from "react";
import { buildDecision } from "../../engine/decisionEngine";
import { buildSession } from "../../engine/sessionBuilder";
import { WEEKLY_OBJECTIVES } from "../../data/objectives";
import { TODAY_STATE } from "../../data/state";
import { getAthleteOrDefault } from "../../lib/athleteStore";
import type { AthleteState, PainArea, PainStatus } from "../../types/state";
import type { SessionExercise } from "../../types/sessionExercise";

type TestControls = {
  sleepHours: number;
  energy: number;
  motivation: number;
  stress: number;
  soreness: number;
  availableMinutes: number;
  pain: Record<PainArea, PainStatus>;
};

const painAreas: Array<{ key: PainArea; label: string }> = [
  { key: "shoulder", label: "Shoulder" },
  { key: "hip", label: "Hip" },
  { key: "upperBack", label: "Upper Back" },
  { key: "lowerBack", label: "Lower Back" },
  { key: "neck", label: "Neck" },
  { key: "knee", label: "Knee" },
  { key: "ankle", label: "Ankle" },
];

function stateToControls(state: AthleteState): TestControls {
  return {
    sleepHours: state.sleepHours,
    energy: state.energy,
    motivation: state.motivation,
    stress: state.stress,
    soreness: state.soreness,
    availableMinutes: state.availableMinutes,
    pain: state.pain,
  };
}

function buildTestState(controls: TestControls): AthleteState {
  return {
    ...TODAY_STATE,
    sleepHours: controls.sleepHours,
    energy: controls.energy,
    motivation: controls.motivation,
    stress: controls.stress,
    soreness: controls.soreness,
    availableMinutes: controls.availableMinutes,
    pain: controls.pain,
  };
}

function formatPrescription(sessionExercise: SessionExercise): string {
  const { prescription } = sessionExercise;

  if (prescription.duration) return prescription.duration;

  if (prescription.sets && prescription.reps) {
    return `${prescription.sets} × ${prescription.reps}`;
  }

  return "—";
}

function ControlSlider({
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="text-neutral-400">{label}</span>
        <span className="font-medium text-neutral-200">
          {value}
          {unit ?? ""}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full accent-white"
      />
    </label>
  );
}

function PainControl({
  label,
  value,
  onChange,
}: {
  label: string;
  value: PainStatus;
  onChange: (value: PainStatus) => void;
}) {
  return (
    <div className="rounded-2xl bg-neutral-950 p-4">
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm text-neutral-300">Any {label.toLowerCase()} pain?</span>
        <div className="flex rounded-xl border border-neutral-800 p-1 text-sm">
          <button
            type="button"
            onClick={() => onChange({ hasPain: false, severity: 0 })}
            className={`rounded-lg px-3 py-1 transition ${
              !value.hasPain
                ? "bg-white text-black"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            No
          </button>
          <button
            type="button"
            onClick={() => onChange({ hasPain: true, severity: value.severity || 1 })}
            className={`rounded-lg px-3 py-1 transition ${
              value.hasPain
                ? "bg-white text-black"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            Yes
          </button>
        </div>
      </div>

      {value.hasPain && (
        <div className="mt-4">
          <ControlSlider
            label={`${label} severity`}
            value={value.severity}
            min={1}
            max={10}
            onChange={(severity) => onChange({ hasPain: true, severity })}
          />
        </div>
      )}
    </div>
  );
}

function ExerciseCard({ sessionExercise }: { sessionExercise: SessionExercise }) {
  const { exercise, prescription } = sessionExercise;

  return (
    <div className="rounded-2xl bg-neutral-950 p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h4 className="font-semibold text-neutral-100">{exercise.name}</h4>
          <p className="mt-1 text-xs uppercase tracking-wide text-neutral-500">
            {exercise.category} · {exercise.movementPattern}
          </p>
        </div>
        <span className="shrink-0 rounded-lg bg-neutral-800 px-2 py-1 text-xs uppercase tracking-wide text-neutral-400">
          {exercise.category}
        </span>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
        <div>
          <dt className="text-neutral-500">Prescription</dt>
          <dd className="text-neutral-300">{formatPrescription(sessionExercise)}</dd>
        </div>
        <div>
          <dt className="text-neutral-500">Target Weight</dt>
          <dd className="text-neutral-300">
            {prescription.targetWeight ? `${prescription.targetWeight} kg` : "—"}
          </dd>
        </div>
        <div>
          <dt className="text-neutral-500">Target RPE</dt>
          <dd className="text-neutral-300">{prescription.targetRPE ?? "—"}</dd>
        </div>
        <div>
          <dt className="text-neutral-500">Rest</dt>
          <dd className="text-neutral-300">{prescription.rest ?? "—"}</dd>
        </div>
        <div>
          <dt className="text-neutral-500">Tempo</dt>
          <dd className="text-neutral-300">{prescription.tempo ?? "—"}</dd>
        </div>
        <div>
          <dt className="text-neutral-500">Equipment</dt>
          <dd className="text-neutral-300">{exercise.equipment.join(", ")}</dd>
        </div>
      </dl>

      {prescription.notes && (
        <p className="mt-3 text-sm text-neutral-400">{prescription.notes}</p>
      )}

      {exercise.coachingCues.length > 0 && (
        <div className="mt-4">
          <p className="text-xs uppercase tracking-wide text-neutral-500">
            Coaching Cues
          </p>
          <ul className="mt-2 space-y-1">
            {exercise.coachingCues.map((cue) => (
              <li key={cue} className="text-sm text-neutral-400">
                • {cue}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function CoachLabPage() {
  const athlete = useMemo(() => getAthleteOrDefault(), []);
  const [controls, setControls] = useState<TestControls>(
    stateToControls(TODAY_STATE)
  );

  const testState = useMemo(() => buildTestState(controls), [controls]);

  const decision = useMemo(
    () =>
      buildDecision({
        athlete,
        state: testState,
        objectives: WEEKLY_OBJECTIVES,
      }),
    [testState]
  );

  const builtSession = useMemo(
    () =>
      buildSession({
        athlete,
        state: testState,
        mission: decision.chosenObjective,
      }),
    [testState, decision.chosenObjective]
  );

  return (
    <main className="min-h-screen bg-neutral-950 text-white p-6">
      <div className="mx-auto w-full max-w-2xl">
        <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">
          Athlete OS · Internal
        </p>

        <h1 className="mt-4 text-4xl font-bold">Coach Lab</h1>
        <p className="mt-2 text-neutral-400">
          Developer sandbox for the adaptive coaching engine.
        </p>

        <section className="mt-8 rounded-3xl border border-neutral-800 bg-neutral-900 p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
            Today&apos;s Check-in
          </p>

          <div className="mt-5 space-y-5">
            <ControlSlider
              label="Sleep Hours"
              value={controls.sleepHours}
              min={3}
              max={10}
              step={0.5}
              unit="h"
              onChange={(sleepHours) =>
                setControls((prev) => ({ ...prev, sleepHours }))
              }
            />
            <ControlSlider
              label="Energy"
              value={controls.energy}
              min={1}
              max={10}
              onChange={(energy) =>
                setControls((prev) => ({ ...prev, energy }))
              }
            />
            <ControlSlider
              label="Motivation"
              value={controls.motivation}
              min={1}
              max={10}
              onChange={(motivation) =>
                setControls((prev) => ({ ...prev, motivation }))
              }
            />
            <ControlSlider
              label="Stress"
              value={controls.stress}
              min={1}
              max={10}
              onChange={(stress) =>
                setControls((prev) => ({ ...prev, stress }))
              }
            />
            <ControlSlider
              label="Soreness"
              value={controls.soreness}
              min={1}
              max={10}
              onChange={(soreness) =>
                setControls((prev) => ({ ...prev, soreness }))
              }
            />
            <ControlSlider
              label="Available Minutes"
              value={controls.availableMinutes}
              min={20}
              max={120}
              step={5}
              unit=" min"
              onChange={(availableMinutes) =>
                setControls((prev) => ({ ...prev, availableMinutes }))
              }
            />

            <div className="space-y-3">
              <p className="text-xs uppercase tracking-wide text-neutral-500">
                Pain Check
              </p>
              {painAreas.map((area) => (
                <PainControl
                  key={area.key}
                  label={area.label}
                  value={controls.pain[area.key]}
                  onChange={(value) =>
                    setControls((prev) => ({
                      ...prev,
                      pain: {
                        ...prev.pain,
                        [area.key]: value,
                      },
                    }))
                  }
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setControls(stateToControls(TODAY_STATE))}
            className="mt-6 rounded-xl border border-neutral-700 px-4 py-2 text-sm text-neutral-300 transition hover:border-neutral-500 hover:text-white"
          >
            Reset to TODAY_STATE defaults
          </button>
        </section>

        <section className="mt-6 rounded-3xl border border-neutral-800 bg-neutral-900 p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
            Engine Output
          </p>

          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-neutral-950 p-4">
              <p className="text-xs uppercase tracking-wide text-neutral-500">
                Readiness
              </p>
              <p className="mt-2 text-2xl font-bold">{decision.readiness.score}</p>
            </div>
            <div className="rounded-2xl bg-neutral-950 p-4">
              <p className="text-xs uppercase tracking-wide text-neutral-500">
                Status
              </p>
              <p className="mt-2 text-2xl font-bold capitalize">
                {decision.readiness.status}
              </p>
            </div>
            <div className="rounded-2xl bg-neutral-950 p-4">
              <p className="text-xs uppercase tracking-wide text-neutral-500">
                Time
              </p>
              <p className="mt-2 text-2xl font-bold">
                {testState.availableMinutes}m
              </p>
            </div>
          </div>

          {decision.readiness.limitingFactors.length > 0 && (
            <div className="mt-4">
              <p className="text-xs uppercase tracking-wide text-neutral-500">
                Limiting Factors
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {decision.readiness.limitingFactors.map((factor) => (
                  <span
                    key={factor}
                    className="rounded-full bg-neutral-800 px-3 py-1 text-sm text-neutral-300"
                  >
                    {factor}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="mt-6 rounded-3xl border border-neutral-800 bg-neutral-900 p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
            Chosen Mission
          </p>

          <h2 className="mt-3 text-2xl font-semibold">
            {decision.chosenObjective.name}
          </h2>

          <p className="mt-1 text-sm text-neutral-500">
            Intent: {decision.chosenObjective.intent} · Priority:{" "}
            {decision.chosenObjective.priority}
          </p>

          <div className="mt-4 space-y-2">
            <p className="text-xs uppercase tracking-wide text-neutral-500">
              Decision Reasons
            </p>
            {decision.reasons.map((reason) => (
              <p key={reason} className="text-sm text-neutral-400">
                • {reason}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-6 rounded-3xl border border-neutral-800 bg-neutral-900 p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
            Generated Session
          </p>

          <h2 className="mt-3 text-2xl font-semibold">
            {builtSession.session.title}
          </h2>

          <p className="mt-2 text-neutral-400">{builtSession.session.mission}</p>

          <p className="mt-2 text-sm text-neutral-500">
            {builtSession.session.duration} min ·{" "}
            {builtSession.session.exercises.length} exercises
          </p>

          <div className="mt-4 space-y-2">
            <p className="text-xs uppercase tracking-wide text-neutral-500">
              Session Builder Reasons
            </p>
            {builtSession.reasons.map((reason) => (
              <p key={reason} className="text-sm text-neutral-400">
                • {reason}
              </p>
            ))}
          </div>

          <div className="mt-6 space-y-3">
            {builtSession.session.exercises.map((sessionExercise) => (
              <ExerciseCard
                key={sessionExercise.id}
                sessionExercise={sessionExercise}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
