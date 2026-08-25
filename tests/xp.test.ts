import { describe, expect, it } from "vitest";
import { xpReferenceCases } from "../data/xpReferenceCases";
import {
  cumulativeXP,
  LEVEL_125_TOTAL_XP,
  MAX_LEVEL,
  XP_TO_NEXT_LEVEL,
} from "../data/xpTable";
import {
  calculateRequiredXP,
  getXPForNextLevel,
  validateCalculatorInput,
} from "../lib/xp";

describe("Growtopia XP progression", () => {
  it("matches the critical Level 1 to 125 checksum", () => {
    expect(calculateRequiredXP(1, 0, 125)).toBe(32_174_900);
    expect(cumulativeXP[MAX_LEVEL]).toBe(LEVEL_125_TOTAL_XP);
  });

  it.each(xpReferenceCases)(
    "matches BUYLVL for Level $currentLevel + $currentXP XP to $targetLevel",
    ({ currentLevel, currentXP, targetLevel, expectedXP }) => {
      expect(calculateRequiredXP(currentLevel, currentXP, targetLevel)).toBe(
        expectedXP,
      );
    },
  );

  it.each([
    [1, 150],
    [2, 300],
    [9, 4_150],
    [10, 5_100],
    [19, 18_150],
    [20, 20_100],
    [29, 42_150],
    [30, 45_100],
    [39, 76_150],
    [40, 80_100],
    [49, 120_150],
    [50, 125_100],
    [74, 273_900],
    [75, 281_350],
    [99, 490_150],
    [100, 500_100],
    [119, 708_150],
    [120, 720_100],
    [124, 768_900],
  ])("matches adjacent BUYLVL check at Level %i", (level, expected) => {
    expect(getXPForNextLevel(level)).toBe(expected);
    expect(XP_TO_NEXT_LEVEL[level]).toBe(expected);
  });

  it("treats Current XP as progress within the current level", () => {
    expect(calculateRequiredXP(20, 0, 40)).toBe(905_500);
    expect(calculateRequiredXP(20, 10_000, 40)).toBe(895_500);
  });

  it("rejects XP that should already have triggered a level-up", () => {
    expect(
      validateCalculatorInput({ currentLevel: 20, currentXP: 20_100, targetLevel: 40 }),
    ).toMatchObject({ currentXP: expect.stringContaining("Level 20 ends") });
  });

  it("rejects invalid level direction and boundaries", () => {
    expect(
      validateCalculatorInput({ currentLevel: 125, currentXP: -1, targetLevel: 125 }),
    ).toMatchObject({
      currentLevel: expect.any(String),
      currentXP: expect.any(String),
      targetLevel: expect.any(String),
    });
  });
});
