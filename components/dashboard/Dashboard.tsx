"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { DEFAULT_ATHLETE } from "../../data/athlete";
import { buildDecision, buildScheduledDecision } from "../../engine/decisionEngine";
import { buildSession } from "../../engine/sessionBuilder";
import { activeMissedSessions } from "../../engine/missedSessionEvents";
import { completedFoundationSessions } from "../../engine/foundationWeekProgress";
import { buildRecoveryDaySession, RECOVERY_OBJECTIVE } from "../../engine/recoveryDaySession";
import { recordDailyReadiness, trainingRecoveryContext } from "../../engine/readiness";
import {
  calculateTrainingDebt,
} from "../../engine/trainingDebt";
import { buildWeekPlan, buildTrainingBlockPlan, applyTrainingDayChange } from "../../engine/weekPlanEngine";
import { previewScheduleAdjustment } from "../../engine/scheduleAdjustmentEngine";
import { resolveSessionAdaptation } from "../../engine/sessionAdaptation";
import {
  signOut,
  restartOnboarding,
  alignProgressWithAthlete,
} from "../../lib/athleteStore";
import {
  GOAL_DISPLAY_NAMES,
  goalObjectiveSummary,
  sortObjectivesByPriority,
  activeObjectivesForWeek,
  queuedObjectivesForWeek,
} from "../../engine/objectivePlanner";
import { WeekPlanPanel } from "./WeekPlanPanel";
import { TrainingDaysEditor } from "./TrainingDaysEditor";
import { SessionHistoryList } from "./SessionHistoryList";
import {
  formatTrainingDayList,
  isTrainingDayToday,
  nextTrainingDay,
} from "../../lib/trainingSchedule";
import {
  recoveryColor,
  recoveryLabel,
} from "../../lib/sessionDisplay";
import {
  debtCoachMessage,
} from "../../lib/trainingDebtDisplay";
import {
  clearSetLogs,
  clearSessionDrafts,
  clearWorkout,
  loadWorkout,
  type StoredWorkout,
  loadCheckIn,
  saveWorkout,
  useAthlete,
  useAthleteProgress,
  useCheckInState,
} from "../../lib/clientState";
import type { AthleteState } from "../../types/state";
import { CheckInForm } from "../check-in/CheckInForm";
import { CollapsibleSection } from "../ui/CollapsibleSection";

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export function Dashboard() {
  const router = useRouter();
  const { state, setState, hydrated } = useCheckInState();
  const { athlete, hydrated: athleteHydrated, loadError: athleteLoadError, updateAthlete } = useAthlete();
  const { progress, hydrated: progressHydrated, loadError: progressLoadError, updateProgress } =
    useAthleteProgress();
  const [draft, setDraft] = useState<StoredWorkout | null>(null);
  const [showWeekPlan, setShowWeekPlan] = useState(false);
  const [showTrainingDays, setShowTrainingDays] = useState(false);
  const [editTrainingDays, setEditTrainingDays] = useState<number[]>([]);
  const [scheduleReasons, setScheduleReasons] = useState<string[]>([]);
  const [objectiveSyncReasons, setObjectiveSyncReasons] = useState<string[]>([]);
  const [alignmentReady, setAlignmentReady] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [savingCheckIn, setSavingCheckIn] = useState(false);
  const checkInSaving = useRef(false);

  const sortedObjectives = useMemo(
    () => sortObjectivesByPriority(progress.objectives),
    [progress.objectives]
  );

  const activeObjectives = useMemo(
    () => activeObjectivesForWeek(progress.objectives),
    [progress.objectives]
  );

  const queuedObjectives = useMemo(
    () => queuedObjectivesForWeek(progress.objectives),
    [progress.objectives]
  );

  useEffect(() => {
    if (!athleteHydrated || !progressHydrated || !athlete) return;

    let cancelled = false;

    setAlignmentReady(false);
    alignProgressWithAthlete(athlete).then(async ({ progress: aligned, reasons, changed }) => {
      if (cancelled) return;
      if (reasons.length > 0) setObjectiveSyncReasons(reasons);
      if (changed) await updateProgress(aligned);
      if (!cancelled) setAlignmentReady(true);
    }).catch(() => {
      if (!cancelled) setSaveError("Unable to align your training plan. Retry before starting a workout.");
    });

    return () => {
      cancelled = true;
    };
  }, [athleteHydrated, progressHydrated, athlete, updateProgress]);

  useEffect(() => {
    if (athlete?.trainingDays) {
      setEditTrainingDays(athlete.trainingDays);
    }
  }, [athlete?.trainingDays]);

  useEffect(() => {
    if (hydrated) {
      if (loadCheckIn()) setCheckInComplete(true);
      setDraft(loadWorkout());
    }
  }, [hydrated]);

  const isTodayTrainingDay = useMemo(
    () => isTrainingDayToday(athlete?.trainingDays ?? []),
    [athlete?.trainingDays]
  );

  const trainingBlock = useMemo(
    () =>
      buildTrainingBlockPlan({
        athlete: athlete ?? DEFAULT_ATHLETE,
        state,
        progress,
      }),
    [athlete, state, progress]
  );

  const weekPlan = trainingBlock.weeks[0] ?? buildWeekPlan({
    athlete: athlete ?? DEFAULT_ATHLETE,
    state,
    progress,
  });

  const todayPlanDay = useMemo(
    () => weekPlan.days.find((day) => day.status === "today"),
    [weekPlan.days]
  );

  const decision = useMemo(() => {
    const athleteProfile = athlete ?? DEFAULT_ATHLETE;
    const baseInput = {
      ...trainingRecoveryContext(state, progress, new Date()),
      onboarding: progress.onboarding,
      athlete: athleteProfile,
      state,
      objectives: progress.objectives,
      trainingDebt: progress.trainingDebt,
      sessionHistory: progress.sessionHistory,
    };

    if (isTodayTrainingDay && todayPlanDay?.mission) {
      return buildScheduledDecision({
        ...baseInput,
        scheduledObjective: todayPlanDay.mission,
        scheduleReasons: progress.weekSchedule?.coachNotes ?? [],
      });
    }

    return buildDecision(baseInput);
  }, [
    athlete,
    state,
    progress,
    isTodayTrainingDay,
    todayPlanDay?.mission,
  ]);

  const builtSession = useMemo(() => {
    const todayAssignment = progress.weekSchedule?.assignments.find(
      (entry) => entry.dayOfWeek === new Date().getDay()
    );
    const sessionAdaptation = resolveSessionAdaptation({
      sessionHistory: progress.sessionHistory,
      todayAssignment,
    });

    return buildSession({
      evaluatedAt: new Date().toISOString(),
      athlete: athlete ?? DEFAULT_ATHLETE,
      state,
      mission: decision.chosenObjective,
      readinessOverride: decision.readiness,
      objectives: progress.objectives,
      persistedDebt: progress.trainingDebt,
      missedSessions: activeMissedSessions(progress, new Date()),
      exercisePerformance: progress.exercisePerformance,
      sessionHistory: progress.sessionHistory,
      onboarding: progress.onboarding,
      learningProfile: progress.learning,
      buildContext: sessionAdaptation.backToBack
        ? {
            adaptation: {
              backToBack: true,
              trimVolume: sessionAdaptation.trimVolume,
              excludeExerciseIds: sessionAdaptation.excludeExerciseIds,
              deprioritizeExerciseIds: sessionAdaptation.deprioritizeExerciseIds,
            },
          }
        : undefined,
    });
  }, [
    athlete,
    state,
    decision.chosenObjective,
    decision.readiness,
    progress.objectives,
    progress.trainingDebt,
    progress.missedSessions,
    progress.exercisePerformance,
    progress.sessionHistory,
    progress.onboarding,
    progress.learning,
    progress.weekSchedule?.assignments,
  ]);

  const recoverySession = useMemo(() => {
    if (!athlete || isTodayTrainingDay) return null;
    return buildRecoveryDaySession({
      athlete,
      state,
      sessionHistory: progress.sessionHistory,
      readiness: decision.readiness,
    });
  }, [athlete, isTodayTrainingDay, state, progress.sessionHistory, decision.readiness]);

  const foundationWeekActive = progress.onboarding?.foundationWeekActive ?? false;
  const foundationDay = completedFoundationSessions(progress.sessionHistory) + 1;

  const objectiveDayMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const day of weekPlan.days) {
      if (day.mission) {
        map.set(day.mission.id, day.dayLabel);
      }
    }
    return map;
  }, [weekPlan.days]);


  const upcomingSessionDay = useMemo(() => {
    const todayEntry = weekPlan.days.find((day) => day.status === "today");
    if (todayEntry?.mission) return todayEntry;

    return (
      weekPlan.days.find(
        (day) => day.status === "scheduled" && day.mission !== null
      ) ?? null
    );
  }, [weekPlan.days]);

  const nextTraining = useMemo(
    () => nextTrainingDay(athlete?.trainingDays ?? []),
    [athlete?.trainingDays]
  );

  const checkInScheduleReasons = useMemo(() => {
    if (!athlete || editTrainingDays.length < 2) return [];
    const unchanged =
      [...editTrainingDays].sort((a, b) => a - b).join(",") ===
      [...athlete.trainingDays].sort((a, b) => a - b).join(",");
    if (unchanged) return [];

    return previewScheduleAdjustment({
      athlete,
      progress,
      newTrainingDays: editTrainingDays,
      previousTrainingDays: athlete.trainingDays,
      state,
    }).reasons;
  }, [
    athlete,
    editTrainingDays,
    progress,
    state,
  ]);

  const trainingDaysEditorReasons = showTrainingDays
    ? checkInScheduleReasons
    : scheduleReasons;

  async function persistTrainingDayChange(
    nextTrainingDays: number[],
    checkInState: AthleteState = state
  ) {
    if (!athlete) return;
    const result = applyTrainingDayChange(progress, athlete, nextTrainingDays, {
      state: checkInState,
    });
    setScheduleReasons(result.reasons);
    await updateAthlete(result.athlete);
    await updateProgress(result.progress);
  }

  async function handleSaveTrainingDays() {
    if (!athlete) return;
    await persistTrainingDayChange(editTrainingDays);
    setShowTrainingDays(false);
  }

  const [showCheckIn, setShowCheckIn] = useState(false);
  const [checkInComplete, setCheckInComplete] = useState(false);

  const trainingDebt = useMemo(
    () =>
      calculateTrainingDebt(progress.objectives, progress.trainingDebt),
    [progress.objectives, progress.trainingDebt]
  );

  const lastSession = progress.sessionHistory[0];

  async function handleCheckInComplete(nextState: AthleteState) {
    if (!athlete || !alignmentReady || checkInSaving.current) return;
    checkInSaving.current = true;
    setSavingCheckIn(true);
    setSaveError(null);
    try {
      const now = new Date();
      const unchanged = [...editTrainingDays].sort((a, b) => a - b).join(",") ===
        [...athlete.trainingDays].sort((a, b) => a - b).join(",");
      let nextProgress = progress;
      if (!unchanged && editTrainingDays.length >= 2) {
        const result = applyTrainingDayChange(progress, athlete, editTrainingDays, { state: nextState, now });
        setScheduleReasons(result.reasons);
        // Save the combined progress snapshot before changing profile state,
        // which triggers a new alignment pass.
        nextProgress = result.progress;
        await updateProgress(recordDailyReadiness(nextProgress, nextState, now));
        await updateAthlete(result.athlete);
      } else {
        await updateProgress(recordDailyReadiness(nextProgress, nextState, now));
      }
      setState(nextState);
      setCheckInComplete(true);
      setShowCheckIn(false);
    } catch {
      setSaveError("Your check-in could not be saved completely. Retry before starting training.");
    } finally {
      checkInSaving.current = false;
      setSavingCheckIn(false);
    }
  }

  function handleDiscardDraft() {
    if (!window.confirm("Discard this unfinished workout and its logged sets?")) return;
    clearWorkout();
    clearSetLogs();
    setDraft(null);
  }

  function handleStartSession() {
    if (loadWorkout()) { router.push("/session"); return; }
    if (builtSession.session.exercises.length === 0) return;

    if (!loadCheckIn()) { setCheckInComplete(false); setShowCheckIn(true); return; }
    clearSetLogs();
    saveWorkout({
      session: builtSession.session,
      state,
      decision,
    });
    router.push("/session");
  }

  function handleStartRecoverySession() {
    if (loadWorkout()) { router.push("/session"); return; }
    if (!recoverySession || recoverySession.session.exercises.length === 0) return;

    if (!loadCheckIn()) { setCheckInComplete(false); setShowCheckIn(true); return; }
    clearSetLogs();
    saveWorkout({
      session: recoverySession.session,
      state,
      decision: {
        chosenObjective: RECOVERY_OBJECTIVE,
        readiness: decision.readiness,
        reasons: recoverySession.reasons,
      },
    });
    router.push("/session");
  }

  const sessionIsEmpty = builtSession.session.exercises.length === 0;

  function handleSignOut() {
    void signOut().then(() => router.replace("/login"));
  }

  function handleRestartOnboarding() {
    const confirmed = window.confirm(
      "Restart onboarding? Your athlete profile and progress will be cleared. You can set everything up again."
    );
    if (!confirmed) return;

    void restartOnboarding().then(() => {
      clearSessionDrafts();
      router.replace("/onboarding");
    });
  }

  if (athleteLoadError || progressLoadError) {
    return <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-neutral-950 p-6 text-white"><h1>Unable to load your training data</h1><p role="alert">Check your connection and retry. No new training will be prescribed until your data loads.</p><button className="btn-ghost" onClick={() => window.location.reload()}>Retry</button></main>;
  }
  if (!hydrated || !progressHydrated || !athleteHydrated || !athlete || !alignmentReady) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-neutral-950 text-neutral-400">
        {saveError ? <div className="space-y-3 text-center"><p role="alert">{saveError}</p><button className="btn-ghost" onClick={() => window.location.reload()}>Retry</button></div> : "Loading…"}
      </main>
    );
  }

  if ((!checkInComplete && isTodayTrainingDay && !draft) || showCheckIn) {
    return (
      <main className="app-shell">
        <div className="app-container">
          <header className="mb-6">
            <p className="label">Check-in</p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight">
              {greeting()}, {athlete.name}
            </h1>
          </header>
          {saveError && <p role="alert" className="mb-3 text-sm text-amber-300">{saveError}</p>}
          <fieldset disabled={savingCheckIn}>
          <CheckInForm
            onComplete={handleCheckInComplete}
            trainingDays={editTrainingDays}
            onTrainingDaysChange={setEditTrainingDays}
            scheduleReasons={checkInScheduleReasons}
          />
          </fieldset>
          {savingCheckIn && <p className="mt-3 text-sm">Saving check-in…</p>}
        </div>
      </main>
    );
  }

  const activeSession = isTodayTrainingDay ? builtSession.session : recoverySession?.session;
  const exercisePreview = activeSession?.exercises.slice(0, 4) ?? [];
  const extraExercises = (activeSession?.exercises.length ?? 0) - exercisePreview.length;

  return (
    <main className="app-shell">
      <div className="app-container space-y-4 pb-10">
        <header className="flex items-start justify-between gap-3">
          <div>
            <p className="label">Athlete OS</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight">
              {greeting()}, {athlete.name}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setShowCheckIn(true)}
            className="btn-ghost shrink-0 pt-1"
          >
            Edit check-in
          </button>
        </header>

        <section className="card p-5">
          <div className="flex items-start gap-4">
            <div className="shrink-0 text-center">
              <p
                className={`text-4xl font-bold tabular-nums leading-none ${recoveryColor(decision.readiness.status)}`}
              >
                {checkInComplete ? decision.readiness.score : "—"}
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-wider text-neutral-500">
                {checkInComplete ? recoveryLabel(decision.readiness.status) : "Check-in needed"}
              </p>
            </div>
            <div className="min-w-0 flex-1">
              <p className="label">
                {isTodayTrainingDay ? "Today&apos;s session" : "Recovery day"}
              </p>
              <h2 className="mt-1 text-xl font-semibold leading-snug">
                {isTodayTrainingDay
                  ? decision.chosenObjective.name
                  : "Rest & optional movement"}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-neutral-400">
                {isTodayTrainingDay
                  ? builtSession.session.mission
                  : `Off schedule (${formatTrainingDayList(athlete.trainingDays)}). Optional mobility below.`}
              </p>
            </div>
          </div>

          {checkInComplete && decision.readiness.limitingFactors.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {decision.readiness.limitingFactors.map((factor) => (
                <span key={factor} className="pill">
                  {factor}
                </span>
              ))}
            </div>
          )}

          {activeSession && checkInComplete && (
            <div className="mt-4 card-inset">
              <p className="text-sm font-medium text-neutral-200">
                {activeSession.title}
              </p>
              <p className="mt-0.5 text-xs text-neutral-500">
                {activeSession.duration} min · {activeSession.exercises.length}{" "}
                exercises
                {foundationWeekActive && isTodayTrainingDay
                  ? ` · Foundation day ${foundationDay}`
                  : ""}
              </p>
              {exercisePreview.length > 0 && (
                <p className="mt-2 text-xs leading-relaxed text-neutral-500">
                  {exercisePreview.map((e) => e.exercise.name).join(" · ")}
                  {extraExercises > 0 ? ` · +${extraExercises} more` : ""}
                </p>
              )}
            </div>
          )}

          {!isTodayTrainingDay && nextTraining && (
            <p className="mt-3 text-xs text-neutral-500">
              Next training: {nextTraining.dayLabel}
              {upcomingSessionDay?.mission
                ? ` · ${upcomingSessionDay.mission.name}`
                : ""}
            </p>
          )}

          {draft ? (
            <div className="mt-5 space-y-3 rounded-2xl border border-neutral-700 p-4">
              <p className="label">Unfinished workout</p>
              <p className="font-semibold">{draft.session.title}</p>
              <p className="text-sm text-neutral-400">Resume your saved workout or explicitly discard it before starting another.</p>
              <button type="button" className="btn-primary" onClick={() => router.push("/session")}>Resume workout</button>
              <button type="button" className="btn-ghost" onClick={handleDiscardDraft}>Discard unfinished workout</button>
            </div>
          ) : isTodayTrainingDay ? (
            <button
              type="button"
              onClick={handleStartSession}
              disabled={sessionIsEmpty}
              className="btn-primary mt-5"
            >
              {sessionIsEmpty ? "Session unavailable" : "Start session"}
            </button>
          ) : recoverySession ? (
            <button
              type="button"
              onClick={handleStartRecoverySession}
              className="btn-primary mt-5"
            >
              {checkInComplete ? "Start recovery movement" : "Check in for recovery movement"}
            </button>
          ) : null}
        </section>

        <section className="card p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="label">This week</p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShowWeekPlan(true)}
                className="btn-ghost"
              >
                Block plan
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditTrainingDays(athlete.trainingDays);
                  setShowTrainingDays(true);
                }}
                className="btn-ghost"
              >
                Edit days
              </button>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-7 gap-1">
            {weekPlan.days.map((day) => {
              const isToday = day.status === "today";
              const hasMission = Boolean(day.mission);
              return (
                <div
                  key={day.dayLabel}
                  className={`rounded-lg px-1 py-2 text-center ${
                    isToday ? "bg-white/10 ring-1 ring-white/15" : "bg-black/20"
                  }`}
                >
                  <p className="text-[10px] font-medium text-neutral-500">
                    {day.dayLabel.slice(0, 3)}
                  </p>
                  <div
                    className={`mx-auto mt-1.5 h-1.5 w-1.5 rounded-full ${
                      hasMission ? "bg-white" : "bg-neutral-700"
                    }`}
                  />
                </div>
              );
            })}
          </div>
          {scheduleReasons[0] && (
            <p className="mt-3 text-xs text-amber-300/90">{scheduleReasons[0]}</p>
          )}
        </section>

        {isTodayTrainingDay && decision.reasons.length > 0 && (
          <CollapsibleSection
            title="Why today"
            summary={decision.reasons[0]}
          >
            <ul className="space-y-2 text-sm leading-relaxed text-neutral-400">
              {decision.reasons.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
          </CollapsibleSection>
        )}

        <CollapsibleSection
          title="Weekly objectives"
          summary={`${activeObjectives.length} active · ${queuedObjectives.length} queued`}
        >
          {athlete.goals[0] && (
            <p className="mb-3 text-xs text-neutral-500">
              {goalObjectiveSummary(athlete.goals)} ·{" "}
              {GOAL_DISPLAY_NAMES[athlete.goals[0]]}
            </p>
          )}
          {objectiveSyncReasons[0] && (
            <p className="mb-3 text-xs text-sky-300/80">{objectiveSyncReasons[0]}</p>
          )}
          <div className="space-y-2">
            {activeObjectives.map((objective) => (
              <div
                key={objective.id}
                className="flex items-center justify-between card-inset"
              >
                <div className="min-w-0 pr-2">
                  <p className="text-sm text-neutral-200">{objective.name}</p>
                  <p className="text-[11px] text-neutral-600">
                    {objectiveDayMap.get(objective.id) ?? "Unscheduled"}
                  </p>
                </div>
                <span
                  className={`shrink-0 text-xs capitalize ${
                    objective.status === "completed"
                      ? "text-emerald-400"
                      : "text-neutral-400"
                  }`}
                >
                  {objective.status}
                </span>
              </div>
            ))}
            {queuedObjectives.map((objective) => (
              <div
                key={objective.id}
                className="flex items-center justify-between card-inset opacity-70"
              >
                <p className="text-sm text-neutral-400">{objective.name}</p>
                <span className="text-xs text-neutral-600">queued</span>
              </div>
            ))}
            {sortedObjectives.length === 0 && (
              <p className="text-sm text-neutral-500">No missions this week.</p>
            )}
          </div>
        </CollapsibleSection>

        {trainingDebt.length > 0 && (
          <CollapsibleSection
            title="Training debt"
            summary={`${trainingDebt.length} item${trainingDebt.length === 1 ? "" : "s"}`}
          >
            <div className="space-y-2">
              {trainingDebt.map((debt) => {
                const objective = progress.objectives.find(
                  (item) => item.id === debt.objectiveId
                );
                const scheduledDay = objectiveDayMap.get(debt.objectiveId);
                return (
                  <div key={debt.id} className="card-inset">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-neutral-200">
                          {objective?.name ?? debt.objectiveId}
                        </p>
                        <p className="mt-1 text-xs text-neutral-500">
                          {debtCoachMessage(debt, objective, scheduledDay)}
                        </p>
                      </div>
                      <span className="shrink-0 text-sm tabular-nums text-neutral-400">
                        {debt.amount}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CollapsibleSection>
        )}

        {lastSession && (
          <CollapsibleSection title="Recent sessions" summary={lastSession.session.title}>
            <SessionHistoryList sessions={progress.sessionHistory} />
          </CollapsibleSection>
        )}

        <footer className="flex flex-col items-center gap-2 pt-2 text-center">
          <button type="button" onClick={handleSignOut} className="btn-ghost">
            Sign out
          </button>
          <button type="button" onClick={handleRestartOnboarding} className="btn-ghost">
            Restart onboarding
          </button>
          <Link href="/coach-lab" className="btn-ghost pb-4">
            Coach Lab
          </Link>
        </footer>

        {showWeekPlan && (
          <WeekPlanPanel block={trainingBlock} onClose={() => setShowWeekPlan(false)} />
        )}

        {showTrainingDays && (
          <TrainingDaysEditor
            trainingDays={editTrainingDays}
            onChange={setEditTrainingDays}
            onSave={handleSaveTrainingDays}
            onClose={() => setShowTrainingDays(false)}
            reasons={trainingDaysEditorReasons}
          />
        )}
      </div>
    </main>
  );
}
