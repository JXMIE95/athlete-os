import { WEEKLY_OBJECTIVES } from "../data/objectives";
import { DEFAULT_TRAINING_DAYS } from "../types/competition";
import { DEFAULT_ATHLETE } from "../data/athlete";
import type { Athlete } from "../types/athlete";
import type { AthleteProgress } from "../types/athleteProgress";
import type { CompletedSessionResult } from "../types/sessionResult";
import type { TrainingSession } from "../types/session";
import type { SessionSetLogs } from "../types/setLog";
import type { AthleteState } from "../types/state";
import type { BlueprintId } from "../types/movement";
import { TODAY_STATE } from "../data/state";
import { ensureWeeklyObjectives } from "../engine/objectivePlanner";
import {
  buildCompletedSessionResult,
  processSessionCompletion,
  type SessionCompletionOutcome,
} from "../engine/sessionResults";
import {
  fetchAthlete,
  fetchAthleteProgress,
  getCurrentUserId,
  saveCompletedSession,
  upsertAthlete,
  upsertAthleteProgress,
  deleteAthlete,
} from "./supabase/athleteRepository";

const PROGRESS_KEY = "athlete-progress";
const ATHLETE_KEY = "athlete-profile";

let storageOwner: string | null = null;
function scopedKey(key: string): string { return `${key}:${storageOwner ?? 'guest'}`; }
function selectStorageOwner(userId: string | null): void {
  if (storageOwner !== userId) { athleteCache = null; progressCache = null; storageOwner = userId; }
}

async function assertCurrentOwner(expectedOwner: string | null): Promise<void> {
  const currentOwner = await getCurrentUserId();
  if (currentOwner !== expectedOwner || storageOwner !== expectedOwner) {
    throw new Error("Account changed while loading or saving athlete data");
  }
}

let athleteCache: Athlete | null = null;
let progressCache: AthleteProgress | null = null;

export function normalizeAthlete(athlete: Athlete): Athlete {
  if (athlete.trainingDays?.length) return athlete;
  const days = DEFAULT_TRAINING_DAYS[athlete.availableDays] ?? [1, 3, 5];
  return { ...athlete, trainingDays: days };
}

export function createInitialProgress(athlete?: Athlete): AthleteProgress {
  const progress: AthleteProgress = {
    objectives: WEEKLY_OBJECTIVES.map((objective) => ({ ...objective })),
    trainingDebt: [],
    sessionHistory: [],
    exercisePerformance: {},
  };

  if (athlete?.goals?.length) {
    return ensureWeeklyObjectives(progress, athlete).progress;
  }

  return progress;
}

export async function alignProgressWithAthlete(
  athlete: Athlete,
  progress?: AthleteProgress,
  now = new Date()
): Promise<{ progress: AthleteProgress; reasons: string[]; changed: boolean }> {
  const base = progress ?? (await loadAthleteProgress());
  return ensureWeeklyObjectives(base, athlete, now);
}

function loadAthleteFromLocalStorage(): Athlete | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(scopedKey(ATHLETE_KEY));
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Athlete;
  } catch {
    return null;
  }
}

function loadProgressFromLocalStorage(): AthleteProgress | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(scopedKey(PROGRESS_KEY));
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AthleteProgress;
  } catch {
    return null;
  }
}

function saveAthleteToLocalStorage(athlete: Athlete): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(scopedKey(ATHLETE_KEY), JSON.stringify(athlete));
  athleteCache = athlete;
}

function saveProgressToLocalStorage(progress: AthleteProgress): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(scopedKey(PROGRESS_KEY), JSON.stringify(progress));
  progressCache = progress;
}

export async function loadAthlete(): Promise<Athlete | null> {
  const userId = await getCurrentUserId();
  selectStorageOwner(userId);
  if (!userId) {
    athleteCache = loadAthleteFromLocalStorage();
    return athleteCache;
  }

  const remote = await fetchAthlete(userId);
  await assertCurrentOwner(userId);
  if (remote) {
    athleteCache = normalizeAthlete(remote);
    saveAthleteToLocalStorage(athleteCache);
    return athleteCache;
  }

  athleteCache = null;
  return null;
}

export async function saveAthlete(athlete: Athlete): Promise<void> {
  const userId = await getCurrentUserId();
  selectStorageOwner(userId);
  if (userId) {
    await upsertAthlete(userId, athlete);
    await assertCurrentOwner(userId);
  }
  saveAthleteToLocalStorage(athlete);
  if (!userId) return;

  // Loading progress initializes a missing row. Never rewrite an existing
  // snapshot solely because the profile was edited.
  await loadAthleteProgress();
  await assertCurrentOwner(userId);
}

export async function loadAthleteProgress(): Promise<AthleteProgress> {
  const userId = await getCurrentUserId();
  selectStorageOwner(userId);
  if (!userId) {
    progressCache = loadProgressFromLocalStorage() ?? createInitialProgress();
    return progressCache;
  }

  const remote = await fetchAthleteProgress(userId);
  await assertCurrentOwner(userId);
  if (remote) {
    progressCache = remote;
    saveProgressToLocalStorage(remote);
    return remote;
  }

  const initial = createInitialProgress();
  await upsertAthleteProgress(userId, initial);
  await assertCurrentOwner(userId);
  saveProgressToLocalStorage(initial);
  return initial;
}

export async function saveAthleteProgress(
  progress: AthleteProgress
): Promise<void> {
  const userId = await getCurrentUserId();
  selectStorageOwner(userId);
  if (userId) {
    await upsertAthleteProgress(userId, progress);
    await assertCurrentOwner(userId);
  }
  saveProgressToLocalStorage(progress);
}

export async function completeSession({
  session,
  objectiveId,
  objectiveName,
  setLogs,
  athlete,
  state,
  blueprintId,
  resultId,
  readinessStatus,
}: {
  session: TrainingSession;
  objectiveId: string;
  objectiveName: string;
  setLogs: SessionSetLogs;
  athlete?: Athlete;
  state?: AthleteState;
  blueprintId?: BlueprintId;
  resultId?: string;
  readinessStatus?: CompletedSessionResult['readinessStatus'];
}): Promise<SessionCompletionOutcome> {
  const completionOwner = await getCurrentUserId();
  const progress = await loadAthleteProgress();
  const resolvedAthlete =
    athlete ?? (await loadAthlete()) ?? getAthleteOrDefault();
  const resolvedState = state ?? TODAY_STATE;

  const result: CompletedSessionResult = { ...buildCompletedSessionResult({
    session,
    objectiveId,
    objectiveName,
    setLogs,
  }), ...(resultId ? { id: resultId } : {}), readinessStatus };

  const outcome = processSessionCompletion(progress, result, {
    athlete: resolvedAthlete,
    state: resolvedState,
    blueprintId: blueprintId ?? progress.adaptation?.blueprintId ?? "strength",
  });
  const userId = await getCurrentUserId();
  if (userId !== completionOwner) throw new Error('Account changed during session completion');
  selectStorageOwner(userId);
  if (userId) {
    const persistedResult = outcome.progress.sessionHistory.find(entry => entry.id === result.id) ?? result;
    const saved = await saveCompletedSession(persistedResult, outcome.progress, progress);
    await assertCurrentOwner(userId);
    if (!saved) {
      return { progress: await loadAthleteProgress(), messages: ["Session already saved."] };
    }
  }
  saveProgressToLocalStorage(outcome.progress);

  return outcome;
}

export async function isOnboardingComplete(): Promise<boolean> {
  const athlete = await loadAthlete();
  return athlete !== null;
}

export function getAthleteOrDefault(): Athlete {
  const raw = athleteCache ?? loadAthleteFromLocalStorage() ?? DEFAULT_ATHLETE;
  return normalizeAthlete(raw);
}

export function getCachedAthlete(): Athlete | null {
  return athleteCache ?? loadAthleteFromLocalStorage();
}

export function getCachedProgress(): AthleteProgress {
  return progressCache ?? loadProgressFromLocalStorage() ?? createInitialProgress();
}

async function resetProgressForOwner(userId: string | null): Promise<void> {
  await assertCurrentOwner(userId);
  const initial = createInitialProgress();
  if (userId) {
    await upsertAthleteProgress(userId, initial);
    await assertCurrentOwner(userId);
  }
  saveProgressToLocalStorage(initial);
}

export async function resetAthleteProgress(): Promise<void> {
  const userId = await getCurrentUserId();
  selectStorageOwner(userId);
  await resetProgressForOwner(userId);
}

export async function getLastSessionResult(): Promise<
  CompletedSessionResult | undefined
> {
  const progress = await loadAthleteProgress();
  return progress.sessionHistory[0];
}

export function clearAthleteProfile(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(scopedKey(ATHLETE_KEY));
  athleteCache = null;
}

export async function resetAllAthleteData(): Promise<void> {
  const userId = await getCurrentUserId();
  selectStorageOwner(userId);
  await resetProgressForOwner(userId);
  await assertCurrentOwner(userId);
  clearAthleteProfile();
}

/** Clear profile + progress (local + cloud) and return to onboarding */
export async function restartOnboarding(): Promise<void> {
  const userId = await getCurrentUserId();
  selectStorageOwner(userId);
  clearAthleteProfile();
  progressCache = createInitialProgress();

  if (typeof window !== "undefined") {
    localStorage.removeItem(scopedKey(PROGRESS_KEY));
  }

  if (userId) {
    await deleteAthlete(userId);
    await upsertAthleteProgress(userId, createInitialProgress());
  }
}

export async function signOut(): Promise<void> {
  const { createClient } = await import("./supabase/client");
  const supabase = createClient();
  selectStorageOwner(await getCurrentUserId());
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
  clearAthleteProfile();
  progressCache = null;
  if (typeof window !== "undefined") {
    localStorage.removeItem(scopedKey(PROGRESS_KEY));
    for (const key of ["athlete-check-in", "athlete-session", "athlete-decision", "athlete-set-logs", "athlete-result-id", "athlete-workout-check-in"]) sessionStorage.removeItem(key);
  }
  selectStorageOwner(null);
}
