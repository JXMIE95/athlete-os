"use client";

type NavigationButtonsProps = {
  canGoPrevious: boolean;
  canSwap?: boolean;
  showOverview: boolean;
  onPrevious: () => void;
  onRegress: () => void;
  onProgress: () => void;
  onDislike: () => void;
  onViewSession: () => void;
};

export function NavigationButtons({
  canGoPrevious,
  canSwap = true,
  showOverview,
  onPrevious,
  onRegress,
  onProgress,
  onDislike,
  onViewSession,
}: NavigationButtonsProps) {
  if (showOverview) {
    return (
      <button type="button" onClick={onViewSession} className="btn-primary">
        Back to set
      </button>
    );
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={onPrevious}
          disabled={!canGoPrevious}
          className="btn-secondary disabled:opacity-30"
        >
          Previous
        </button>
        <button type="button" onClick={onViewSession} className="btn-secondary">
          Overview
        </button>
      </div>
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs">
        <button
          type="button"
          onClick={onRegress}
          disabled={!canSwap}
          className="text-neutral-500 transition hover:text-neutral-300 disabled:opacity-30"
        >
          Too hard
        </button>
        <button
          type="button"
          onClick={onProgress}
          disabled={!canSwap}
          className="text-neutral-500 transition hover:text-neutral-300 disabled:opacity-30"
        >
          Too easy
        </button>
        <button
          type="button"
          onClick={onDislike}
          disabled={!canSwap}
          className="text-neutral-500 transition hover:text-neutral-300 disabled:opacity-30"
        >
          Swap exercise
        </button>
      </div>
    </div>
  );
}
