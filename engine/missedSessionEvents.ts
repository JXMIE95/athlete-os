import type { AthleteProgress } from "../types/athleteProgress";
import type { MissedSessionRecord } from "../types/trainingDebt";
import { missionCompletionRate } from "./sessionProgressUpdates";

const DAY = 86_400_000;
const key = (event: MissedSessionRecord) => event.objectiveId + ":" + event.missedAt;

/** Only a previously saved dated assignment establishes an actual missed session.
 * Do not reconstruct missed missions from hypothetical previews or rest days.
 */
export function recordMissedScheduledSessions(progress: AthleteProgress, now: Date): AthleteProgress {
  const schedule = progress.weekSchedule;
  if (!schedule) return progress;
  const start = new Date(schedule.weekStart);
  if (!Number.isFinite(start.getTime()) || start > now) return progress;
  const events = [...(progress.missedSessions ?? [])];
  const recorded = new Set(events.map(key));
  let debt = progress.trainingDebt;
  const history = progress.sessionHistory.filter(entry => {
    const at = Date.parse(entry.completedAt);
    return Number.isFinite(at) && at <= now.getTime() && !entry.session.isRecoverySession && entry.objectiveId !== "recovery-movement";
  });
  let changed = false;
  for (const assignment of schedule.assignments) {
    if (!Number.isInteger(assignment.dayOfWeek) || assignment.dayOfWeek < 0 || assignment.dayOfWeek > 6) continue;
    const day = new Date(start);
    day.setDate(day.getDate() + assignment.dayOfWeek);
    const end = new Date(day);
    end.setDate(end.getDate() + 1);
    if (end > now || now.getTime() - end.getTime() > 14 * DAY) continue;
    // A different mission or partial attempt still counts as having trained.
    if (history.some(entry => Date.parse(entry.completedAt) >= day.getTime() && Date.parse(entry.completedAt) < end.getTime())) continue;
    const objective = progress.objectives.find(o => o.id === assignment.objectiveId);
    if (!objective || objective.status === "dropped") continue;
    const event: MissedSessionRecord = { objectiveId: objective.id, objectiveIntent: objective.intent,
      objectiveName: objective.name, missedAt: end.toISOString(), reason: "Scheduled training day elapsed without a training attempt" };
    const id = key(event);
    if (recorded.has(id)) continue;
    recorded.add(id);
    events.push(event);
    changed = true;
    if (!objective.canCarryForward || objective.status === "completed" || history.some(entry => entry.objectiveId === objective.id &&
        Date.parse(entry.completedAt) >= end.getTime() && missionCompletionRate(entry) >= 0.7)) continue;
    const existing = debt.find(d => !d.resolved && d.objectiveId === objective.id && d.reason === "missed_session");
    debt = existing ? debt.map(d => d.id === existing.id ? { ...d, amount: Math.min(100, d.amount + 1) } : d)
      : [...debt, { id: "missed-" + id, objectiveId: objective.id, amount: 1, priority: objective.priority,
        createdWeek: Math.floor(end.getTime() / (7 * DAY)), reason: "missed_session", resolved: false }];
  }
  return changed ? { ...progress, missedSessions: events.sort((a,b) => Date.parse(b.missedAt) - Date.parse(a.missedAt)).slice(0, 100), trainingDebt: debt } : progress;
}

/** Recent unresolved missed exposure can inform quality/movement priority.
 * Successful later work repays that exposure; historic misses must not
 * increase debt forever.
 */
export function activeMissedSessions(progress: Pick<AthleteProgress, "missedSessions" | "sessionHistory">, now: Date): MissedSessionRecord[] {
  return (progress.missedSessions ?? []).filter(event => {
    const at = Date.parse(event.missedAt);
    return Number.isFinite(at) && at <= now.getTime() && now.getTime() - at <= 7 * DAY &&
      !progress.sessionHistory.some(entry => entry.objectiveId === event.objectiveId && !entry.session.isRecoverySession &&
        Date.parse(entry.completedAt) >= at && Date.parse(entry.completedAt) <= now.getTime() && missionCompletionRate(entry) >= 0.7);
  });
}

/** FM-032: one lighter return session, not a permanent penalty. */
export function returningAfterMissedSession(events: MissedSessionRecord[], history: AthleteProgress["sessionHistory"], now: Date): boolean {
  const lastAttempt = Math.max(0, ...history.filter(entry => !entry.session.isRecoverySession && entry.objectiveId !== "recovery-movement")
    .map(entry => Date.parse(entry.completedAt)).filter(at => Number.isFinite(at) && at <= now.getTime()));
  return events.some(event => {
    const at = Date.parse(event.missedAt);
    return Number.isFinite(at) && at > lastAttempt && at <= now.getTime() && now.getTime() - at <= 7 * DAY;
  });
}
