// Signed session cookie for admin auth.
//
// Format: "1.<expiresAtMs>.<hex(hmacSha256(secret, "1.<expiresAtMs>"))>"
//
// Web Crypto only (works in both Node and Edge runtimes), so the same
// helpers are usable in middleware.ts and in server actions.

export const ADMIN_COOKIE = "hc_admin";
export const ADMIN_COOKIE_MAX_AGE = 30 * 24 * 60 * 60; // 30 days

const VERSION = "1";

async function getKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

function bufToHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function hexToBuf(hex: string): ArrayBuffer {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return bytes.buffer;
}

export async function signSession(secret: string): Promise<string> {
  const expiresAt = Date.now() + ADMIN_COOKIE_MAX_AGE * 1000;
  const payload = `${VERSION}.${expiresAt}`;
  const key = await getKey(secret);
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(payload)
  );
  return `${payload}.${bufToHex(sig)}`;
}

export async function verifySession(
  token: string | undefined,
  secret: string
): Promise<boolean> {
  if (!token || !secret) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [version, expiresStr, sigHex] = parts;
  if (version !== VERSION) return false;
  const expires = Number(expiresStr);
  if (!Number.isFinite(expires) || expires < Date.now()) return false;
  if (!/^[0-9a-f]+$/i.test(sigHex) || sigHex.length % 2 !== 0) return false;

  try {
    const key = await getKey(secret);
    return await crypto.subtle.verify(
      "HMAC",
      key,
      hexToBuf(sigHex),
      new TextEncoder().encode(`${version}.${expiresStr}`)
    );
  } catch {
    return false;
  }
}

// Constant-time string comparison for password checks.
export function safeCompare(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i++) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}
