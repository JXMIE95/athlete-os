"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { Exercise } from "../../types/exercise";
import type { ExerciseSwapKind, ExerciseSwapOption } from "../../engine/exerciseSwap";

type ExerciseSwapModalProps = {
  kind: ExerciseSwapKind;
  exercise: Exercise;
  options: ExerciseSwapOption[];
  onSelect: (alternative: Exercise) => void;
  onClose: () => void;
};

const COPY: Record<
  ExerciseSwapKind,
  { eyebrow: string; title: string; description: string }
> = {
  progression: {
    eyebrow: "Progress",
    title: "Step up the challenge",
    description:
      "Choose a harder variation that keeps the same movement pattern and training intent.",
  },
  regression: {
    eyebrow: "Regress",
    title: "Make it easier",
    description:
      "Choose an easier variation if today's dose feels too heavy or painful.",
  },
  dislike: {
    eyebrow: "Swap",
    title: "I don't like this exercise",
    description:
      "Pick an alternative that trains the same intentions with different equipment or feel.",
  },
};

export function ExerciseSwapModal({
  kind,
  exercise,
  options,
  onSelect,
  onClose,
}: ExerciseSwapModalProps) {
  const copy = COPY[kind];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 sm:items-center"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ type: "spring", damping: 28, stiffness: 320 }}
          className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-neutral-800 bg-neutral-900 p-6"
          onClick={(event) => event.stopPropagation()}
        >
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            {copy.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold">{copy.title}</h2>
          <p className="mt-2 text-sm text-neutral-400">
            Replacing <span className="text-white">{exercise.name}</span>.{" "}
            {copy.description}
          </p>

          <div className="mt-6 space-y-2">
            <p className="text-xs uppercase tracking-[0.15em] text-neutral-500">
              Options
            </p>
            {options.length === 0 ? (
              <p className="rounded-2xl bg-neutral-950 px-4 py-3 text-sm text-neutral-400">
                No swap options available with your equipment and constraints.
                Try regressing or editing your check-in.
              </p>
            ) : (
              options.map((option) => (
                <button
                  key={option.exercise.id}
                  type="button"
                  onClick={() => onSelect(option.exercise)}
                  className="flex w-full items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-950 px-4 py-3 text-left transition hover:border-neutral-600"
                >
                  <div>
                    <p className="font-medium text-white">{option.label}</p>
                    <p className="mt-1 text-xs text-neutral-500">
                      {option.hint}
                    </p>
                  </div>
                  <span className="text-sm text-neutral-400">Use →</span>
                </button>
              ))
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="mt-6 w-full rounded-2xl border border-neutral-700 px-4 py-3 text-sm font-medium text-neutral-300 transition hover:border-neutral-500 hover:text-white"
          >
            Keep current exercise
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
