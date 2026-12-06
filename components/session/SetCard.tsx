"use client";

import { motion } from "framer-motion";
import type { SessionExercise } from "../../types/sessionExercise";
import type { SetLog } from "../../types/setLog";
import type { ExercisePerformanceRecord } from "../../types/sessionResult";
import { getSetCount, isDurationBlock } from "../../lib/sessionSets";
import { shouldShowLastPerformance } from "../../lib/formatLastPerformance";
import { phaseLabel } from "../../lib/sessionPhases";
import { CoachingCard } from "./CoachingCard";
import { LastPerformanceHint } from "./LastPerformanceHint";
import { CoachExerciseNotes } from "./CoachExerciseNotes";
import { ExerciseTrendHint } from "./ExerciseTrendHint";
import { ExerciseVideo } from "./ExerciseVideo";
import { SetLogForm } from "./SetLogForm";
import { getExerciseTrend } from "../../lib/exerciseHistory";
import type { CompletedSessionResult } from "../../types/sessionResult";

type SetCardProps = {
  sessionExercise: SessionExercise;
  setIndex: number;
  exerciseIndex: number;
  exerciseTotal: number;
  completedSets: SetLog[];
  lastPerformance?: ExercisePerformanceRecord;
  sessionHistory?: CompletedSessionResult[];
  isFinal?: boolean;
  onLogSet: (log: SetLog) => void;
};

export function SetCard({
  sessionExercise,
  setIndex,
  exerciseIndex,
  exerciseTotal,
  completedSets,
  lastPerformance,
  sessionHistory = [],
  isFinal = false,
  onLogSet,
}: SetCardProps) {
  const { exercise, prescription, coaching, sessionPhase, rampSet } =
    sessionExercise;
  const totalSets = getSetCount(prescription);
  const setNumber = setIndex + 1;
  const durationBlock = isDurationBlock(prescription);
  const isFirstSet = setIndex === 0;
  const showRichCoaching = isFirstSet && coaching?.coachingTier === "gold";
  const cue =
    !showRichCoaching && exercise.coachingCues.length > 0
      ? exercise.coachingCues[setIndex % exercise.coachingCues.length]
      : undefined;
  const showLastPerformance = shouldShowLastPerformance({
    prescription,
    sessionPhase,
    performance: lastPerformance,
    isFirstSet,
  });
  const exerciseTrend = isFirstSet
    ? getExerciseTrend(exercise.id, sessionHistory, 3)
    : [];

  return (
    <motion.div
      key={`${sessionExercise.id}-set-${setIndex}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="space-y-5"
    >
      <div>
        <p className="label">
          {sessionPhase ? phaseLabel(sessionPhase) : exercise.category}
          {rampSet ? " · ramp" : ""} · {exerciseIndex + 1}/{exerciseTotal}
        </p>
        <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight">
          {exercise.name}
        </h1>
        <p className="mt-1 text-sm text-neutral-400">
          {durationBlock
            ? `Block · ${prescription.duration}`
            : `Set ${setNumber} of ${totalSets}`}
        </p>
      </div>

      {isFirstSet && <ExerciseVideo exercise={exercise} />}

      {showRichCoaching && coaching && <CoachingCard coaching={coaching} />}

      {isFirstSet && exerciseTrend.length >= 2 && (
        <ExerciseTrendHint entries={exerciseTrend} />
      )}

      {showLastPerformance && lastPerformance && (
        <LastPerformanceHint
          performance={lastPerformance}
          progressionNotes={prescription.progressionNotes}
        />
      )}

      {isFirstSet && (
        <CoachExerciseNotes
          selectionReason={sessionExercise.selectionReason}
          progressionNotes={prescription.progressionNotes}
          coachNotes={prescription.notes}
        />
      )}

      <div className="card p-4">
        <p className="label">Target</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {durationBlock ? (
            <><span className="pill text-sm">{prescription.duration}</span>{prescription.targetRPE !== undefined && <span className="pill text-sm">RPE {prescription.targetRPE}</span>}</>
          ) : (
            <>
              {prescription.duration && <span className="pill text-sm">{prescription.duration} per set</span>}
              {prescription.reps && (
                <span className="pill text-sm">{prescription.reps}{/^\\d+(?:[-–]\\d+)?$/.test(prescription.reps) ? " reps" : ""}</span>
              )}
              {prescription.targetWeight !== undefined && (
                <span className="pill text-sm">
                  {prescription.targetWeight} kg
                </span>
              )}
              {prescription.targetRPE !== undefined && (
                <span className="pill text-sm">RPE {prescription.targetRPE}</span>
              )}
              {prescription.tempo && (
                <span className="pill text-sm">{prescription.tempo}</span>
              )}
            </>
          )}
        </div>
        {prescription.rest && !durationBlock && setNumber < totalSets && (
          <p className="mt-3 text-xs text-neutral-500">
            Rest: {prescription.rest}
          </p>
        )}
        {cue && (
          <p className="mt-3 text-sm leading-relaxed text-neutral-400">{cue}</p>
        )}
      </div>

      {completedSets.some(log => log.movementIssues?.includes("pain_free")) && (
        <div role="alert" className="rounded-xl border border-amber-500/40 p-3 text-sm text-amber-300">
          Pain was reported on an earlier set. Do not continue through sharp, worsening or persistent pain. Mark remaining sets missed if you need to stop this exercise.
        </div>
      )}

      <SetLogForm key={`${sessionExercise.id}-${setNumber}`}
        setNumber={setNumber}
        initialLog={completedSets.find(log => log.setNumber === setNumber)}
        prescription={prescription}
        isFinal={isFinal}
        onLog={onLogSet}
      />
    </motion.div>
  );
}
