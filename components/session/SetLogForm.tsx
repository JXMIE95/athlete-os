"use client";

import { useState } from "react";
import type { Prescription } from "../../types/prescription";
import type { SetLog, SetQuality } from "../../types/setLog";
import { isDurationBlock } from "../../lib/sessionSets";

const qualityOptions: Array<{ value: SetQuality; label: string }> = [
  { value: "great", label: "Great" },
  { value: "good", label: "Good" },
  { value: "hard", label: "Hard" },
  { value: "missed", label: "Missed" },
];

type SetLogFormProps = {
  setNumber: number;
  prescription: Prescription;
  isFinal?: boolean;
  onLog: (log: SetLog) => void;
};

export function SetLogForm({
  setNumber,
  prescription,
  isFinal = false,
  onLog,
}: SetLogFormProps) {
  const durationBlock = isDurationBlock(prescription);
  const [formBreakdown, setFormBreakdown] = useState(false);
  const [quality, setQuality] = useState<SetQuality>("good");
  const [actualRPE, setActualRPE] = useState(prescription.targetRPE ?? 7);
  const [actualReps, setActualReps] = useState(
    prescription.reps?.replace(/[^\d]/g, "") ?? ""
  );
  const [actualWeight, setActualWeight] = useState(
    prescription.targetWeight?.toString() ?? ""
  );

  function handleSubmit() {
    onLog({
      setNumber,
      targetReps: prescription.reps,
      targetWeight: prescription.targetWeight,
      targetRPE: prescription.targetRPE,
      actualReps: actualReps ? Number(actualReps) : undefined,
      actualWeight: actualWeight ? Number(actualWeight) : undefined,
      actualRPE: prescription.targetRPE !== undefined ? actualRPE : undefined,
      formBreakdown: formBreakdown || undefined,
      quality,
      completedAt: new Date().toISOString(),
    });
  }

  return (
    <div className="card p-4">
      <p className="label">Log set</p>

      <div className="mt-3 grid grid-cols-4 gap-1.5">
        {qualityOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setQuality(option.value)}
            className={`rounded-lg px-2 py-2.5 text-xs font-medium transition ${
              quality === option.value
                ? "bg-white text-black"
                : "bg-black/30 text-neutral-400 hover:text-neutral-200"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {!durationBlock && (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <label className="block">
            <span className="label">Reps</span>
            <input
              type="number"
              value={actualReps}
              onChange={(event) => setActualReps(event.target.value)}
              className="mt-1.5 w-full"
              placeholder={prescription.reps ?? "—"}
            />
          </label>
          <label className="block">
            <span className="label">Weight</span>
            <input
              type="number"
              step="0.5"
              value={actualWeight}
              onChange={(event) => setActualWeight(event.target.value)}
              className="mt-1.5 w-full"
              placeholder={
                prescription.targetWeight
                  ? String(prescription.targetWeight)
                  : "kg"
              }
            />
          </label>
        </div>
      )}

      {!durationBlock && (
        <label className="mt-4 flex items-center gap-2 text-sm text-neutral-300">
          <input type="checkbox" checked={formBreakdown} onChange={event => setFormBreakdown(event.target.checked)} />
          My form broke down on this set
        </label>
      )}

      {prescription.targetRPE !== undefined && (
        <label className="mt-4 block">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="label">RPE</span>
            <span className="text-sm font-medium tabular-nums">{actualRPE}</span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            step={0.5}
            value={actualRPE}
            onChange={(event) => setActualRPE(Number(event.target.value))}
            className="w-full"
          />
        </label>
      )}

      <button type="button" onClick={handleSubmit} className="btn-primary mt-5">
        {isFinal
          ? "Finish session"
          : durationBlock
            ? "Log block"
            : `Log set ${setNumber}`}
      </button>
    </div>
  );
}
