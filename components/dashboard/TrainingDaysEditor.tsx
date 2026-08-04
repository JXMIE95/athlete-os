"use client";

import { TrainingDaysPicker } from "../shared/TrainingDaysPicker";

type TrainingDaysEditorProps = {
  trainingDays: number[];
  onChange: (days: number[]) => void;
  onSave: () => void;
  onClose: () => void;
  reasons: string[];
};

export function TrainingDaysEditor({
  trainingDays,
  onChange,
  onSave,
  onClose,
  reasons,
}: TrainingDaysEditorProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 px-4 pb-6 pt-16 sm:items-center">
      <div className="w-full max-w-lg rounded-3xl border border-neutral-800 bg-neutral-950 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
          Schedule
        </p>
        <h2 className="mt-2 text-2xl font-bold text-white">Training Days</h2>

        <div className="mt-5">
          <TrainingDaysPicker
            trainingDays={trainingDays}
            onChange={onChange}
            reasons={reasons}
          />
        </div>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-2xl border border-neutral-700 px-4 py-3 font-semibold text-neutral-300"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onSave}
            disabled={trainingDays.length < 2}
            className="flex-1 rounded-2xl bg-white px-4 py-3 font-bold text-black disabled:opacity-40"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
