import { describe, expect, it } from "vitest";
import { formatMinutes } from "../lib/time";

describe("service time formatting", () => {
  it.each([
    [5, "5m"],
    [30, "30m"],
    [60, "1h"],
    [90, "1h 30m"],
    [490, "8h 10m"],
    [885, "14h 45m"],
  ])("formats %i minutes as %s", (minutes, expected) => {
    expect(formatMinutes(minutes)).toBe(expected);
  });
});
