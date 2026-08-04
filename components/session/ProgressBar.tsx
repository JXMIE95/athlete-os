"use client";

import { motion } from "framer-motion";

type ProgressBarProps = {
  current: number;
  total: number;
  label?: string;
  sublabel?: string;
};

export function ProgressBar({
  current,
  total,
  label,
  sublabel,
}: ProgressBarProps) {
  const progress = total > 0 ? (current / total) * 100 : 0;

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium text-neutral-400">
          {label ?? `Exercise ${current} of ${total}`}
        </span>
        <span className="text-neutral-500">
          {sublabel ?? `${Math.round(progress)}%`}
        </span>
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-white"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
