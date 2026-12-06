"use client";

import { AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getAthleteOrDefault } from "../../lib/athleteStore";
import { useAuth, useAthlete, useAthleteProgress } from "../../lib/clientState";
import { getBlueprintForMission } from "../../data/sessionBlueprints";
import { planSessionSwap, canReplaceSessionExercise } from "../../engine/sessionSwapPlan";
import {
  findDislikeSwapOptions,
  findProgressionSwapOptions,
  findRegressionSwapOptions,
  swapSelectionReason,
  type ExerciseSwapKind,
  type ExerciseSwapOption,
} from "../../engine/exerciseSwap";
import { prescribeExercise } from "../../engine/prescription";
import { enrichSessionExercise } from "../../engine/sessionCoaching";
import { calculateReadiness } from "../../engine/readiness";
import { getSetCount, firstUnloggedSet, countLoggedSets } from "../../lib/sessionSets";
import {
  clearSetLogs,
  clearWorkout,
  loadCheckIn,
  loadSetLogs,
  loadWorkout,
  saveSetLogs,
  updateStoredSession,
} from "../../lib/clientState";
import { completeSession } from "../../lib/athleteStore";
import type { Exercise } from "../../types/exercise";
import type { TrainingSession } from "../../types/session";
import type { SetLog, SessionSetLogs } from "../../types/setLog";
import type { CoachDecision } from "../../engine/decisionEngine";
import { ExerciseSwapModal } from "../../components/session/ExerciseSwapModal";
import { NavigationButtons } from "../../components/session/NavigationButtons";
import { ProgressBar } from "../../components/session/ProgressBar";
import { SessionOverview } from "../../components/session/SessionOverview";
import { SessionIntroCard } from "../../components/session/SessionIntroCard";
import { SetCard } from "../../components/session/SetCard";

export default function SessionPage() {
  const router = useRouter();
  const { user, hydrated: authHydrated, loadError: authLoadError } = useAuth();
  const owner = user?.id ?? null;
  const [loadedOwner, setLoadedOwner] = useState<string | null>(null);
  const { athlete, hydrated: athleteHydrated, loadError: athleteLoadError } = useAthlete();
  const { progress, hydrated: progressHydrated, loadError: progressLoadError } = useAthleteProgress();
  const [session, setSession] = useState<TrainingSession | null>(null);
  const [decision, setDecision] = useState<CoachDecision | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentSetIndex, setCurrentSetIndex] = useState(0);
  const [setLogs, setSetLogs] = useState<SessionSetLogs>({});
  const [showOverview, setShowOverview] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [swapKind, setSwapKind] = useState<ExerciseSwapKind | null>(null);
  const [swapOptions, setSwapOptions] = useState<ExerciseSwapOption[]>([]);
  const [finished, setFinished] = useState(false);
  const savingRef = useRef(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [completionMessages, setCompletionMessages] = useState<string[]>([]);

  useEffect(() => {
    if (!authHydrated || authLoadError) return;
    if (!owner) {
      router.replace("/login");
      return;
    }
    const workout = loadWorkout();
    if (!workout) {
      router.replace("/");
      return;
    }
    setLoadedOwner(owner);
    setSession(workout.session);
    setDecision(workout.decision);
    const logs = loadSetLogs();
    setSetLogs(logs);
    const position = firstUnloggedSet(workout.session.exercises, logs);
    const resumeIndex = position?.exerciseIndex ?? Math.max(0, workout.session.exercises.length - 1);
    const resumeExercise = workout.session.exercises[resumeIndex];
    setCurrentIndex(resumeIndex);
    setCurrentSetIndex(position?.setIndex ?? (resumeExercise ? getSetCount(resumeExercise.prescription) - 1 : 0));
    setShowIntro(Object.keys(logs).length === 0 && Boolean(workout.session.sessionIntro || workout.session.prepFocus));
  }, [router, authHydrated, authLoadError, owner]);

  const currentExercise = session?.exercises[currentIndex];
  const completedSets = currentExercise
    ? setLogs[currentExercise.id] ?? []
    : [];

  const totalSetSteps = useMemo(() => {
    if (!session) return 0;
    return session.exercises.reduce(
      (sum, ex) => sum + getSetCount(ex.prescription),
      0
    );
  }, [session]);

  const completedSetSteps = useMemo(() => {
    if (!session) return 0;
    return countLoggedSets(session.exercises, setLogs);
  }, [session, setLogs]);

  const persistSetLogs = useCallback((logs: SessionSetLogs) => {
    setSetLogs(logs);
    saveSetLogs(logs);
  }, []);

  const buildSwapSearchInput = useCallback(() => {
    if (!session || !currentExercise) return null;

    const workout = loadWorkout();
    const checkIn = workout?.state ?? loadCheckIn();
    if (!workout || !checkIn) return null;

    return {
      currentExercise: currentExercise.exercise,
      missionIntent: session.isRecoverySession ? "restore_recovery" as const : getBlueprintForMission(workout.decision.chosenObjective.id).mission,
      foundationWeekActive: Boolean(currentExercise.foundationSlot),
      preventProgression: session.isDeloadSession || session.isRecoverySession,
      state: checkIn,
      readiness: workout.decision.readiness,
      athlete: athlete ?? getAthleteOrDefault(),
      excludeIds: session.exercises.map((item) => item.exercise.id),
      lastWorkIncomplete: progress.exercisePerformance[currentExercise.exercise.id]?.lastWorkIncomplete,
      lastFormBreakdown: progress.exercisePerformance[currentExercise.exercise.id]?.lastFormBreakdown,
      learningProfile: progress.learning,
    };
  }, [session, currentExercise, athlete, progress.learning, progress.exercisePerformance]);

  const openSwapModal = useCallback(
    (kind: ExerciseSwapKind) => {
      if (savingRef.current || !session || !canReplaceSessionExercise(session, currentIndex, setLogs)) return;
      const input = buildSwapSearchInput();
      if (!input) return;

      const options =
        kind === "progression"
          ? findProgressionSwapOptions(input)
          : kind === "regression"
            ? findRegressionSwapOptions(input)
            : findDislikeSwapOptions(input);

      setSwapOptions(options);
      setSwapKind(kind);
    },
    [buildSwapSearchInput, session, currentIndex, setLogs]
  );

  const handleSelectSwap = useCallback(
    (alternative: Exercise) => {
      if (!session || !currentExercise || !swapKind || savingRef.current || !canReplaceSessionExercise(session, currentIndex, setLogs)) return;

      const workout = loadWorkout();
      const checkIn = workout?.state ?? loadCheckIn();
      if (!workout || !checkIn) return;

      const readiness = workout.decision.readiness ?? calculateReadiness(checkIn);
      const replacement = enrichSessionExercise(
        prescribeExercise({
          exercise: alternative,
          athlete: athlete ?? getAthleteOrDefault(),
          state: checkIn,
          readiness,
          mission: workout.decision.chosenObjective,
          performance: progress.exercisePerformance[alternative.id],
          competitionPhase: session.competitionPhase,
        })
      );

      replacement.id = `${alternative.id}-swap-${currentIndex}-${Date.now()}`;
      replacement.selectionReason = swapSelectionReason(
        swapKind,
        currentExercise.exercise,
        alternative
      );
      replacement.sessionPhase = currentExercise.sessionPhase;
      replacement.rampSet = currentExercise.rampSet;
      replacement.preparation = currentExercise.preparation;
      replacement.foundationSlot = currentExercise.foundationSlot;

      const plan = planSessionSwap({ session, index: currentIndex, replacement, logs: setLogs,
        athlete: athlete ?? getAthleteOrDefault(), readiness, availableMinutes: checkIn.availableMinutes });
      if ("error" in plan) {
        setSaveError(plan.error);
        setSwapKind(null);
        setSwapOptions([]);
        return;
      }

      const swapRecord = {
        fromExerciseId: currentExercise.exercise.id,
        fromExerciseName: currentExercise.exercise.name,
        toExerciseId: alternative.id,
        toExerciseName: alternative.name,
        kind: swapKind,
        swappedAt: new Date().toISOString(),
      };

      const nextSession = {
        ...plan.session,
        exerciseSwaps: [...(session.exerciseSwaps ?? []), swapRecord],
      };
      setSession(nextSession);
      updateStoredSession(nextSession);

      const nextLogs = { ...setLogs };
      delete nextLogs[currentExercise.id];
      persistSetLogs(nextLogs);
      setCurrentIndex(plan.nextIndex);
      setCurrentSetIndex(0);
      setSaveError(null);
      setSwapKind(null);
      setSwapOptions([]);
    },
    [
      session,
      currentExercise,
      currentIndex,
      swapKind,
      athlete,
      progress.exercisePerformance,
      setLogs,
      persistSetLogs,
    ]
  );

  const handleLogSet = useCallback(
    async (log: SetLog) => {
      if (!session || !currentExercise || savingRef.current) return;

      const exerciseId = currentExercise.id;
      const existing = setLogs[exerciseId] ?? [];
      const nextLogs: SessionSetLogs = {
        ...setLogs,
        [exerciseId]: [...existing.filter((s) => s.setNumber !== log.setNumber), log],
      };
      persistSetLogs(nextLogs);

      const nextPosition = firstUnloggedSet(session.exercises, nextLogs);

      if (!nextPosition) {
        const workout = loadWorkout();
        if (!workout) {
          setSaveError('Workout draft is unavailable. Return to the dashboard before continuing.');
          return;
        }
        if (workout) {
          const checkIn = workout?.state ?? loadCheckIn();
          const resultId = sessionStorage.getItem('athlete-result-id') ?? crypto.randomUUID();
          sessionStorage.setItem('athlete-result-id', resultId);
          setSaveError(null);
          savingRef.current = true;
          setSaving(true);
          try {
          const outcome = await completeSession({
            resultId,
            readinessStatus: workout.decision.readiness.status,
            session,
            objectiveId: workout.decision.chosenObjective.id,
            objectiveName: workout.decision.chosenObjective.name,
            setLogs: nextLogs,
            athlete: athlete ?? getAthleteOrDefault(),
            state: checkIn ?? undefined,
          });
          setCompletionMessages(outcome.messages);
          sessionStorage.removeItem('athlete-result-id');
          } catch {
            setSaveError('Your workout is still saved on this device. Please retry the current set to save your session.');
            return;
          } finally {
            savingRef.current = false;
            setSaving(false);
          }
        }
        clearSetLogs();
        clearWorkout();
        setFinished(true);
        return;
      }

      setSaveError(null);
      setCurrentIndex(nextPosition.exerciseIndex);
      setCurrentSetIndex(nextPosition.setIndex);
    },
    [
      session,
      currentExercise,
      setLogs,
      persistSetLogs,
      athlete,
    ]
  );

  const handlePrevious = useCallback(() => {
    if (!session || savingRef.current) return;

    if (currentSetIndex > 0) {
      setCurrentSetIndex((index) => index - 1);
      return;
    }

    if (currentIndex > 0) {
      const prevExercise = session.exercises[currentIndex - 1];
      const prevSetCount = getSetCount(prevExercise.prescription);
      setCurrentIndex((index) => index - 1);
      setCurrentSetIndex(Math.max(0, prevSetCount - 1));
    }
  }, [session, currentIndex, currentSetIndex]);

  const handleSelectExercise = useCallback(
    (index: number) => {
      if (savingRef.current || !session?.exercises[index]) return;
      setCurrentIndex(index);
      const exercise = session?.exercises[index];
      if (exercise) {
        const missing = firstUnloggedSet([exercise], setLogs);
        setCurrentSetIndex(missing?.setIndex ?? getSetCount(exercise.prescription) - 1);
      }
      setShowOverview(false);
    },
    [session, setLogs]
  );

  const canGoPrevious = currentIndex > 0 || currentSetIndex > 0;

  if (authLoadError || athleteLoadError || progressLoadError) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-neutral-950 px-6 text-white">
        <p role="alert">Unable to load your athlete data. Your workout draft is preserved in this tab.</p>
        <button type="button" className="btn-primary" onClick={() => window.location.reload()}>Retry</button>
      </main>
    );
  }

  if (!authHydrated || !owner || loadedOwner !== owner || !session || !athleteHydrated || !progressHydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-neutral-950 text-neutral-400">
        Loading session…
      </main>
    );
  }

  if (session.exercises.length === 0) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-neutral-950 px-6 text-white">
        <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">
          Session Error
        </p>
        <h1 className="mt-4 text-3xl font-bold">No exercises prescribed</h1>
        <p className="mt-3 max-w-sm text-center text-neutral-400">
          The coach couldn&apos;t build a session from today&apos;s constraints.
          Return to the dashboard and update your check-in.
        </p>
        <Link
          href="/"
          className="mt-8 rounded-2xl bg-white px-8 py-4 font-bold text-black transition hover:bg-neutral-200"
        >
          Back to Dashboard
        </Link>
      </main>
    );
  }

  if (finished) {
    const isRecovery = session.isRecoverySession === true;

    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-neutral-950 px-6 text-white">
        <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">
          {isRecovery ? "Recovery Complete" : "Session Complete"}
        </p>
        <h1 className="mt-4 text-4xl font-bold">Well done.</h1>
        <p className="mt-3 max-w-sm text-center text-neutral-400">
          {isRecovery
            ? "Easy movement logged. Your weekly training missions are unchanged — you're set up for your next session."
            : "Every set logged. The coach engine updated your objectives, training debt, and load recommendations."}
        </p>
        {completionMessages.length > 0 && (
          <ul className="mt-6 max-w-sm space-y-2 text-left">
            {completionMessages.map((message) => (
              <li
                key={message}
                className="rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm text-neutral-300"
              >
                {message}
              </li>
            ))}
          </ul>
        )}
        <Link
          href="/"
          className="mt-8 rounded-2xl bg-white px-8 py-4 font-bold text-black transition hover:bg-neutral-200"
        >
          Back to Dashboard
        </Link>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <div className="app-container flex min-h-screen flex-col">
        <header className="mb-4">
          {!saving && <Link href="/" className="btn-ghost">
            ← Dashboard
          </Link>}
          <p className="label mt-3">{session.title}</p>
        </header>

        {saving && <p role="status" className="mb-4 text-neutral-300">Saving your session…</p>}
        {saveError && <p role="alert" className="mb-4 rounded-xl border border-amber-700 p-3 text-amber-300">{saveError}</p>}
        {!showIntro && (
          <ProgressBar
            current={Math.min(totalSetSteps, completedSetSteps + 1)}
            total={totalSetSteps}
            label={`Exercise ${currentIndex + 1} of ${session.exercises.length}`}
            sublabel={`${completedSetSteps}/${totalSetSteps} sets`}
          />
        )}

        <fieldset disabled={saving} className="mt-6 flex-1 min-w-0">
          <AnimatePresence mode="wait">
            {showIntro ? (
              <SessionIntroCard
                key="intro"
                sessionIntro={session.sessionIntro}
                sessionNarrative={session.sessionNarrative}
                prepFocus={session.prepFocus}
                coachReasons={decision?.reasons}
                readiness={decision?.readiness}
                onDismiss={() => setShowIntro(false)}
              />
            ) : showOverview ? (
              <SessionOverview
                key="overview"
                exercises={session.exercises}
                currentIndex={currentIndex}
                setLogs={setLogs}
                onSelect={handleSelectExercise}
              />
            ) : (
              currentExercise && (
                <SetCard
                  key={`${currentExercise.id}-${currentSetIndex}`}
                  sessionExercise={currentExercise}
                  setIndex={currentSetIndex}
                  exerciseIndex={currentIndex}
                  exerciseTotal={session.exercises.length}
                  completedSets={completedSets}
                  lastPerformance={
                    progress.exercisePerformance[currentExercise.exercise.id]
                  }
                  sessionHistory={progress.sessionHistory}
                  isFinal={
                    totalSetSteps - completedSetSteps <= 1
                  }
                  onLogSet={handleLogSet}
                />
              )
            )}
          </AnimatePresence>
        </fieldset>

        <fieldset disabled={saving} className="mt-6 pb-4 min-w-0">
          <NavigationButtons
            canGoPrevious={canGoPrevious}
            canSwap={canReplaceSessionExercise(session, currentIndex, setLogs)}
            showOverview={showOverview || showIntro}
            onPrevious={handlePrevious}
            onRegress={() => openSwapModal("regression")}
            onProgress={() => openSwapModal("progression")}
            onDislike={() => openSwapModal("dislike")}
            onViewSession={() => {
              if (savingRef.current) return;
              if (showIntro) {
                setShowIntro(false);
                return;
              }
              setShowOverview((value) => !value);
            }}
          />
          {!showIntro && !showOverview && !canReplaceSessionExercise(session, currentIndex, setLogs) && <p className="mt-2 text-xs text-neutral-500">Exercise swaps are available before logging working or ramp sets.</p>}
        </fieldset>
      </div>

      {swapKind && currentExercise && (
        <ExerciseSwapModal
          kind={swapKind}
          exercise={currentExercise.exercise}
          options={swapOptions}
          onSelect={handleSelectSwap}
          onClose={() => {
            setSwapKind(null);
            setSwapOptions([]);
          }}
        />
      )}
    </main>
  );
}
