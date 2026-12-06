import { describe, expect, it } from "vitest";
import { orderFreshPower } from "./sessionAssembly";
import { EXERCISES } from "../data/exerciseLibrary";
import type { SessionExercise } from "../types/sessionExercise";

describe("PW-001 fresh power sequencing", () => {
  it("moves preparation and power before strength without losing exercises", () => {
    const make = (category: "strength" | "power" | "warmup"): SessionExercise => {
      const exercise = Object.values(EXERCISES).find(e => e.category === category);
      if (!exercise) throw new Error("Missing exercise category " + category);
      return { id: category, exercise, prescription: {}, selectionReason: "test" };
    };
    const input = [make("strength"), make("power"), make("warmup")];
    expect(orderFreshPower(input).map(e => e.id)).toEqual(["warmup", "power", "strength"]);
    expect(input.map(e => e.id)).toEqual(["strength", "power", "warmup"]);
  });
});
