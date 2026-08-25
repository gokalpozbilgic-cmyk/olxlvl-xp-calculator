import { describe, expect, it } from "vitest";
import {
  accessCodesMatch,
  createAccessSessionToken,
  isValidAccessSession,
} from "@/lib/access";

describe("shared access sessions", () => {
  const accessCode = "friends-only-code";
  const now = 1_800_000_000_000;

  it("matches only the exact configured code", () => {
    expect(accessCodesMatch(accessCode, accessCode)).toBe(true);
    expect(accessCodesMatch("Friends-only-code", accessCode)).toBe(false);
    expect(accessCodesMatch(`${accessCode} `, accessCode)).toBe(false);
  });

  it("creates a signed token that remains valid during the session", async () => {
    const token = await createAccessSessionToken(accessCode, now);
    expect(token).not.toContain(accessCode);
    await expect(isValidAccessSession(token, accessCode, now + 1_000)).resolves.toBe(
      true,
    );
  });

  it("rejects tampered, expired, and differently signed tokens", async () => {
    const token = await createAccessSessionToken(accessCode, now);
    const tampered = `${token.slice(0, -1)}${token.endsWith("0") ? "1" : "0"}`;

    await expect(isValidAccessSession(tampered, accessCode, now)).resolves.toBe(
      false,
    );
    await expect(isValidAccessSession(token, "another-code", now)).resolves.toBe(
      false,
    );
    await expect(
      isValidAccessSession(token, accessCode, now + 31 * 24 * 60 * 60 * 1000),
    ).resolves.toBe(false);
  });
});
