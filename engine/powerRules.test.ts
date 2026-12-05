import { describe, expect, it } from "vitest";
import { EXERCISES } from "../data/exerciseLibrary";
import { DEFAULT_ATHLETE } from "../data/athlete";
import { TODAY_STATE } from "../data/state";
import { prescribeExerciseLegacy } from "./prescriptionEngine";

describe("documented power rules", () => {
  const power = Object.values(EXERCISES).filter(e => e.category === "power");
  it("has power exercises to validate", () => expect(power.length).toBeGreaterThan(0));
  for (const status of ["green", "amber"] as const) {
    it("enforces final power prescription limits for " + status, () => {
      for (const exercise of power) {
        const { prescription: p } = prescribeExerciseLegacy({
          exercise, athlete: {...DEFAULT_ATHLETE, goals: ["build_muscle"]},
          state: TODAY_STATE, blueprintId: "performance",
          readiness: {status, score: status === "green" ? 90 : 65, limitingFactors: []}
        });
        expect(p.targetRPE ?? 0).toBeLessThanOrEqual(status === "green" ? 6 : 5);
        if (status === "amber") expect(p.sets ?? 0).toBeLessThanOrEqual(3);
        const rest = p.rest ?? "";
        const seconds = Number(rest.match(/\d+/)?.[0] ?? 0) * (rest.includes("min") ? 60 : 1);
        expect(seconds).toBeGreaterThanOrEqual(status === "green" ? 90 : 120);
      }
    });
  }
});
