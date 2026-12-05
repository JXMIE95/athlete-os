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
  const raw = localStorage.getItem(ATHLETE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Athlete;
  } catch {
    return null;
  }
}

function loadProgressFromLocalStorage(): AthleteProgress | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(PROGRESS_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AthleteProgress;
  } catch {
    return null;
  }
}

function saveAthleteToLocalStorage(athlete: Athlete): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(ATHLETE_KEY, JSON.stringify(athlete));
  athleteCache = athlete;
}

function saveProgressToLocalStorage(progress: AthleteProgress): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  progressCache = progress;
}

async function migrateLocalStorageToSupabase(userId: string): Promise<void> {
  const localAthlete = loadAthleteFromLocalStorage();
  const localProgress = loadProgressFromLocalStorage();

  if (localAthlete) {
    const remoteAthlete = await fetchAthlete(userId);
    if (!remoteAthlete) {
      await upsertAthlete(userId, localAthlete);
    }
  }

  if (localProgress) {
    const remoteProgress = await fetchAthleteProgress(userId);
    if (!remoteProgress) {
      await upsertAthleteProgress(userId, localProgress);
    }
  }
}

export async function loadAthlete(): Promise<Athlete | null> {
  const userId = await getCurrentUserId();
  if (!userId) {
    athleteCache = loadAthleteFromLocalStorage();
    return athleteCache;
  }

  await migrateLocalStorageToSupabase(userId);

  const remote = await fetchAthlete(userId);
  if (remote) {
    athleteCache = normalizeAthlete(remote);
    saveAthleteToLocalStorage(athleteCache);
    return athleteCache;
  }

  athleteCache = loadAthleteFromLocalStorage();
  return athleteCache ? normalizeAthlete(athleteCache) : null;
}

export async function saveAthlete(athlete: Athlete): Promise<void> {
  saveAthleteToLocalStorage(athlete);

  const userId = await getCurrentUserId();
  if (!userId) return;

  await upsertAthlete(userId, athlete);

  const progress = await loadAthleteProgress();
  if (progress.sessionHistory.length === 0 && progress.objectives.every(
    (objective) => objective.status === "pending"
  )) {
    await upsertAthleteProgress(userId, progress);
  }
}

export async function loadAthleteProgress(): Promise<AthleteProgress> {
  const userId = await getCurrentUserId();
  if (!userId) {
    progressCache = loadProgressFromLocalStorage() ?? createInitialProgress();
    return progressCache;
  }

  await migrateLocalStorageToSupabase(userId);

  const remote = await fetchAthleteProgress(userId);
  if (remote) {
    progressCache = remote;
    saveProgressToLocalStorage(remote);
    return remote;
  }

  const initial = createInitialProgress();
  progressCache = initial;
  await upsertAthleteProgress(userId, initial);
  saveProgressToLocalStorage(initial);
  return initial;
}

export async function saveAthleteProgress(
  progress: AthleteProgress
): Promise<void> {
  saveProgressToLocalStorage(progress);

  const userId = await getCurrentUserId();
  if (!userId) return;

  await upsertAthleteProgress(userId, progress);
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
  if (userId) {
    const persistedResult = outcome.progress.sessionHistory.find(entry => entry.id === result.id) ?? result;
    const saved = await saveCompletedSession(persistedResult, outcome.progress, progress);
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

export async function resetAthleteProgress(): Promise<void> {
  if (typeof window !== "undefined") {
    localStorage.removeItem(PROGRESS_KEY);
  }
  progressCache = createInitialProgress();

  const userId = await getCurrentUserId();
  if (userId) {
    await upsertAthleteProgress(userId, progressCache);
  }
}

export async function getLastSessionResult(): Promise<
  CompletedSessionResult | undefined
> {
  const progress = await loadAthleteProgress();
  return progress.sessionHistory[0];
}

export function clearAthleteProfile(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ATHLETE_KEY);
  athleteCache = null;
}

export async function resetAllAthleteData(): Promise<void> {
  clearAthleteProfile();
  await resetAthleteProgress();
}

/** Clear profile + progress (local + cloud) and return to onboarding */
export async function restartOnboarding(): Promise<void> {
  clearAthleteProfile();
  progressCache = createInitialProgress();

  if (typeof window !== "undefined") {
    localStorage.removeItem(PROGRESS_KEY);
  }

  const userId = await getCurrentUserId();
  if (userId) {
    await deleteAthlete(userId);
    await upsertAthleteProgress(userId, createInitialProgress());
  }
}

export async function signOut(): Promise<void> {
  const { createClient } = await import("./supabase/client");
  const supabase = createClient();
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
  clearAthleteProfile();
  progressCache = null;
  if (typeof window !== "undefined") {
    localStorage.removeItem(PROGRESS_KEY);
    for (const key of ["athlete-check-in", "athlete-session", "athlete-decision", "athlete-set-logs", "athlete-result-id"]) sessionStorage.removeItem(key);
  }
}
