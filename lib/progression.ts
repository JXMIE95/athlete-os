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
  if (actualRPE <= targetRPE - 1) {
    return roundToNearest2_5(currentWeight + (actualRPE <= targetRPE - 2 ? 5 : 2.5));
  }

  if (actualRPE >= targetRPE + 1) {
    return roundToNearest2_5(Math.max(0, currentWeight - (actualRPE >= targetRPE + 2 ? 5 : 2.5)));
  }

  return roundToNearest2_5(currentWeight);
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
  if (lastWeight === undefined) {
    return { weight: fallbackWeight };
  }

  if (lastRPE === undefined || lastTargetRPE === undefined) {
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
