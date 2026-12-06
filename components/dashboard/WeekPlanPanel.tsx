"use client";

import { useMemo, useState } from "react";
import type { TrainingBlockPlan, WeekPlan, WeekPlanDay } from "../../engine/weekPlanEngine";
import { missionStatusColor } from "../../lib/sessionDisplay";
import { SESSION_PHASE_LABELS, type SessionPhase } from "../../types/sessionPhase";

type WeekPlanPanelProps = {
  block: TrainingBlockPlan;
  onClose: () => void;
};

function statusLabel(status: WeekPlanDay["status"]): string {
  switch (status) {
    case "today":
      return "Today";
    case "completed":
      return "Done";
    case "scheduled":
      return "Scheduled";
    case "projected":
      return "Projected";
    case "skipped":
      return "Skipped";
    default:
      return "Rest";
  }
}

function statusColor(status: WeekPlanDay["status"]): string {
  switch (status) {
    case "today":
      return "text-white bg-white/10 border-white/20";
    case "completed":
      return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
    case "scheduled":
      return "text-sky-300 bg-sky-500/10 border-sky-500/20";
    case "projected":
      return "text-violet-300 bg-violet-500/10 border-violet-500/20";
    case "skipped":
      return "text-amber-300 bg-amber-500/10 border-amber-500/20";
    default:
      return "text-neutral-500 bg-neutral-900 border-neutral-800";
  }
}

function dayKey(weekOffset: number, dayOfWeek: number): string {
  return `${weekOffset}-${dayOfWeek}`;
}

function WeekPlanDayCard({
  day,
  expanded,
  onToggle,
}: {
  day: WeekPlanDay;
  expanded: boolean;
  onToggle: () => void;
}) {
  const hasWorkout = day.exercises.length > 0;

  return (
    <div className={`rounded-2xl border ${statusColor(day.status)}`}>
      <button
        type="button"
        onClick={hasWorkout ? onToggle : undefined}
        disabled={!hasWorkout}
        className={`w-full p-4 text-left ${hasWorkout ? "cursor-pointer" : "cursor-default"}`}
      >
        <div className="flex items-center justify-between gap-3">
          <p className="font-semibold">{day.dayLabel}</p>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase tracking-wider">
              {statusLabel(day.status)}
            </span>
            {hasWorkout && (
              <span className="text-xs text-neutral-500">
                {expanded ? "▲" : "▼"}
              </span>
            )}
          </div>
        </div>

        {day.mission && (
          <>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <p className="text-sm font-medium">{day.mission.name}</p>
              <span
                className={`text-[10px] uppercase tracking-wider ${missionStatusColor(day.mission.status)}`}
              >
                {day.mission.status}
              </span>
            </div>
            {day.sessionFocus && (
              <p className="mt-1 text-xs text-sky-300/80">{day.sessionFocus}</p>
            )}
            {day.sessionTitle && (
              <p className="mt-1 text-xs text-neutral-400">
                {day.sessionTitle} · {day.exerciseCount} exercises ·{" "}
                {day.duration} min
              </p>
            )}
          </>
        )}

        {day.status === "rest" && !day.mission && (
          <div className="mt-2">
            <p className="text-sm text-neutral-500">Rest day</p>
            {day.recoveryHint && (
              <p className="mt-1 text-xs text-sky-300/70">{day.recoveryHint}</p>
            )}
          </div>
        )}

        {hasWorkout && !expanded && (
          <p className="mt-2 text-xs text-neutral-500">Tap to view workout</p>
        )}
      </button>

      {expanded && hasWorkout && (
        <div className="border-t border-neutral-800/60 px-4 pb-4 pt-3">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            Exercises
          </p>
          <ul className="mt-3 space-y-2">
            {day.exercises.map((exercise, index) => (
              <li
                key={exercise.id}
                className="rounded-xl bg-neutral-950/60 px-3 py-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wide text-neutral-500">
                      {exercise.sessionPhase
                        ? SESSION_PHASE_LABELS[
                            exercise.sessionPhase as SessionPhase
                          ]
                        : exercise.category}
                      {exercise.isRamp && (
                        <span className="ml-2 text-violet-300">Ramp</span>
                      )}
                      {exercise.isGold && (
                        <span className="ml-2 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                          Gold
                        </span>
                      )}
                      {exercise.isStarter && (
                        <span className="ml-2 rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-sky-300">
                          Starter
                        </span>
                      )}
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      {exercise.name}
                    </p>
                    <p className="mt-1 text-xs text-neutral-400">
                      {exercise.prescription}
                      {exercise.replacementReason && <span className="block">{exercise.replacementReason}</span>}
                      {exercise.loadReason && <span className="block">{exercise.loadReason}</span>}
                    </p>
                  </div>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-800 text-xs font-semibold text-neutral-400">
                    {index + 1}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          {day.reasons.length > 0 && (
            <ul className="mt-3 space-y-1 text-xs text-neutral-500">
              {day.reasons.map((reason) => (
                <li key={reason}>• {reason}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

function WeekSection({
  week,
  expandedWeek,
  onToggleWeek,
  expandedDay,
  onToggleDay,
}: {
  week: WeekPlan;
  expandedWeek: boolean;
  onToggleWeek: () => void;
  expandedDay: string | null;
  onToggleDay: (key: string) => void;
}) {
  const sessionCount = week.days.filter((day) => day.mission).length;

  return (
    <section className="rounded-2xl border border-neutral-800 bg-neutral-900/40">
      <button
        type="button"
        onClick={onToggleWeek}
        className="flex w-full items-center justify-between gap-3 p-4 text-left"
      >
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            Week {week.weekNumber}
            {week.isCurrentWeek && (
              <span className="ml-2 text-sky-400">Current</span>
            )}
          </p>
          <p className="mt-1 font-semibold text-white">{week.weekLabel}</p>
          <p className="mt-1 text-xs text-neutral-500">
            {sessionCount} sessions · {week.days
              .filter((d) => d.mission)
              .reduce((sum, d) => sum + d.duration, 0)}{" "}
            min total
          </p>
        </div>
        <span className="text-sm text-neutral-500">
          {expandedWeek ? "▲" : "▼"}
        </span>
      </button>

      {expandedWeek && (
        <div className="space-y-3 border-t border-neutral-800 px-4 pb-4 pt-3">
          {week.reasons.length > 0 && (
            <ul className="space-y-1 text-xs text-neutral-500">
              {week.reasons.map((reason) => (
                <li key={reason}>• {reason}</li>
              ))}
            </ul>
          )}
          {week.days.map((day) => (
            <WeekPlanDayCard
              key={day.dayOfWeek}
              day={day}
              expanded={expandedDay === dayKey(week.weekOffset, day.dayOfWeek)}
              onToggle={() => onToggleDay(dayKey(week.weekOffset, day.dayOfWeek))}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export function WeekPlanPanel({ block, onClose }: WeekPlanPanelProps) {
  const currentWeek = block.weeks.find((week) => week.isCurrentWeek);
  const [expandedWeeks, setExpandedWeeks] = useState<Set<number>>(
    () => new Set([currentWeek?.weekOffset ?? 0])
  );
  const [expandedDay, setExpandedDay] = useState<string | null>(() => {
    const today = currentWeek?.days.find((day) => day.status === "today");
    return today ? dayKey(currentWeek!.weekOffset, today.dayOfWeek) : null;
  });

  const allExpanded = expandedWeeks.size === block.weeks.length;

  const weekSummaries = useMemo(
    () =>
      block.weeks.map((week) => ({
        offset: week.weekOffset,
        missions: week.days
          .filter((day) => day.mission)
          .map((day) => day.mission!.name),
      })),
    [block.weeks]
  );

  function toggleWeek(offset: number) {
    setExpandedWeeks((current) => {
      const next = new Set(current);
      if (next.has(offset)) next.delete(offset);
      else next.add(offset);
      return next;
    });
  }

  function toggleExpandAll() {
    if (allExpanded) {
      setExpandedWeeks(new Set([currentWeek?.weekOffset ?? 0]));
      return;
    }
    setExpandedWeeks(new Set(block.weeks.map((week) => week.weekOffset)));
  }

  function toggleDay(key: string) {
    setExpandedDay((current) => (current === key ? null : key));
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 px-4 pb-6 pt-16 sm:items-center">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-neutral-800 bg-neutral-950 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              Training Block
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">
              {block.blockTitle}
            </h2>
            <p className="mt-1 text-sm text-neutral-500">
              {block.totalWeeks} weeks · {block.sessionsPerWeek} sessions / week
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-neutral-700 px-3 py-1.5 text-sm text-neutral-400 hover:text-white"
          >
            Close
          </button>
        </div>

        {block.reasons.length > 0 && (
          <ul className="mt-4 space-y-1 text-sm text-neutral-400">
            {block.reasons.map((reason) => (
              <li key={reason}>• {reason}</li>
            ))}
          </ul>
        )}

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {weekSummaries.map((summary, index) => (
            <button
              key={summary.offset}
              type="button"
              onClick={() => {
                setExpandedWeeks((current) => new Set([...current, summary.offset]));
                document
                  .getElementById(`training-week-${summary.offset}`)
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                summary.offset === (currentWeek?.weekOffset ?? 0)
                  ? "border-white/30 bg-white/10 text-white"
                  : "border-neutral-800 text-neutral-400 hover:border-neutral-600"
              }`}
            >
              W{index + 1}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={toggleExpandAll}
          className="mt-4 text-xs font-semibold text-neutral-500 transition hover:text-neutral-300"
        >
          {allExpanded ? "Collapse to current week" : "Expand all weeks"}
        </button>

        <div className="mt-4 space-y-4">
          {block.weeks.map((week) => (
            <div key={week.weekOffset} id={`training-week-${week.weekOffset}`}>
              <WeekSection
                week={week}
                expandedWeek={expandedWeeks.has(week.weekOffset)}
                onToggleWeek={() => toggleWeek(week.weekOffset)}
                expandedDay={expandedDay}
                onToggleDay={toggleDay}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
