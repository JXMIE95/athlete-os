"use client";

import { useCallback, useEffect, useState } from "react";
import type { AthleteState, PainArea, PainStatus } from "../types/state";
import type { TrainingSession } from "../types/session";
import type { CoachDecision } from "../engine/decisionEngine";
import type { SessionSetLogs } from "../types/setLog";
import type { AthleteProgress } from "../types/athleteProgress";
import type { Athlete } from "../types/athlete";
import { TODAY_STATE } from "../data/state";
import {
  createInitialProgress,
  getCachedProgress,
  loadAthlete,
  loadAthleteProgress,
  saveAthlete,
  saveAthleteProgress,
} from "./athleteStore";
import { createClient } from "./supabase/client";
import type { User } from "@supabase/supabase-js";

const CHECK_IN_KEY = "athlete-check-in";
const SESSION_KEY = "athlete-session";
const DECISION_KEY = "athlete-decision";
const SET_LOGS_KEY = "athlete-set-logs";
const WORKOUT_STATE_KEY = "athlete-workout-check-in";

export type StoredWorkout = {
  session: TrainingSession;
  decision: CoachDecision;
  state?: AthleteState;
};

export function createDefaultPainState(): Record<PainArea, PainStatus> {
  return {
    shoulder: { hasPain: false, severity: 0 },
    hip: { hasPain: false, severity: 0 },
    upperBack: { hasPain: false, severity: 0 },
    lowerBack: { hasPain: false, severity: 0 },
    neck: { hasPain: false, severity: 0 },
    knee: { hasPain: false, severity: 0 },
    ankle: { hasPain: false, severity: 0 },
  };
}

export function saveCheckIn(state: AthleteState): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(CHECK_IN_KEY, JSON.stringify(state));
}

export function loadCheckIn(): AthleteState | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(CHECK_IN_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AthleteState;
  } catch {
    return null;
  }
}

export function saveWorkout(workout: StoredWorkout): void {
  if (typeof window === "undefined") return;
  clearSetLogs();
  sessionStorage.removeItem('athlete-result-id');
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(workout.session));
  sessionStorage.setItem(DECISION_KEY, JSON.stringify(workout.decision));
  const state = workout.state ?? loadCheckIn();
  if (state) sessionStorage.setItem(WORKOUT_STATE_KEY, JSON.stringify(state));
  else sessionStorage.removeItem(WORKOUT_STATE_KEY);
}

export function loadWorkout(): StoredWorkout | null {
  if (typeof window === "undefined") return null;
  const sessionRaw = sessionStorage.getItem(SESSION_KEY);
  const decisionRaw = sessionStorage.getItem(DECISION_KEY);
  if (!sessionRaw || !decisionRaw) return null;

  try {
    return {
      session: JSON.parse(sessionRaw) as TrainingSession,
      decision: JSON.parse(decisionRaw) as CoachDecision,
      state: loadWorkoutCheckIn(),
    };
  } catch {
    return null;
  }
}

function loadWorkoutCheckIn(): AthleteState | undefined {
  const raw = sessionStorage.getItem(WORKOUT_STATE_KEY);
  if (!raw) return undefined;
  try { return JSON.parse(raw) as AthleteState; }
  catch { return undefined; }
}

export function clearWorkout(): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(DECISION_KEY);
  sessionStorage.removeItem(WORKOUT_STATE_KEY);
  sessionStorage.removeItem('athlete-result-id');
}

export function updateStoredSession(session: TrainingSession): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function saveSetLogs(logs: SessionSetLogs): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(SET_LOGS_KEY, JSON.stringify(logs));
}

export function loadSetLogs(): SessionSetLogs {
  if (typeof window === "undefined") return {};
  const raw = sessionStorage.getItem(SET_LOGS_KEY);
  if (!raw) return {};
  try {
    return JSON.parse(raw) as SessionSetLogs;
  } catch {
    return {};
  }
}

export function clearSetLogs(): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(SET_LOGS_KEY);
}

/** Clear in-progress session, check-in, and set logs */
export function clearSessionDrafts(): void {
  clearWorkout();
  clearSetLogs();
  if (typeof window !== "undefined") {
    sessionStorage.removeItem(CHECK_IN_KEY);
  }
}

export function useCheckInState() {
  const [state, setState] = useState<AthleteState>(TODAY_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = loadCheckIn();
    if (stored) setState(stored);
    setHydrated(true);
  }, []);

  const updateState = useCallback((next: AthleteState) => {
    setState(next);
    saveCheckIn(next);
  }, []);

  return { state, setState: updateState, hydrated };
}

export function useAthleteProgress() {
  const [progress, setProgress] = useState<AthleteProgress>(createInitialProgress);
  const [hydrated, setHydrated] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    loadAthleteProgress()
      .then((next) => {
        if (!cancelled) { setProgress(next); setHydrated(true); }
      })
      .catch((error: unknown) => {
        if (!cancelled) setLoadError(true);
        console.error('Unable to hydrate athlete data', error);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const refreshProgress = useCallback(async () => {
    const next = await loadAthleteProgress();
    setProgress(next);
  }, []);

  const updateProgress = useCallback(async (next: AthleteProgress) => {
    await saveAthleteProgress(next);
    setProgress(next);
  }, []);

  return { progress, hydrated, loadError, refreshProgress, updateProgress };
}

export function useAthlete() {
  const [athlete, setAthlete] = useState<Athlete | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    loadAthlete()
      .then((next) => {
        if (!cancelled) { setAthlete(next); setHydrated(true); }
      })
      .catch((error: unknown) => {
        if (!cancelled) setLoadError(true);
        console.error("Unable to hydrate athlete profile", error);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const refreshAthlete = useCallback(async () => {
    const next = await loadAthlete();
    setAthlete(next);
  }, []);

  const updateAthlete = useCallback(async (next: Athlete) => {
    await saveAthlete(next);
    setAthlete(next);
  }, []);

  return { athlete, hydrated, loadError, refreshAthlete, updateAthlete };
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    let cancelled = false;
    let identityVersion = 0;

    function applyIdentity(currentUser: User | null) {
      const nextOwner = currentUser?.id ?? "guest";
      const previousOwner = sessionStorage.getItem("athlete-draft-owner");
      if (previousOwner !== nextOwner) {
        clearSessionDrafts();
        sessionStorage.setItem("athlete-draft-owner", nextOwner);
      }
      setUser(currentUser);
      setLoadError(false);
      setHydrated(true);
    }

    const initialVersion = identityVersion;
    supabase.auth.getUser().then(({ data: { user: currentUser }, error }) => {
      if (cancelled || identityVersion !== initialVersion) return;
      if (error && error.name !== "AuthSessionMissingError") {
        setLoadError(true);
        return;
      }
      applyIdentity(currentUser);
    }).catch(() => {
      if (!cancelled && identityVersion === initialVersion) setLoadError(true);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (cancelled || event === "INITIAL_SESSION") return;
      identityVersion++;
      applyIdentity(session?.user ?? null);
    });

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, []);

  return { user, hydrated, loadError };
}

export function getProgressSnapshot(): AthleteProgress {
  return getCachedProgress();
}
