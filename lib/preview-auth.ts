export const PREVIEW_COOKIE_NAME = "apg_site_preview";
export const PREVIEW_SESSION_SECONDS = 60 * 60 * 12;

const encoder = new TextEncoder();

function toHex(bytes: ArrayBuffer) {
  return Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function signature(value: string, secret: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return toHex(await crypto.subtle.sign("HMAC", key, encoder.encode(value)));
}

function constantTimeEqual(left: string, right: string) {
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) {
    difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }
  return difference === 0;
}

export function isComingSoonEnabled() {
  return process.env.COMING_SOON_ENABLED !== "false";
}

export async function createPreviewSession(secret: string) {
  const expiresAt = Math.floor(Date.now() / 1000) + PREVIEW_SESSION_SECONDS;
  const nonce = crypto.randomUUID();
  const payload = `${expiresAt}.${nonce}`;
  return `${payload}.${await signature(payload, secret)}`;
}

export async function verifyPreviewSession(value: string | undefined, secret: string | undefined) {
  if (!value || !secret) return false;
  const parts = value.split(".");
  if (parts.length !== 3) return false;

  const [expiresAt, nonce, suppliedSignature] = parts;
  if (!/^\d+$/.test(expiresAt) || !nonce || Number(expiresAt) <= Math.floor(Date.now() / 1000)) return false;

  const expectedSignature = await signature(`${expiresAt}.${nonce}`, secret);
  return constantTimeEqual(suppliedSignature, expectedSignature);
}
