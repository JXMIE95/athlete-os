"use client";

import type { ExerciseTrendEntry } from "../../lib/exerciseHistory";
import { formatExerciseTrendLine } from "../../lib/exerciseHistory";

type ExerciseTrendHintProps = {
  entries: ExerciseTrendEntry[];
};

export function ExerciseTrendHint({ entries }: ExerciseTrendHintProps) {
  const line = formatExerciseTrendLine(entries);
  if (!line || entries.length < 2) return null;

  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-900/40 px-4 py-3">
      <p className="text-xs uppercase tracking-[0.15em] text-neutral-500">
        Recent trend
      </p>
      <p className="mt-1 font-mono text-sm text-neutral-300">{line}</p>
      <p className="mt-1 text-[11px] text-neutral-600">
        Last {entries.length} sessions
      </p>
    </div>
  );
}
