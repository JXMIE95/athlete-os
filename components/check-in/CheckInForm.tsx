"use client";

import { useState } from "react";
import type { AthleteState, PainArea, PainStatus } from "../../types/state";
import { createDefaultPainState } from "../../lib/clientState";
import { TODAY_STATE } from "../../data/state";
import { TrainingDaysPicker } from "../shared/TrainingDaysPicker";

const painAreas: Array<{ key: PainArea; label: string }> = [
  { key: "shoulder", label: "Shoulder" },
  { key: "hip", label: "Hip" },
  { key: "upperBack", label: "Upper back" },
  { key: "lowerBack", label: "Lower back" },
  { key: "neck", label: "Neck" },
  { key: "knee", label: "Knee" },
  { key: "ankle", label: "Ankle" },
];

type CheckInFormProps = {
  onComplete: (state: AthleteState) => void;
  trainingDays?: number[];
  onTrainingDaysChange?: (days: number[]) => void;
  scheduleReasons?: string[];
};

function SliderControl({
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
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-sm text-neutral-400">{label}</span>
        <span className="text-sm font-medium tabular-nums text-white">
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
        className="w-full"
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
    <div className="space-y-2 py-1">
      <div className="flex items-center justify-between gap-3">
      <span className="text-sm text-neutral-300">{label}</span>
      <div className="flex rounded-lg border border-white/10 p-0.5 text-xs">
        <button
          type="button"
          onClick={() => onChange({ hasPain: false, severity: 0 })}
          className={`rounded-md px-2.5 py-1 transition ${
            !value.hasPain ? "bg-white text-black" : "text-neutral-500"
          }`}
        >
          No
        </button>
        <button
          type="button"
          onClick={() =>
            onChange({ hasPain: true, severity: value.severity || 1 })
          }
          className={`rounded-md px-2.5 py-1 transition ${
            value.hasPain ? "bg-white text-black" : "text-neutral-500"
          }`}
        >
          Yes
        </button>
      </div>
      </div>
      {value.hasPain && (
        <SliderControl label={`${label} pain severity`} value={value.severity} min={1} max={10}
          onChange={(severity) => onChange({ hasPain: true, severity })} />
      )}
    </div>
  );
}

export function CheckInForm({
  onComplete,
  trainingDays,
  onTrainingDaysChange,
  scheduleReasons = [],
}: CheckInFormProps) {
  const [form, setForm] = useState<AthleteState>({
    sleepHours: TODAY_STATE.sleepHours,
    energy: TODAY_STATE.energy,
    motivation: TODAY_STATE.motivation,
    stress: TODAY_STATE.stress,
    soreness: TODAY_STATE.soreness,
    availableMinutes: TODAY_STATE.availableMinutes,
    pain: createDefaultPainState(),
  });
  const [showPain, setShowPain] = useState(false);

  return (
    <section className="card p-5">
      <p className="label">Daily check-in</p>
      <p className="mt-2 text-sm text-neutral-400">
        Quick snapshot — drives readiness and today&apos;s prescription.
      </p>

      <div className="mt-5 space-y-4">
        <SliderControl
          label="Sleep"
          value={form.sleepHours}
          min={3}
          max={10}
          step={0.5}
          unit="h"
          onChange={(sleepHours) => setForm((prev) => ({ ...prev, sleepHours }))}
        />
        <details className="space-y-3">
          <summary className="text-sm text-neutral-400">Additional recovery details (optional)</summary>
          {([["sleepQuality", "Sleep quality", 1], ["illnessSeverity", "Illness severity (0 = none)", 0], ["hydration", "Hydration", 1], ["workloadToday", "Work demands today", 1]] as const).map(([key, label, min]) => (
            <label key={key} className="block text-sm text-neutral-300">{label}
              <select className="ml-2 bg-neutral-900" value={form[key] ?? ""} onChange={e => setForm(prev => ({ ...prev, [key]: e.target.value === "" ? undefined : Number(e.target.value) }))}>
                <option value="">Not reported</option>
                {Array.from({length: 11-min}, (_, i) => i+min).map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </label>
          ))}
          <label className="flex items-center gap-2 text-sm text-neutral-300">
            <input type="checkbox" checked={form.deloadRequested ?? false}
              onChange={e => setForm(prev => ({ ...prev, deloadRequested: e.target.checked }))} />
            Request a lighter training session (deload)
          </label>
        </details>
        <SliderControl
          label="Energy"
          value={form.energy}
          min={1}
          max={10}
          onChange={(energy) => setForm((prev) => ({ ...prev, energy }))}
        />
        <SliderControl
          label="Stress"
          value={form.stress}
          min={1}
          max={10}
          onChange={(stress) => setForm((prev) => ({ ...prev, stress }))}
        />
        <SliderControl
          label="Motivation"
          value={form.motivation}
          min={1}
          max={10}
          onChange={(motivation) =>
            setForm((prev) => ({ ...prev, motivation }))
          }
        />
        <SliderControl
          label="Soreness"
          value={form.soreness}
          min={1}
          max={10}
          onChange={(soreness) => setForm((prev) => ({ ...prev, soreness }))}
        />
        <SliderControl
          label="Time available"
          value={form.availableMinutes}
          min={20}
          max={120}
          step={5}
          unit=" min"
          onChange={(availableMinutes) =>
            setForm((prev) => ({ ...prev, availableMinutes }))
          }
        />

        <button
          type="button"
          onClick={() => setShowPain((value) => !value)}
          className="flex w-full items-center justify-between py-1 text-sm text-neutral-400 transition hover:text-neutral-200"
        >
          <span>Pain or niggles</span>
          <span>{showPain ? "−" : "+"}</span>
        </button>

        {showPain && (
          <div className="card-inset space-y-2 px-3 py-2">
            {painAreas.map((area) => (
              <PainControl
                key={area.key}
                label={area.label}
                value={form.pain[area.key]}
                onChange={(value) =>
                  setForm((prev) => ({
                    ...prev,
                    pain: { ...prev.pain, [area.key]: value },
                  }))
                }
              />
            ))}
          </div>
        )}

        {trainingDays && onTrainingDaysChange && (
          <div className="border-t border-white/[0.06] pt-4">
            <p className="text-sm font-medium text-neutral-300">Training days</p>
            <div className="mt-3">
              <TrainingDaysPicker
                trainingDays={trainingDays}
                onChange={onTrainingDaysChange}
                hint=""
                reasons={scheduleReasons}
              />
            </div>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => onComplete(form)}
        disabled={trainingDays !== undefined && trainingDays.length < 2}
        className="btn-primary mt-6"
      >
        Continue
      </button>
    </section>
  );
}
