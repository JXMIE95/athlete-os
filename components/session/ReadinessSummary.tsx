"use client";

import type { ReadinessReport } from "../../engine/readiness";
import { recoveryColor, recoveryLabel } from "../../lib/sessionDisplay";

type ReadinessSummaryProps = {
  readiness: ReadinessReport;
};

export function ReadinessSummary({ readiness }: ReadinessSummaryProps) {
  return (
    <div className="mt-4 rounded-2xl border border-neutral-800 bg-neutral-950/60 px-4 py-3">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.15em] text-neutral-500">
            Readiness
          </p>
          <p
            className={`mt-1 text-3xl font-bold tabular-nums ${recoveryColor(readiness.status)}`}
          >
            {readiness.score}
          </p>
          <p className="text-xs text-neutral-400">
            {recoveryLabel(readiness.status)}
          </p>
        </div>
      </div>
      {readiness.limitingFactors.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {readiness.limitingFactors.map((factor) => (
            <span
              key={factor}
              className="rounded-full bg-neutral-800 px-2.5 py-1 text-[11px] text-neutral-300"
            >
              {factor}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
