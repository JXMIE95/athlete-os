import { describe, expect, it } from "vitest";
import { WEEKLY_OBJECTIVES } from "../data/objectives";
import {
  adaptMissionOrderForBackToBack,
  shouldAvoidMissionRepeat,
  trainedRecently,
} from "./sessionAdaptation";

describe("sessionAdaptation", () => {
  it("detects recent training within 36 hours", () => {
    const now = new Date("2026-07-16T10:00:00");
    const yesterday = new Date("2026-07-15T18:00:00");

    expect(
      trainedRecently(
        [
          {
            id: "lower-force-result",
            objectiveName: "Lower Force",
            setLogs: {},
            summary: { totalSets: 1, completedSets: 1, missedSets: 0, completionRate: 1 },
            objectiveId: "lower-force",
            completedAt: yesterday.toISOString(),
            session: {
              id: "lower-force", week: 1, day: yesterday.getDay(), focus: ["strength"],
              title: "Lower",
              mission: "Lower",
              duration: 60,
              exercises: [],
            },
            readinessStatus: "green",
          },
        ],
        now
      )
    ).toBe(true);
  });

  it("flags overlapping mission patterns", () => {
    expect(shouldAvoidMissionRepeat("lower-force", "lower-force")).toBe(true);
    expect(shouldAvoidMissionRepeat("upper-strength", "lower-force")).toBe(
      false
    );
  });

  it("prefers complementary mission for back-to-back days", () => {
    const lookup = new Map(WEEKLY_OBJECTIVES.map((mission) => [mission.id, mission]));
    const ordered = WEEKLY_OBJECTIVES.filter((mission) =>
      ["lower-force", "upper-strength", "power"].includes(mission.id)
    );

    const result = adaptMissionOrderForBackToBack({
      ordered,
      openDays: [4, 5],
      todayDow: 4,
      recentObjectiveId: "lower-force",
      missionLookup: lookup,
    });

    expect(result.missions[0].id).not.toBe("lower-force");
    expect(result.adaptation?.kind).toBe("complement_after_recent");
  });
});
