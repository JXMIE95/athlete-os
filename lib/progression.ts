export function roundToNearest2_5(weight: number): number {
    return Math.round(weight / 2.5) * 2.5;
  }
  
  export function prescribeWeight(
    baseWeight: number,
    percentage: number
  ): number {
    return roundToNearest2_5(baseWeight * percentage);
  }