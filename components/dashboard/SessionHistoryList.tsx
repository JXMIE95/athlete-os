"use client";

import { useState } from "react";
import type { CompletedSessionResult } from "../../types/sessionResult";
import { formatSessionDate } from "../../lib/sessionDisplay";

type SessionHistoryListProps = {
  sessions: CompletedSessionResult[];
  limit?: number;
};

export function SessionHistoryList({
  sessions,
  limit = 8,
}: SessionHistoryListProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const visible = sessions.slice(0, limit);

  if (visible.length === 0) {
    return (
      <p className="text-sm text-neutral-500">
        No completed sessions yet. Finish your first workout to start building
        history.
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {visible.map((session) => {
        const expanded = expandedId === session.id;
        const isRecovery = session.session.isRecoverySession === true;

        return (
          <div
            key={session.id}
            className="rounded-xl border border-neutral-800 bg-neutral-950"
          >
            <button
              type="button"
              onClick={() =>
                setExpandedId((current) =>
                  current === session.id ? null : session.id
                )
              }
              className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-white">
                  {session.objectiveName}
                </p>
                <p className="mt-0.5 text-xs text-neutral-500">
                  {formatSessionDate(session.completedAt)}
                  {isRecovery ? " · Recovery" : ""}
                  {" · "}
                  {session.summary.completedSets}/{session.summary.totalSets}{" "}
                  sets
                  {session.summary.averageRPE !== undefined
                    ? ` · avg RPE ${session.summary.averageRPE}`
                    : ""}
                </p>
              </div>
              <span className="shrink-0 text-xs text-neutral-600">
                {expanded ? "▲" : "▼"}
              </span>
            </button>

            {expanded && (
              <div className="border-t border-neutral-800 px-4 pb-4 pt-3">
                <p className="text-xs uppercase tracking-[0.15em] text-neutral-500">
                  {session.session.title}
                </p>
                <ul className="mt-3 space-y-2">
                  {session.session.exercises.map((item, index) => {
                    const logs = session.setLogs[item.id] ?? [];
                    const lastLog = logs[logs.length - 1];

                    return (
                      <li
                        key={item.id}
                        className="rounded-lg bg-neutral-900/60 px-3 py-2.5"
                      >
                        <p className="text-sm text-neutral-200">
                          {index + 1}. {item.exercise.name}
                        </p>
                        <p className="mt-0.5 text-xs text-neutral-500">
                          {logs.length > 0
                            ? [
                                lastLog.actualWeight !== undefined
                                  ? `${lastLog.actualWeight} kg`
                                  : null,
                                lastLog.actualReps !== undefined
                                  ? `× ${lastLog.actualReps}`
                                  : null,
                                lastLog.actualRPE !== undefined
                                  ? `@ RPE ${lastLog.actualRPE}`
                                  : null,
                                `${logs.length} set${logs.length === 1 ? "" : "s"} logged`,
                              ]
                                .filter(Boolean)
                                .join(" ")
                            : "No sets logged"}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
