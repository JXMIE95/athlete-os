"use client";

import { DAY_LABELS } from "../../types/competition";

type TrainingDaysPickerProps = {
  trainingDays: number[];
  onChange: (days: number[]) => void;
  hint?: string;
  reasons?: string[];
};

export function TrainingDaysPicker({
  trainingDays,
  onChange,
  hint = "Reducing days this week will defer extra missions to next week.",
  reasons = [],
}: TrainingDaysPickerProps) {
  function toggleDay(day: number) {
    const set = new Set(trainingDays);
    if (set.has(day)) {
      if (set.size <= 2) return;
      set.delete(day);
    } else {
      set.add(day);
    }
    onChange([...set].sort((a, b) => a - b));
  }

  return (
    <div>
      {hint && <p className="text-sm text-neutral-400">{hint}</p>}

      <div className="mt-4 grid grid-cols-7 gap-2">
        {DAY_LABELS.map((label, index) => {
          const selected = trainingDays.includes(index);
          return (
            <button
              key={label}
              type="button"
              onClick={() => toggleDay(index)}
              className={`rounded-xl border px-1 py-3 text-center text-xs font-semibold transition ${
                selected
                  ? "border-white bg-white text-black"
                  : "border-neutral-800 bg-neutral-950 text-neutral-400 hover:border-neutral-600"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <p className="mt-3 text-sm text-neutral-500">
        {trainingDays.length} training days selected (minimum 2)
      </p>

      {reasons.length > 0 && (
        <ul className="mt-3 space-y-1 text-sm text-amber-200/90">
          {reasons.map((reason) => (
            <li key={reason}>• {reason}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
