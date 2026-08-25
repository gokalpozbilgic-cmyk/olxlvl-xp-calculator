import { describe, expect, it } from "vitest";
import { formatCurrency, splitCurrency } from "../lib/currency";

describe("Growtopia currency formatting", () => {
  it.each([
    [800, "8 DL"],
    [3_500, "35 DL"],
    [8_000, "80 DL"],
    [10_500, "1 BGL 5 DL"],
    [103_900, "10 BGL 39 DL"],
    [129_600, "12 BGL 96 DL"],
    [12_745, "1 BGL 27 DL 45 WL"],
  ])("formats %i WL as %s", (worldLocks, expected) => {
    expect(formatCurrency(worldLocks)).toBe(expected);
  });

  it("does not emit zero-value denominations", () => {
    expect(splitCurrency(800)).toEqual([{ denomination: "DL", value: 8 }]);
  });

  it("keeps a zero value meaningful", () => {
    expect(formatCurrency(0)).toBe("0 WL");
  });
});
