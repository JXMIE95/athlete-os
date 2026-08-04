"use client";

import type { ExercisePerformanceRecord } from "../../types/sessionResult";
import {
  formatLastPerformanceLine,
  formatLoadProgressionNote,
} from "../../lib/formatLastPerformance";

type LastPerformanceHintProps = {
  performance: ExercisePerformanceRecord;
  progressionNotes?: string;
};

export function LastPerformanceHint({
  performance,
  progressionNotes,
}: LastPerformanceHintProps) {
  const line = formatLastPerformanceLine(performance);
  const loadNote = formatLoadProgressionNote(progressionNotes);

  if (!line) return null;

  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-900/40 px-4 py-3">
      <p className="text-xs uppercase tracking-[0.15em] text-neutral-500">
        Last time
      </p>
      <p className="mt-1 text-sm text-neutral-300">{line}</p>
      {loadNote && (
        <p className="mt-2 text-xs leading-relaxed text-sky-300/90">{loadNote}</p>
      )}
    </div>
  );
}
