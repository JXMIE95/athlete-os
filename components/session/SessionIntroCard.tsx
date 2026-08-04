"use client";

import { motion } from "framer-motion";
import type { SessionNarrative } from "../../types/blockSession";
import type { ReadinessReport } from "../../engine/readiness";
import {
  SESSION_PHASE_LABELS,
  type SessionPhase,
} from "../../types/sessionPhase";
import { phaseHint } from "../../lib/sessionPhases";
import { ReadinessSummary } from "./ReadinessSummary";

type SessionIntroCardProps = {
  sessionIntro?: string;
  sessionNarrative?: SessionNarrative;
  prepFocus?: string;
  coachReasons?: string[];
  readiness?: ReadinessReport;
  onDismiss?: () => void;
};

export function SessionIntroCard({
  sessionIntro,
  sessionNarrative,
  prepFocus,
  coachReasons = [],
  readiness,
  onDismiss,
}: SessionIntroCardProps) {
  if (
    !sessionIntro &&
    !prepFocus &&
    !sessionNarrative &&
    coachReasons.length === 0 &&
    !readiness
  ) {
    return null;
  }

  const headline = sessionNarrative?.headline ?? sessionIntro;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-5"
    >
      <p className="label">Session plan</p>
      {headline && (
        <p className="mt-3 text-sm leading-relaxed text-neutral-300">{headline}</p>
      )}
      {sessionNarrative?.goalNote && (
        <p className="mt-3 text-sm text-neutral-400">{sessionNarrative.goalNote}</p>
      )}
      {prepFocus && (
        <p className="mt-3 card-inset text-sm text-neutral-300">
          Prep: {prepFocus}
        </p>
      )}
      {coachReasons.length > 0 && (
        <p className="mt-3 text-xs leading-relaxed text-neutral-500">
          {coachReasons[0]}
        </p>
      )}
      {readiness && <ReadinessSummary readiness={readiness} />}
      {onDismiss && (
        <button type="button" onClick={onDismiss} className="btn-primary mt-5">
          Begin
        </button>
      )}
    </motion.div>
  );
}

export function PhaseSectionHeader({
  phase,
  exerciseCount,
}: {
  phase: SessionPhase;
  exerciseCount: number;
}) {
  return (
    <div className="pt-2">
      <p className="label">{SESSION_PHASE_LABELS[phase]}</p>
      <p className="mt-1 text-xs text-neutral-600">
        {phaseHint(phase)} · {exerciseCount} exercise
        {exerciseCount === 1 ? "" : "s"}
      </p>
    </div>
  );
}
