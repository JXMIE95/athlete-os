import { MissionCard } from "../components/MissionCard";
import { buildDecision } from "../engine/decisionEngine";
import { findExercises } from "../engine/exerciseSearch";
import { getTodaySession } from "../lib/training";
import { WEEKLY_OBJECTIVES } from "../data/objectives";
import { TODAY_STATE } from "../data/state";
import type { Athlete } from "../types/athlete";

const athlete: Athlete = {
  id: "jamie",
  name: "Jamie",
  age: 30,
  heightCm: 188,
  weightKg: 105,

  trainingAge: "advanced",
  availableDays: 4,

  goals: [
    "lose_fat",
    "build_muscle",
    "athletic_performance",
    "mobility",
  ],

  injuries: [
    {
      area: "shoulder",
      severity: 3,
      notes: "Shoulders feel cranky after carrying baby",
    },
    {
      area: "hip",
      severity: 3,
      notes: "Right hip occasionally flares up",
    },
    {
      area: "lower_back",
      severity: 3,
      notes: "Lower back occasionally tight",
    },
  ],

  baselineLifts: [
    {
      exerciseId: "high-bar-squat",
      value: 120,
      repMaxType: "5RM",
    },
  ],
};

const todaySession = getTodaySession(athlete);

const coachDecision = buildDecision({
  athlete,
  state: TODAY_STATE,
  objectives: WEEKLY_OBJECTIVES,
});

const squatAlternatives = findExercises({
  movementPattern: "squat",
  primaryGoal: "strength",
  availableEquipment: TODAY_STATE.equipment,
  maxJointStress: {
    lowerBack: "moderate",
    hip: "moderate",
  },
});

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white flex items-center justify-center p-6">
      <section className="w-full max-w-md rounded-3xl border border-neutral-800 bg-neutral-900 p-8 shadow-2xl">
        <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">
          Athlete OS
        </p>

        <h1 className="mt-4 text-4xl font-bold">
          Today&apos;s Mission
        </h1>

        <p className="mt-3 text-neutral-400">{todaySession.mission}</p>

        <MissionCard session={todaySession} />

        <div className="mt-6 rounded-2xl bg-neutral-950 p-5">
          <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
            Coach Decision
          </p>

          <h3 className="mt-3 text-xl font-semibold">
            {coachDecision.chosenObjective.name}
          </h3>

          <div className="mt-4 space-y-2">
            {coachDecision.reasons.map((reason) => (
              <p key={reason} className="text-sm text-neutral-400">
                • {reason}
              </p>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-neutral-950 p-5">
          <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
            Exercise Search Test
          </p>

          <h3 className="mt-3 text-xl font-semibold">
            Squat Strength Options
          </h3>

          <div className="mt-4 space-y-2">
            {squatAlternatives.map((exercise) => (
              <p key={exercise.id} className="text-sm text-neutral-400">
                • {exercise.name}
              </p>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          {todaySession.focus.map((item) => (
            <div
              key={item}
              className="rounded-xl bg-neutral-800 px-4 py-3 text-sm text-neutral-300"
            >
              ✓ {item}
            </div>
          ))}
        </div>

        <button className="mt-8 w-full rounded-2xl bg-white px-6 py-4 font-bold text-black hover:bg-neutral-200 transition">
          Start Session
        </button>
      </section>
    </main>
  );
}