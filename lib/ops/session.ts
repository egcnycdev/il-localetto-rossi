// Edge-compatible session signing/verification for the /ops console.
// Uses Web Crypto (crypto.subtle) only so it runs in both middleware (edge)
// and Node server components / actions. No external DB — demo-grade.

export type Role = "owner" | "manager" | "staff";

export interface SessionPayload {
  email: string;
  name: string;
  role: Role;
  iat: number; // issued-at (epoch seconds)
}

export const OPS_COOKIE = "rossi_ops_session";
export const OPS_SESSION_MAX_AGE = 60 * 60 * 8; // 8 hours

const DEV_FALLBACK_SECRET = "rossi-ops-dev-secret-do-not-use-in-prod";

function secret(): string {
  return process.env.OPS_SESSION_SECRET || DEV_FALLBACK_SECRET;
}

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(value: string): Uint8Array {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(padded + "=".repeat((4 - (padded.length % 4)) % 4));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

// Copy into a fresh ArrayBuffer so the type is unambiguously BufferSource
// across TS lib versions (avoids Uint8Array<ArrayBufferLike> narrowing issues).
function ab(bytes: Uint8Array): ArrayBuffer {
  const out = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(out).set(bytes);
  return out;
}

async function hmacKey(): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    ab(encoder.encode(secret())),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

export async function signSession(payload: SessionPayload): Promise<string> {
  const data = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const key = await hmacKey();
  const sig = await crypto.subtle.sign("HMAC", key, ab(encoder.encode(data)));
  return `${data}.${toBase64Url(new Uint8Array(sig))}`;
}

export async function verifySession(token: string | undefined | null): Promise<SessionPayload | null> {
  if (!token) return null;
  const dot = token.indexOf(".");
  if (dot < 0) return null;
  const data = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  if (!data || !sig) return null;

  let valid = false;
  try {
    const key = await hmacKey();
    valid = await crypto.subtle.verify("HMAC", key, ab(fromBase64Url(sig)), ab(encoder.encode(data)));
  } catch {
    return null;
  }
  if (!valid) return null;

  try {
    const parsed = JSON.parse(decoder.decode(fromBase64Url(data))) as SessionPayload;
    if (!parsed || typeof parsed.email !== "string" || typeof parsed.role !== "string") return null;
    if (parsed.iat && Date.now() / 1000 - parsed.iat > OPS_SESSION_MAX_AGE) return null;
    return parsed;
  } catch {
    return null;
  }
}
