import type { Prescription } from "../types/prescription";
import type { SessionPhase } from "../types/sessionPhase";
import type { ExercisePerformanceRecord } from "../types/sessionResult";
import { isDurationBlock } from "./sessionSets";

const RECOVERY_PHASES: SessionPhase[] = ["mobilize", "activate", "recovery"];

export function shouldShowLastPerformance({
  prescription,
  sessionPhase,
  performance,
  isFirstSet,
}: {
  prescription: Prescription;
  sessionPhase?: SessionPhase;
  performance?: ExercisePerformanceRecord;
  isFirstSet: boolean;
}): boolean {
  if (!isFirstSet || !performance) return false;
  if (isDurationBlock(prescription)) return false;
  if (sessionPhase && RECOVERY_PHASES.includes(sessionPhase)) return false;

  return (
    performance.lastWeight !== undefined ||
    performance.lastReps !== undefined ||
    performance.lastRPE !== undefined
  );
}

export function formatLastPerformanceLine(
  record: ExercisePerformanceRecord
): string | null {
  const parts: string[] = [];

  if (record.lastWeight !== undefined) {
    parts.push(`${record.lastWeight} kg`);
  }
  if (record.lastReps !== undefined) {
    parts.push(`× ${record.lastReps}`);
  }
  if (record.lastRPE !== undefined) {
    parts.push(`@ RPE ${record.lastRPE}`);
  }

  if (parts.length === 0) return null;

  const completed = new Date(record.lastCompletedAt);
  const now = new Date();
  const diffDays = Math.floor(
    (now.getTime() - completed.getTime()) / (1000 * 60 * 60 * 24)
  );

  let when: string;
  if (diffDays <= 0) when = "today";
  else if (diffDays === 1) when = "yesterday";
  else when = `${diffDays} days ago`;

  return `${parts.join(" ")} · ${when}`;
}

export function formatLoadProgressionNote(note?: string): string | undefined {
  if (!note?.match(/^Load (increased|reduced|maintained)/)) return undefined;
  return note;
}
