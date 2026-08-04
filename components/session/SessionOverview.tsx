"use client";

import { motion } from "framer-motion";
import type { SessionExercise } from "../../types/sessionExercise";
import type { SessionSetLogs } from "../../types/setLog";
import { getSetCount } from "../../lib/sessionSets";
import {
  formatPrescription,
  groupExercisesByPhase,
  phaseLabel,
} from "../../lib/sessionPhases";
import { PhaseSectionHeader } from "./SessionIntroCard";

type SessionOverviewProps = {
  exercises: SessionExercise[];
  currentIndex: number;
  setLogs: SessionSetLogs;
  onSelect: (index: number) => void;
};

export function SessionOverview({
  exercises,
  currentIndex,
  setLogs,
  onSelect,
}: SessionOverviewProps) {
  const indexed = exercises.map((exercise, index) => ({ exercise, index }));
  const groups = groupExercisesByPhase(exercises);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5"
    >
      <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
        Session Overview
      </p>

      {groups.map(({ phase, exercises: phaseExercises }) => {
        const phaseItems = indexed.filter((item) =>
          phaseExercises.some((pe) => pe.id === item.exercise.id)
        );

        return (
          <div key={phase} className="space-y-3">
            <PhaseSectionHeader
              phase={phase}
              exerciseCount={phaseItems.length}
            />
            {phaseItems.map(({ exercise: sessionExercise, index }) => {
              const isActive = index === currentIndex;
              const logged = setLogs[sessionExercise.id]?.length ?? 0;
              const total = getSetCount(sessionExercise.prescription);
              const isGold = sessionExercise.coaching?.coachingTier === "gold";

              return (
                <button
                  key={sessionExercise.id}
                  type="button"
                  onClick={() => onSelect(index)}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    isActive
                      ? "border-white/20 bg-neutral-900"
                      : "border-neutral-800 bg-neutral-950/50 hover:border-neutral-700"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-wide text-neutral-500">
                        {phaseLabel(sessionExercise.sessionPhase ?? phase)}
                        {sessionExercise.rampSet && (
                          <span className="ml-2 text-violet-300">Ramp</span>
                        )}
                        {isGold && (
                          <span className="ml-2 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                            Gold
                          </span>
                        )}
                        {sessionExercise.foundationSlot && (
                          <span className="ml-2 rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-sky-300">
                            Starter
                          </span>
                        )}
                      </p>
                      <p className="mt-1 font-semibold text-white">
                        {sessionExercise.exercise.name}
                      </p>
                      {sessionExercise.selectionReason && (
                        <p className="mt-1 line-clamp-2 text-[11px] text-neutral-500">
                          {sessionExercise.selectionReason}
                        </p>
                      )}
                      <p className="mt-1 text-sm text-neutral-400">
                        {formatPrescription(sessionExercise)}
                      </p>
                      <p className="mt-1 text-xs text-neutral-500">
                        {logged}/{total} sets logged
                      </p>
                    </div>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                        isActive
                          ? "bg-white text-black"
                          : logged === total
                            ? "bg-emerald-900/50 text-emerald-400"
                            : "bg-neutral-800 text-neutral-400"
                      }`}
                    >
                      {logged === total ? "✓" : index + 1}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        );
      })}
    </motion.div>
  );
}
