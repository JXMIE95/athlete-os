import type { Prescription } from "../types/prescription";

export function getSetCount(prescription: Prescription): number {
  if (prescription.duration && !prescription.sets) return 1;
  return Math.max(1, prescription.sets ?? 1);
}

export function isDurationBlock(prescription: Prescription): boolean {
  return Boolean(prescription.duration && !prescription.sets);
}
