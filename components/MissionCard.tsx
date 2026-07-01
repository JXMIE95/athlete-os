import type { TrainingSession } from "../types/session";

type MissionCardProps = {
  session: TrainingSession;
};

export function MissionCard({ session }: MissionCardProps) {
  return (
    <div className="mt-8 rounded-2xl bg-neutral-950 p-5">
      <p className="text-sm text-neutral-500">
        Week {session.week} · Day {session.day}
      </p>

      <h2 className="mt-2 text-2xl font-semibold">{session.title}</h2>

      <p className="mt-2 text-neutral-400">
        Estimated time: {session.duration} minutes
      </p>
    </div>
  );
}