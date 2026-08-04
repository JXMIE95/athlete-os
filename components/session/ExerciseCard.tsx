"use client";

import { motion } from "framer-motion";
import type { SessionExercise } from "../../types/sessionExercise";
import { CoachingCard } from "./CoachingCard";
import { PrescriptionCard } from "./PrescriptionCard";

type ExerciseCardProps = {
  sessionExercise: SessionExercise;
  index: number;
  total: number;
};

export function ExerciseCard({
  sessionExercise,
  index,
  total,
}: ExerciseCardProps) {
  const { exercise, prescription, coaching } = sessionExercise;
  const showRichCoaching = coaching?.coachingTier === "gold";
  const showBasicCues = !showRichCoaching && exercise.coachingCues.length > 0;

  return (
    <motion.div
      key={sessionExercise.id}
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="space-y-6"
    >
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
            {exercise.category}
          </p>
          {coaching?.coachingTier === "gold" && (
            <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
              Gold Standard
            </span>
          )}
          {sessionExercise.foundationSlot && (
            <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-sky-300">
              Foundation Week
            </span>
          )}
        </div>
        <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
          {exercise.name}
        </h1>
      </div>

      <div className="flex aspect-video items-center justify-center rounded-3xl border border-dashed border-neutral-700 bg-neutral-900/50">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-neutral-800">
            <svg
              className="h-6 w-6 text-neutral-400"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <p className="mt-3 text-sm text-neutral-500">Video coming soon</p>
        </div>
      </div>

      {showRichCoaching && coaching && <CoachingCard coaching={coaching} />}

      {showBasicCues && (
        <div className="rounded-3xl border border-neutral-800 bg-neutral-900/40 p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            Coaching Cues
          </p>
          <ul className="mt-4 space-y-3">
            {exercise.coachingCues.map((cue, cueIndex) => (
              <li
                key={cue}
                className="flex gap-3 text-base leading-relaxed text-neutral-200"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-800 text-sm font-semibold text-neutral-400">
                  {cueIndex + 1}
                </span>
                {cue}
              </li>
            ))}
          </ul>
        </div>
      )}

      <PrescriptionCard prescription={prescription} />

      <p className="text-center text-xs text-neutral-600">
        {index + 1} of {total} · {exercise.movementPattern} ·{" "}
        {exercise.equipment.join(", ")}
      </p>
    </motion.div>
  );
}
