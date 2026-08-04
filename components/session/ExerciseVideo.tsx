"use client";

import { useState } from "react";
import type { Exercise } from "../../types/exercise";
import {
  extractYoutubeId,
  youtubeEmbedUrl,
  youtubeWatchUrl,
} from "../../lib/youtubeVideos";

type ExerciseVideoProps = {
  exercise: Exercise;
};

export function ExerciseVideo({ exercise }: ExerciseVideoProps) {
  const [embedFailed, setEmbedFailed] = useState(false);
  const videoUrl = exercise.videoUrl;

  if (!videoUrl) {
    return (
      <div className="flex aspect-video items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.02]">
        <div className="px-6 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-neutral-800">
            <svg
              className="h-6 w-6 text-neutral-400"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <p className="mt-3 text-sm text-neutral-500">Demo video coming soon</p>
          {exercise.coachingCues[0] && (
            <p className="mt-2 text-xs leading-relaxed text-neutral-600">
              {exercise.coachingCues[0]}
            </p>
          )}
        </div>
      </div>
    );
  }

  const youtubeId = extractYoutubeId(videoUrl);

  if (youtubeId && !embedFailed) {
    const watchUrl = youtubeWatchUrl(youtubeId);
    return (
      <div className="space-y-2">
        <div className="aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black">
          <iframe
            title={`${exercise.name} demo`}
            src={youtubeEmbedUrl(youtubeId)}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
            onError={() => setEmbedFailed(true)}
          />
        </div>
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex text-xs text-neutral-500 transition hover:text-neutral-300"
        >
          Open demo on YouTube ↗
        </a>
      </div>
    );
  }

  if (youtubeId && embedFailed) {
    return (
      <div className="flex aspect-video flex-col items-center justify-center gap-3 rounded-3xl border border-neutral-800 bg-neutral-900/80 px-6 text-center">
        <p className="text-sm text-neutral-400">Embed unavailable — open on YouTube</p>
        <a
          href={youtubeWatchUrl(youtubeId)}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-neutral-200"
        >
          Watch {exercise.name} demo
        </a>
      </div>
    );
  }

  return (
    <div className="aspect-video overflow-hidden rounded-3xl border border-neutral-800 bg-black">
      <video
        src={videoUrl}
        controls
        playsInline
        className="h-full w-full object-cover"
      />
    </div>
  );
}
