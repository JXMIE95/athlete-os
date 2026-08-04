"use client";

import { motion } from "framer-motion";
import type { ExerciseCoachingDetail } from "../../lib/exerciseCoaching";

type CoachingCardProps = {
  coaching: ExerciseCoachingDetail;
};

export function CoachingCard({ coaching }: CoachingCardProps) {
  const isGold = coaching.coachingTier === "gold";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {isGold && (
        <p className="inline-flex rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
          Gold Standard
        </p>
      )}

      {coaching.setup.length > 0 && (
        <div className="rounded-3xl border border-neutral-800 bg-neutral-900/40 p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            Setup
          </p>
          <ul className="mt-4 space-y-3">
            {coaching.setup.map((step, index) => (
              <li
                key={step}
                className="flex gap-3 text-base leading-relaxed text-neutral-200"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-800 text-sm font-semibold text-neutral-400">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ul>
        </div>
      )}

      {coaching.execution.length > 0 && (
        <div className="rounded-3xl border border-neutral-800 bg-neutral-900/40 p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            Execution
          </p>
          <ul className="mt-4 space-y-3">
            {coaching.execution.map((step, index) => (
              <li
                key={step}
                className="flex gap-3 text-base leading-relaxed text-neutral-200"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-800 text-sm font-semibold text-neutral-400">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ul>
        </div>
      )}

      {isGold && coaching.assessmentProtocol && coaching.assessmentProtocol.length > 0 && (
        <div className="rounded-3xl border border-amber-500/20 bg-amber-500/5 p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-400/80">
            Assessment Protocol
          </p>
          <ul className="mt-4 space-y-2">
            {coaching.assessmentProtocol.map((line) => (
              <li key={line} className="text-sm leading-relaxed text-amber-100/90">
                • {line}
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  );
}
