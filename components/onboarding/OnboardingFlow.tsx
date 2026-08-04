"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useMemo, useState, type ReactNode } from "react";
import {
  buildBaselineLifts,
  getBaselineTestsForEquipment,
} from "../../engine/baselineSelection";
import { completeOnboarding } from "../../engine/onboardingEngine";
import { saveAthlete, saveAthleteProgress, createInitialProgress } from "../../lib/athleteStore";
import {
  createEmptyOnboardingDraft,
  draftToOnboardingInput,
  EQUIPMENT_OPTIONS,
  GOAL_OPTIONS,
  isOnboardingDraftValid,
  TRAINING_AGE_OPTIONS,
  type OnboardingDraft,
} from "../../types/onboarding";
import {
  COMPETITION_OPTIONS,
  DAY_LABELS,
  DEFAULT_TRAINING_DAYS,
  resolveCompetitionTarget,
} from "../../types/competition";
import { buildWeeklyObjectivesFromGoals } from "../../engine/objectivePlanner";

const STEPS = [
  "Welcome",
  "Profile",
  "Goals",
  "Equipment",
  "Baselines",
  "Ready",
] as const;

import type { Goal } from "../../types/athlete";
import type { Equipment } from "../../types/exercise";

function NumberField({
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm text-neutral-400">{label}</span>
      <div className="flex items-center gap-2">
        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => {
            const next = Number(event.target.value);
            if (!Number.isNaN(next)) {
              onChange(Math.min(max, Math.max(min, next)));
            }
          }}
          className="w-full rounded-2xl border border-neutral-800 bg-neutral-950 px-4 py-3 text-white outline-none transition focus:border-neutral-600"
        />
        {unit && <span className="shrink-0 text-sm text-neutral-500">{unit}</span>}
      </div>
    </label>
  );
}

function StepShell({
  step,
  title,
  description,
  children,
}: {
  step: number;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <motion.section
      key={step}
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -24 }}
      className="rounded-3xl border border-neutral-800 bg-neutral-900 p-6"
    >
      <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">
        Step {step + 1} of {STEPS.length}
      </p>
      <h2 className="mt-3 text-2xl font-bold">{title}</h2>
      <p className="mt-2 text-sm text-neutral-400">{description}</p>
      <div className="mt-6 space-y-5">{children}</div>
    </motion.section>
  );
}

export function OnboardingFlow() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<OnboardingDraft>(createEmptyOnboardingDraft);

  const baselineTests = useMemo(
    () => getBaselineTestsForEquipment(draft.equipmentAccess),
    [draft.equipmentAccess]
  );

  function toggleGoal(goal: Goal) {
    setDraft((prev) => ({
      ...prev,
      goals: prev.goals.includes(goal)
        ? prev.goals.filter((item) => item !== goal)
        : [...prev.goals, goal],
    }));
  }

  function toggleEquipment(equipment: Equipment) {
    setDraft((prev) => ({
      ...prev,
      equipmentAccess: prev.equipmentAccess.includes(equipment)
        ? prev.equipmentAccess.filter((item) => item !== equipment)
        : [...prev.equipmentAccess, equipment],
    }));
  }

  function canContinue(): boolean {
    if (step === 0) return draft.name.trim().length > 0;
    if (step === 1) return draft.trainingDays.length >= 2;
    if (step === 2) {
      const competitionOk =
        !draft.competitionPrep ||
        (draft.competitionDate.length > 0 && !!draft.competitionType);
      return draft.goals.length > 0 && competitionOk;
    }
    if (step === 3) return draft.equipmentAccess.length > 0;
    return true;
  }

  function selectAllEquipment() {
    setDraft((prev) => ({
      ...prev,
      equipmentAccess: EQUIPMENT_OPTIONS.map((o) => o.value),
    }));
  }

  function setAvailableDays(days: 3 | 4 | 5) {
    setDraft((prev) => ({
      ...prev,
      availableDays: days,
      trainingDays: [...DEFAULT_TRAINING_DAYS[days]],
    }));
  }

  function toggleTrainingDay(day: number) {
    setDraft((prev) => {
      const set = new Set(prev.trainingDays);
      if (set.has(day)) {
        if (set.size <= 2) return prev;
        set.delete(day);
      } else {
        set.add(day);
      }
      const trainingDays = [...set].sort((a, b) => a - b);
      return {
        ...prev,
        trainingDays,
        availableDays: Math.min(5, Math.max(3, trainingDays.length)) as 3 | 4 | 5,
      };
    });
  }

  async function handleComplete() {
    const baselineLifts = buildBaselineLifts(baselineTests, draft.baselines);
    const input = draftToOnboardingInput(draft);
    const result = completeOnboarding(input);

    const athlete = {
      ...result.athlete,
      baselineLifts,
    };

    const competition =
      draft.competitionPrep && draft.competitionDate
        ? resolveCompetitionTarget(draft.competitionType, draft.competitionDate)
        : undefined;

    const progress = createInitialProgress();
    progress.objectives = buildWeeklyObjectivesFromGoals(athlete.goals, competition);
    progress.onboarding = {
      completedAt: result.completedAt,
      blueprintId: result.blueprint.blueprintId,
      starterProgram: result.starterProgram,
      foundationWeekActive: true,
      trainingDays: athlete.trainingDays,
      competition,
    };
    progress.learning = result.learningProfile;

    await saveAthlete(athlete);
    await saveAthleteProgress(progress);
    router.replace("/");
  }

  return (
    <main className="min-h-screen bg-neutral-950 px-5 py-8 text-white">
      <div className="mx-auto w-full max-w-lg">
        <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">
          Athlete OS
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight">
          Build your profile
        </h1>
        <p className="mt-2 text-neutral-400">
          The coach engine uses this to prescribe load, select exercises, and
          explain decisions.
        </p>

        <div className="mt-6 flex gap-2">
          {STEPS.map((label, index) => (
            <div
              key={label}
              className={`h-1 flex-1 rounded-full ${
                index <= step ? "bg-white" : "bg-neutral-800"
              }`}
            />
          ))}
        </div>

        <div className="mt-8">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <StepShell
                step={step}
                title="Welcome"
                description="Who is training today?"
              >
                <label className="block">
                  <span className="mb-2 block text-sm text-neutral-400">
                    First name
                  </span>
                  <input
                    type="text"
                    value={draft.name}
                    onChange={(event) =>
                      setDraft((prev) => ({ ...prev, name: event.target.value }))
                    }
                    placeholder="Jamie"
                    className="w-full rounded-2xl border border-neutral-800 bg-neutral-950 px-4 py-3 text-white outline-none transition focus:border-neutral-600"
                  />
                </label>
              </StepShell>
            )}

            {step === 1 && (
              <StepShell
                step={step}
                title="Profile"
                description="Basic context for readiness and progression."
              >
                <NumberField
                  label="Age"
                  value={draft.age}
                  min={16}
                  max={80}
                  onChange={(age) => setDraft((prev) => ({ ...prev, age }))}
                />
                <NumberField
                  label="Height"
                  value={draft.heightCm}
                  min={120}
                  max={230}
                  unit="cm"
                  onChange={(heightCm) =>
                    setDraft((prev) => ({ ...prev, heightCm }))
                  }
                />
                <NumberField
                  label="Weight"
                  value={draft.weightKg}
                  min={35}
                  max={200}
                  step={0.5}
                  unit="kg"
                  onChange={(weightKg) =>
                    setDraft((prev) => ({ ...prev, weightKg }))
                  }
                />

                <div>
                  <p className="mb-3 text-sm text-neutral-400">Training age</p>
                  <div className="space-y-2">
                    {TRAINING_AGE_OPTIONS.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            trainingAge: option.value,
                          }))
                        }
                        className={`w-full rounded-2xl border px-4 py-3 text-left transition ${
                          draft.trainingAge === option.value
                            ? "border-white bg-white text-black"
                            : "border-neutral-800 bg-neutral-950 text-neutral-300 hover:border-neutral-600"
                        }`}
                      >
                        <p className="font-semibold">{option.label}</p>
                        <p
                          className={`mt-1 text-sm ${
                            draft.trainingAge === option.value
                              ? "text-neutral-700"
                              : "text-neutral-500"
                          }`}
                        >
                          {option.description}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-sm text-neutral-400">
                    Sessions per week (quick preset)
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {([3, 4, 5] as const).map((days) => (
                      <button
                        key={days}
                        type="button"
                        onClick={() => setAvailableDays(days)}
                        className={`rounded-2xl border px-4 py-4 text-center font-semibold transition ${
                          draft.availableDays === days
                            ? "border-white bg-white text-black"
                            : "border-neutral-800 bg-neutral-950 text-neutral-300 hover:border-neutral-600"
                        }`}
                      >
                        {days}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-sm text-neutral-400">
                    Which days do you train?
                  </p>
                  <div className="grid grid-cols-7 gap-2">
                    {DAY_LABELS.map((label, index) => {
                      const selected = draft.trainingDays.includes(index);
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => toggleTrainingDay(index)}
                          className={`rounded-xl border px-1 py-3 text-center text-xs font-semibold transition ${
                            selected
                              ? "border-white bg-white text-black"
                              : "border-neutral-800 bg-neutral-950 text-neutral-400 hover:border-neutral-600"
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </StepShell>
            )}

            {step === 2 && (
              <StepShell
                step={step}
                title="Goals"
                description="What capability are we building?"
              >
                <div className="space-y-2">
                  {GOAL_OPTIONS.map((option) => {
                    const selected = draft.goals.includes(option.value);
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => toggleGoal(option.value)}
                        className={`w-full rounded-2xl border px-4 py-3 text-left transition ${
                          selected
                            ? "border-white bg-white text-black"
                            : "border-neutral-800 bg-neutral-950 text-neutral-300 hover:border-neutral-600"
                        }`}
                      >
                        <p className="font-semibold">{option.label}</p>
                        <p
                          className={`mt-1 text-sm ${
                            selected ? "text-neutral-700" : "text-neutral-500"
                          }`}
                        >
                          {option.description}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-4">
                  <label className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-white">Competition prep</p>
                      <p className="mt-1 text-sm text-neutral-500">
                        Peak training toward a target event date
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={draft.competitionPrep}
                      onChange={(event) =>
                        setDraft((prev) => ({
                          ...prev,
                          competitionPrep: event.target.checked,
                        }))
                      }
                      className="h-5 w-5 accent-white"
                    />
                  </label>

                  {draft.competitionPrep && (
                    <div className="mt-4 space-y-4">
                      <label className="block">
                        <span className="mb-2 block text-sm text-neutral-400">
                          Event date
                        </span>
                        <input
                          type="date"
                          value={draft.competitionDate}
                          min={new Date().toISOString().slice(0, 10)}
                          onChange={(event) =>
                            setDraft((prev) => ({
                              ...prev,
                              competitionDate: event.target.value,
                            }))
                          }
                          className="w-full rounded-2xl border border-neutral-800 bg-neutral-900 px-4 py-3 text-white outline-none focus:border-neutral-600"
                        />
                      </label>
                      <div className="max-h-48 space-y-2 overflow-y-auto">
                        {COMPETITION_OPTIONS.map((option) => (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() =>
                              setDraft((prev) => ({
                                ...prev,
                                competitionType: option.value,
                              }))
                            }
                            className={`w-full rounded-xl border px-3 py-2 text-left text-sm transition ${
                              draft.competitionType === option.value
                                ? "border-white bg-white text-black"
                                : "border-neutral-800 bg-neutral-900 text-neutral-300"
                            }`}
                          >
                            <p className="font-semibold">{option.label}</p>
                            <p
                              className={`mt-0.5 text-xs ${
                                draft.competitionType === option.value
                                  ? "text-neutral-600"
                                  : "text-neutral-500"
                              }`}
                            >
                              {option.description}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </StepShell>
            )}

            {step === 3 && (
              <StepShell
                step={step}
                title="Equipment"
                description="What can you access most training days?"
              >
                <button
                  type="button"
                  onClick={selectAllEquipment}
                  className="w-full rounded-2xl border border-neutral-700 px-4 py-2 text-sm font-semibold text-neutral-300 transition hover:border-neutral-500 hover:text-white"
                >
                  Select all
                </button>
                <div className="grid grid-cols-2 gap-2">
                  {EQUIPMENT_OPTIONS.map((option) => {
                    const selected = draft.equipmentAccess.includes(option.value);
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => toggleEquipment(option.value)}
                        className={`rounded-2xl border px-4 py-3 text-sm font-medium transition ${
                          selected
                            ? "border-white bg-white text-black"
                            : "border-neutral-800 bg-neutral-950 text-neutral-300 hover:border-neutral-600"
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </StepShell>
            )}

            {step === 4 && (
              <StepShell
                step={step}
                title="Baselines"
                description="Optional but recommended — they improve load prescriptions."
              >
                {baselineTests.map((test) => {
                  const entry = draft.baselines[test.pattern];
                  return (
                    <div
                      key={test.pattern}
                      className="rounded-2xl border border-neutral-800 bg-neutral-950 p-4"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                            {test.pattern}
                          </p>
                          <p className="mt-1 font-semibold text-white">
                            {test.exerciseName}
                          </p>
                          <p className="mt-1 text-sm text-neutral-500">
                            {test.coachingHint}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              baselines: {
                                ...prev.baselines,
                                [test.pattern]: {
                                  skipped: !entry.skipped,
                                  value: entry.value,
                                },
                              },
                            }))
                          }
                          className={`rounded-xl px-3 py-1.5 text-xs transition ${
                            entry.skipped
                              ? "bg-neutral-800 text-neutral-400"
                              : "bg-white text-black"
                          }`}
                        >
                          {entry.skipped ? "Skipped" : "Testing"}
                        </button>
                      </div>

                      {!entry.skipped && (
                        <label className="mt-4 block">
                          <span className="mb-2 block text-sm text-neutral-400">
                            {test.unit === "kg"
                              ? `Best ${test.repMaxType}`
                              : test.unit === "sec"
                                ? "Best time (seconds)"
                                : "Max reps"}
                          </span>
                          <input
                            type="number"
                            min={0}
                            step={test.unit === "kg" ? 2.5 : 1}
                            value={entry.value ?? ""}
                            onChange={(event) =>
                              setDraft((prev) => ({
                                ...prev,
                                baselines: {
                                  ...prev.baselines,
                                  [test.pattern]: {
                                    skipped: false,
                                    value: event.target.value
                                      ? Number(event.target.value)
                                      : undefined,
                                  },
                                },
                              }))
                            }
                            placeholder={test.unit === "kg" ? "100" : "12"}
                            className="w-full rounded-2xl border border-neutral-800 bg-neutral-900 px-4 py-3 text-white outline-none transition focus:border-neutral-600"
                          />
                        </label>
                      )}
                    </div>
                  );
                })}
              </StepShell>
            )}

            {step === 5 && (
              <StepShell
                step={step}
                title="Ready to train"
                description="Your coach profile is set. The engine will adapt from here."
              >
                <div className="space-y-3 rounded-2xl border border-neutral-800 bg-neutral-950 p-4 text-sm text-neutral-300">
                  <p>
                    <span className="text-neutral-500">Athlete:</span>{" "}
                    {draft.name}
                  </p>
                  <p>
                    <span className="text-neutral-500">Training age:</span>{" "}
                    {draft.trainingAge}
                  </p>
                  <p>
                    <span className="text-neutral-500">Training days:</span>{" "}
                    {draft.trainingDays
                      .map((d) => DAY_LABELS[d])
                      .join(", ")}
                  </p>
                  {draft.competitionPrep && draft.competitionDate && (
                    <p>
                      <span className="text-neutral-500">Competition:</span>{" "}
                      {
                        COMPETITION_OPTIONS.find(
                          (o) => o.value === draft.competitionType
                        )?.label
                      }{" "}
                      on {draft.competitionDate}
                    </p>
                  )}
                  <p>
                    <span className="text-neutral-500">Goals:</span>{" "}
                    {draft.goals
                      .map(
                        (goal) =>
                          GOAL_OPTIONS.find((item) => item.value === goal)?.label
                      )
                      .join(", ")}
                  </p>
                  <p>
                    <span className="text-neutral-500">Equipment:</span>{" "}
                    {draft.equipmentAccess.length} items selected
                  </p>
                  <p>
                    <span className="text-neutral-500">Baselines:</span>{" "}
                    {
                      baselineTests.filter(
                        (test) =>
                          !draft.baselines[test.pattern].skipped &&
                          draft.baselines[test.pattern].value
                      ).length
                    }{" "}
                    logged
                  </p>
                </div>
              </StepShell>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-6 flex gap-3 pb-8">
          {step > 0 && (
            <button
              type="button"
              onClick={() => setStep((value) => value - 1)}
              className="flex-1 rounded-2xl border border-neutral-700 px-6 py-4 font-semibold text-neutral-300 transition hover:border-neutral-500 hover:text-white"
            >
              Back
            </button>
          )}

          {step < STEPS.length - 1 ? (
            <button
              type="button"
              disabled={!canContinue()}
              onClick={() => setStep((value) => value + 1)}
              className="flex-1 rounded-2xl bg-white px-6 py-4 font-bold text-black transition hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Continue
            </button>
          ) : (
            <button
              type="button"
              disabled={!isOnboardingDraftValid(draft)}
              onClick={handleComplete}
              className="flex-1 rounded-2xl bg-white px-6 py-4 font-bold text-black transition hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Start Training
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
