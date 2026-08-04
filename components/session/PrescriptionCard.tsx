"use client";

import { motion } from "framer-motion";
import type { Prescription } from "../../types/prescription";

type PrescriptionCardProps = {
  prescription: Prescription;
};

function PrescriptionItem({
  label,
  value,
}: {
  label: string;
  value: string | number | undefined;
}) {
  if (value === undefined || value === "") return null;

  return (
    <div className="rounded-2xl bg-neutral-900/80 px-4 py-3">
      <p className="text-xs uppercase tracking-[0.15em] text-neutral-500">
        {label}
      </p>
      <p className="mt-1 text-lg font-semibold text-white">{value}</p>
    </div>
  );
}

export function PrescriptionCard({ prescription }: PrescriptionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.1 }}
      className="rounded-3xl border border-neutral-800 bg-neutral-950/60 p-5"
    >
      <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
        Prescription
      </p>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <PrescriptionItem label="Sets" value={prescription.sets} />
        <PrescriptionItem label="Reps" value={prescription.reps} />
        <PrescriptionItem
          label="Weight"
          value={
            prescription.targetWeight
              ? `${prescription.targetWeight} kg`
              : undefined
          }
        />
        <PrescriptionItem label="Target RPE" value={prescription.targetRPE} />
        <PrescriptionItem label="Tempo" value={prescription.tempo} />
        <PrescriptionItem label="Rest" value={prescription.rest} />
        <PrescriptionItem label="Duration" value={prescription.duration} />
        <PrescriptionItem
          label="Est. Time"
          value={
            prescription.estimatedMinutes
              ? `${prescription.estimatedMinutes} min`
              : undefined
          }
        />
      </div>

      {prescription.notes && (
        <p className="mt-4 text-sm leading-relaxed text-neutral-400">
          {prescription.notes}
        </p>
      )}
    </motion.div>
  );
}
