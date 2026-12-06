import { describe, expect, it } from "vitest";
import { firstUnloggedSet, countLoggedSets, initialRepCount, prescribedRestMinutes, prescribedDurationMinutes, estimatePrescriptionMinutes, getSetCount } from "./sessionSets";

const plan = [
  { id: "a", prescription: { sets: 3 } },
  { id: "b", prescription: { duration: "10 min" } },
  { id: "c", prescription: { sets: 2 } },
];
const numbers = (...sets: number[]) => sets.map(setNumber => ({ setNumber }));

describe("session set tracking", () => {
  it("starts at the first prescribed set when no logs exist", () => {
    expect(firstUnloggedSet(plan, {})).toEqual({ exerciseIndex: 0, setIndex: 0 });
  });
  it("finds a missing earlier set even if later exercises are logged", () => {
    const logs = { a: numbers(1, 3), b: numbers(1), c: numbers(1, 2) };
    expect(firstUnloggedSet(plan, logs)).toEqual({ exerciseIndex: 0, setIndex: 1 });
    expect(countLoggedSets(plan, logs)).toBe(5);
  });
  it("counts a timed block as one set", () => {
    expect(firstUnloggedSet(plan, { a: numbers(1, 2, 3) })).toEqual({ exerciseIndex: 1, setIndex: 0 });
  });
  it("ignores duplicates, out-of-range and unrelated logs", () => {
    const logs = { a: numbers(1, 1, 0, -1, 1.5, 4), b: numbers(1), old: numbers(1, 2) };
    expect(countLoggedSets(plan, logs)).toBe(2);
    expect(firstUnloggedSet(plan, logs)).toEqual({ exerciseIndex: 0, setIndex: 1 });
  });
  it("reports no missing sets only when all prescribed sets are logged", () => {
    const logs = { a: numbers(1, 2, 3), b: numbers(1), c: numbers(1, 2) };
    expect(countLoggedSets(plan, logs)).toBe(6);
    expect(firstUnloggedSet(plan, logs)).toBeNull();
  });
});

it("does not concatenate rep ranges or unilateral instructions into a number", () => {
  expect(initialRepCount("6-8")).toBe("");
  expect(initialRepCount("8–12")).toBe("");
  expect(initialRepCount("5 each side")).toBe("");
  expect(initialRepCount("8")).toBe("8");
});

describe("prescription time estimates", () => {
  it("allows the full prescribed rest range, rather than its lower bound", () => {
    expect(prescribedRestMinutes("2-3 min")).toBe(3);
    expect(prescribedRestMinutes("60–90 sec")).toBe(1.5);
    expect(estimatePrescriptionMinutes({ sets: 3, reps: "6", rest: "2-3 min" })).toBe(9);
  });
  it("includes both sides, repeated timed holds and timed intervals", () => {
    expect(prescribedDurationMinutes("2 min per side")).toBe(4);
    expect(prescribedDurationMinutes("8 × 1 min on / 1 min off")).toBe(16);
    expect(prescribedDurationMinutes("20-30 min zone 2")).toBe(30);
    expect(estimatePrescriptionMinutes({ sets: 3, duration: "45 sec", rest: "30 sec" })).toBe(4);
    expect(estimatePrescriptionMinutes({ sets: 2, reps: "12/side", tempo: "3111", rest: "1 min" })).toBe(6);
    expect(estimatePrescriptionMinutes({ duration: "20-30 min zone 2" })).toBe(30);
  });
  it("does not allow malformed set counts to make the logger unbounded", () => {
    for (const sets of [NaN, Infinity, -1, 0]) expect(getSetCount({ sets })).toBe(1);
    expect(getSetCount({ sets: 3.5 })).toBe(3);
  });
});
