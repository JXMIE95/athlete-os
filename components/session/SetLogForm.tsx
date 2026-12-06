"use client";

import { useState } from "react";
import type { Prescription } from "../../types/prescription";
import type { SetLog, SetQuality } from "../../types/setLog";
import type { MovementQualityDimension } from "../../types/movement";
import { isDurationBlock, initialRepCount, MOVEMENT_ISSUE_LABELS, timedTargetMinutes } from "../../lib/sessionSets";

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
  initialLog?: SetLog;
  onLog: (log: SetLog) => void;
};

export function SetLogForm({
  setNumber,
  prescription,
  isFinal = false,
  initialLog,
  onLog,
}: SetLogFormProps) {
  const durationBlock = isDurationBlock(prescription);
  const timedTarget = timedTargetMinutes(prescription);
  const [actualDuration, setActualDuration] = useState(initialLog?.actualDurationSeconds !== undefined ? String(initialLog.actualDurationSeconds / 60) : "");
  const [formBreakdown, setFormBreakdown] = useState(initialLog?.formBreakdown ?? false);
  const [movementIssues, setMovementIssues] = useState<MovementQualityDimension[]>(initialLog?.movementIssues ?? []);
  const [quality, setQuality] = useState<SetQuality>(initialLog?.quality ?? "good");
  const [actualRPE, setActualRPE] = useState(initialLog?.actualRPE ?? prescription.targetRPE ?? 7);
  const [actualReps, setActualReps] = useState(
    initialLog ? initialLog.actualReps?.toString() ?? "" : initialRepCount(prescription.reps)
  );
  const [actualWeight, setActualWeight] = useState(
    initialLog ? initialLog.actualWeight?.toString() ?? "" : prescription.targetWeight?.toString() ?? ""
  );

  const validReps = actualReps.trim() === "" || (Number.isInteger(Number(actualReps)) && Number(actualReps) >= 0);
  const validWeight = actualWeight.trim() === "" || (Number.isFinite(Number(actualWeight)) && Number(actualWeight) >= 0);
  const validDuration = timedTarget === undefined || actualDuration.trim() === "" || (Number.isFinite(Number(actualDuration)) && Number(actualDuration) > 0 && Number(actualDuration) <= 1440);
  const valid = quality === "missed" || (validReps && validWeight && validDuration);

  function handleSubmit() {
    if (!valid) return;
    onLog({
      setNumber,
      targetReps: prescription.reps,
      targetWeight: prescription.targetWeight,
      targetRPE: prescription.targetRPE,
      actualReps: quality !== "missed" && actualReps.trim() ? Number(actualReps) : undefined,
      actualDurationSeconds: quality !== "missed" && timedTarget !== undefined && actualDuration.trim() ? Math.round(Number(actualDuration) * 60) : undefined,
      actualWeight: quality !== "missed" && actualWeight.trim() ? Number(actualWeight) : undefined,
      actualRPE: quality !== "missed" && prescription.targetRPE !== undefined ? actualRPE : undefined,
      formBreakdown: formBreakdown || movementIssues.length > 0 || undefined,
      movementIssues: movementIssues.length ? movementIssues : undefined,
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
              min={0}
              step={1}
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
              min={0}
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

      {timedTarget !== undefined && quality !== "missed" && (
        <label className="mt-4 block">
          <span className="label">Actual time (minutes, optional)</span>
          <input type="number" min="0.01" max="1440" step="any" value={actualDuration}
            onChange={event => setActualDuration(event.target.value)} className="mt-1.5 w-full"
            placeholder={String(timedTarget)} />
          <p className="mt-1 text-xs text-neutral-400">Enter the time you actually completed, including both sides where prescribed. Leave blank to log the planned duration.</p>
        </label>
      )}

      {!durationBlock && (
        <label className="mt-4 flex items-center gap-2 text-sm text-neutral-300">
          <input type="checkbox" checked={formBreakdown} onChange={event => setFormBreakdown(event.target.checked)} />
          My form broke down on this set
        </label>
      )}

      <details className="mt-4 text-sm text-neutral-300">
        <summary className="cursor-pointer">Movement quality or pain (optional)</summary>
        <div className="mt-2 space-y-2">
          {Object.entries(MOVEMENT_ISSUE_LABELS).map(([key, label]) => {
            const issue = key as MovementQualityDimension;
            return <label key={issue} className="flex items-center gap-2">
              <input type="checkbox" checked={movementIssues.includes(issue)} onChange={event =>
                setMovementIssues(previous => event.target.checked ? [...previous, issue] : previous.filter(value => value !== issue))} />
              {label}
            </label>;
          })}
          {movementIssues.includes("pain_free") && <p className="text-amber-300">Stop if the movement causes pain. Do not push through sharp or increasing pain.</p>}
        </div>
      </details>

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

      <button type="button" onClick={handleSubmit} disabled={!valid} className="btn-primary mt-5">
        {isFinal
          ? "Finish session"
          : durationBlock
            ? "Log block"
            : `Log set ${setNumber}`}
      </button>
    </div>
  );
}
