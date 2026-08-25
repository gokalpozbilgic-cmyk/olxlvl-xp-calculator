const SESSION_VERSION = "v1";
const SESSION_DURATION_MS = 30 * 24 * 60 * 60 * 1000;

export const ACCESS_COOKIE_NAME = "xp_service_access";
export const ACCESS_COOKIE_MAX_AGE = SESSION_DURATION_MS / 1000;

const encoder = new TextEncoder();

export function getConfiguredAccessCode(): string | null {
  const accessCode = process.env.SITE_ACCESS_CODE;
  return accessCode && accessCode.trim().length > 0 ? accessCode : null;
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function constantTimeEqual(left: string, right: string): boolean {
  const leftBytes = encoder.encode(left);
  const rightBytes = encoder.encode(right);
  const length = Math.max(leftBytes.length, rightBytes.length);
  let mismatch = leftBytes.length ^ rightBytes.length;

  for (let index = 0; index < length; index += 1) {
    mismatch |= (leftBytes[index] ?? 0) ^ (rightBytes[index] ?? 0);
  }

  return mismatch === 0;
}

async function sign(payload: string, accessCode: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(accessCode),
    { hash: "SHA-256", name: "HMAC" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
  return bytesToHex(new Uint8Array(signature));
}

export function accessCodesMatch(submittedCode: string, accessCode: string): boolean {
  return constantTimeEqual(submittedCode, accessCode);
}

export async function createAccessSessionToken(
  accessCode: string,
  now = Date.now(),
): Promise<string> {
  const payload = `${SESSION_VERSION}.${now + SESSION_DURATION_MS}`;
  return `${payload}.${await sign(payload, accessCode)}`;
}

export async function isValidAccessSession(
  token: string | undefined,
  accessCode: string,
  now = Date.now(),
): Promise<boolean> {
  if (!token) return false;

  const [version, expiresAtValue, providedSignature, ...extraParts] = token.split(".");
  if (
    version !== SESSION_VERSION ||
    !expiresAtValue ||
    !providedSignature ||
    extraParts.length > 0
  ) {
    return false;
  }

  const expiresAt = Number(expiresAtValue);
  if (!Number.isSafeInteger(expiresAt) || expiresAt <= now) return false;

  const payload = `${version}.${expiresAtValue}`;
  const expectedSignature = await sign(payload, accessCode);
  return constantTimeEqual(providedSignature, expectedSignature);
}
