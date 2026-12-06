export function roundToNearest2_5(weight: number): number {
  return Math.round(weight / 2.5) * 2.5;
}

export function prescribeWeight(
  baseWeight: number,
  percentage: number
): number {
  return roundToNearest2_5(baseWeight * percentage);
}

export function adjustWeightFromRPE(
  currentWeight: number,
  targetRPE: number,
  actualRPE: number
): number {
  if (!Number.isFinite(currentWeight) || currentWeight < 0) return 0;
  if (!Number.isFinite(targetRPE) || !Number.isFinite(actualRPE) ||
      targetRPE < 0 || targetRPE > 10 || actualRPE < 0 || actualRPE > 10) return currentWeight;
  if (actualRPE <= targetRPE - 1) {
    return roundToNearest2_5(currentWeight + (actualRPE <= targetRPE - 2 ? 5 : 2.5));
  }

  if (actualRPE >= targetRPE + 1) {
    return roundToNearest2_5(Math.max(0, currentWeight - (actualRPE >= targetRPE + 2 ? 5 : 2.5)));
  }

  // A matched RPE must not silently round an actual non-standard load upward.
  return currentWeight;
}

export function workingWeightFromHistory({
  lastWeight,
  lastTargetRPE,
  lastRPE,
  fallbackWeight,
}: {
  lastWeight?: number;
  lastTargetRPE?: number;
  lastRPE?: number;
  fallbackWeight?: number;
}): { weight?: number; reason?: string } {
  if (lastWeight === undefined || !Number.isFinite(lastWeight) || lastWeight < 0) {
    return { weight: fallbackWeight !== undefined && Number.isFinite(fallbackWeight) && fallbackWeight >= 0 ? fallbackWeight : undefined };
  }

  if (lastRPE === undefined || lastTargetRPE === undefined ||
      !Number.isFinite(lastRPE) || !Number.isFinite(lastTargetRPE) ||
      lastRPE < 0 || lastRPE > 10 || lastTargetRPE < 0 || lastTargetRPE > 10) {
    return { weight: lastWeight };
  }

  const adjusted = adjustWeightFromRPE(lastWeight, lastTargetRPE, lastRPE);

  if (adjusted > lastWeight) {
    return {
      weight: adjusted,
      reason: `Load increased because last session RPE was ${lastRPE} (target ${lastTargetRPE}).`,
    };
  }

  if (adjusted < lastWeight) {
    return {
      weight: adjusted,
      reason: `Load reduced because last session RPE was ${lastRPE} (target ${lastTargetRPE}).`,
    };
  }

  return {
    weight: adjusted,
    reason: `Load maintained — last session RPE matched target (${lastRPE}).`,
  };
}
