"use client";

import { motion } from "framer-motion";

type CoachTipProps = {
  tip: string;
};

export function CoachTip({ tip }: CoachTipProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="rounded-2xl border border-neutral-800/80 bg-gradient-to-br from-neutral-900 to-neutral-950 px-5 py-4"
    >
      <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
        Coach Tip
      </p>
      <p className="mt-2 text-sm leading-relaxed text-neutral-300">{tip}</p>
    </motion.div>
  );
}
