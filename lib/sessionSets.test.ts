import { describe, expect, it } from "vitest";
import { firstUnloggedSet, countLoggedSets, initialRepCount } from "./sessionSets";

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
