"use client";

type CoachExerciseNotesProps = {
  selectionReason?: string;
  progressionNotes?: string;
  coachNotes?: string;
};

export function CoachExerciseNotes({
  selectionReason,
  progressionNotes,
  coachNotes,
}: CoachExerciseNotesProps) {
  const loadNote = progressionNotes?.match(/^Load (increased|reduced|maintained)/)
    ? progressionNotes
    : undefined;
  const volumeNote =
    coachNotes &&
    /volume reduced|shortened|limited time|recovery is limited|reported pain/i.test(
      coachNotes
    )
      ? coachNotes
      : undefined;

  if (!selectionReason && !loadNote && !volumeNote) return null;

  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-900/40 px-4 py-3">
      <p className="text-xs uppercase tracking-[0.15em] text-neutral-500">
        Coach notes
      </p>
      {selectionReason && (
        <p className="mt-2 text-xs leading-relaxed text-neutral-400">
          {selectionReason}
        </p>
      )}
      {loadNote && (
        <p className="mt-2 text-xs leading-relaxed text-sky-300/90">{loadNote}</p>
      )}
      {volumeNote && volumeNote !== loadNote && (
        <p className="mt-2 text-xs leading-relaxed text-amber-200/80">
          {volumeNote}
        </p>
      )}
    </div>
  );
}
