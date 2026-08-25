import { describe, expect, it } from "vitest";
import {
  combinationsMatch,
  compareCheapestCombinations,
  compareFastestCombinations,
  optimizePacks,
  type PackCombination,
} from "../lib/optimizer";

const criticalFastest: PackCombination = {
  smallCount: 2,
  hugeCount: 0,
  primeCount: 16,
  totalXP: 32_250_000,
  extraXP: 75_100,
  totalMinutes: 490,
  totalPriceWL: 129_600,
};

const criticalCheapest: PackCombination = {
  smallCount: 3,
  hugeCount: 29,
  primeCount: 0,
  totalXP: 32_275_000,
  extraXP: 100_100,
  totalMinutes: 885,
  totalPriceWL: 103_900,
};

describe("pack optimizer", () => {
  it("finds the exact critical fastest combination", () => {
    expect(optimizePacks(32_174_900).fastest).toEqual(criticalFastest);
  });

  it("finds the exact critical cheapest combination", () => {
    expect(optimizePacks(32_174_900).cheapest).toEqual(criticalCheapest);
  });

  it.each([
    [1, { smallCount: 1, hugeCount: 0, primeCount: 0 }],
    [125_000, { smallCount: 1, hugeCount: 0, primeCount: 0 }],
    [125_001, { smallCount: 2, hugeCount: 0, primeCount: 0 }],
    [1_100_000, { smallCount: 0, hugeCount: 1, primeCount: 0 }],
  ])("uses the same optimal combination around boundary %i", (requiredXP, counts) => {
    const { fastest, cheapest } = optimizePacks(requiredXP as number);
    expect(fastest).toMatchObject(counts);
    expect(cheapest).toMatchObject(counts);
    expect(combinationsMatch(fastest, cheapest)).toBe(true);
  });

  it("separates speed and cost immediately above the Huge boundary", () => {
    const { fastest, cheapest } = optimizePacks(1_100_001);
    expect(fastest).toMatchObject({ smallCount: 0, hugeCount: 0, primeCount: 1 });
    expect(cheapest).toMatchObject({ smallCount: 1, hugeCount: 1, primeCount: 0 });
  });

  it("chooses Prime for speed and two Huge packs for cost at 2M XP", () => {
    const { fastest, cheapest } = optimizePacks(2_000_000);
    expect(fastest).toMatchObject({ smallCount: 0, hugeCount: 0, primeCount: 1 });
    expect(cheapest).toMatchObject({ smallCount: 0, hugeCount: 2, primeCount: 0 });
  });

  it("uses price as the fastest tie-breaker", () => {
    const lowerPrice = { ...criticalFastest, totalMinutes: 30, totalPriceWL: 3_500 };
    const higherPrice = { ...criticalFastest, totalMinutes: 30, totalPriceWL: 8_000 };
    expect(compareFastestCombinations(lowerPrice, higherPrice)).toBeLessThan(0);
  });

  it("uses time as the cheapest tie-breaker", () => {
    const faster = { ...criticalCheapest, totalPriceWL: 8_000, totalMinutes: 30 };
    const slower = { ...criticalCheapest, totalPriceWL: 8_000, totalMinutes: 50 };
    expect(compareCheapestCombinations(faster, slower)).toBeLessThan(0);
  });

  it("uses extra XP after primary and secondary metrics tie", () => {
    const lessExtra = { ...criticalFastest, extraXP: 50_000 };
    const moreExtra = { ...criticalFastest, extraXP: 75_000 };
    expect(compareFastestCombinations(lessExtra, moreExtra)).toBeLessThan(0);
    expect(compareCheapestCombinations(lessExtra, moreExtra)).toBeLessThan(0);
  });
});
