import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

const TOKEN_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

function getAuthSecret() {
  const secret = process.env.AUTH_SECRET || process.env.MONGODB_URI;
  if (!secret) {
    throw new Error("Please define AUTH_SECRET (or MONGODB_URI) in .env.local");
  }
  return secret;
}

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string) {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const candidate = scryptSync(password, salt, 64);
  const storedBuf = Buffer.from(hash, "hex");
  if (storedBuf.length !== candidate.length) return false;
  return timingSafeEqual(storedBuf, candidate);
}

type SessionPayload = {
  sub: string;
  email: string;
  exp: number;
};

function base64url(input: string | Buffer) {
  const buf = typeof input === "string" ? Buffer.from(input, "utf8") : input;
  return buf.toString("base64url");
}

function sign(data: string) {
  return createHmac("sha256", getAuthSecret()).update(data).digest("base64url");
}

export function createSessionToken(payload: { sub: string; email: string }) {
  const full: SessionPayload = { ...payload, exp: Math.floor(Date.now() / 1000) + TOKEN_TTL_SECONDS };
  const body = base64url(JSON.stringify(full));
  const sig = sign(body);
  return `${body}.${sig}`;
}

export function verifySessionToken(token: string | undefined | null): SessionPayload | null {
  if (!token) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const expected = sign(body);
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as SessionPayload;
    if (!parsed.sub || !parsed.email || !parsed.exp) return null;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function createPasswordResetToken() {
  const raw = randomBytes(32).toString("hex");
  const hash = createHmac("sha256", getAuthSecret()).update(raw).digest("hex");
  return { raw, hash };
}

export function hashResetToken(raw: string) {
  return createHmac("sha256", getAuthSecret()).update(raw).digest("hex");
}

export function createEmailVerificationToken() {
  const raw = randomBytes(32).toString("hex");
  const hash = createHmac("sha256", getAuthSecret()).update(raw).digest("hex");
  return { raw, hash };
}

export function hashEmailVerificationToken(raw: string) {
  return createHmac("sha256", getAuthSecret()).update(raw).digest("hex");
}

export const sessionCookie = {
  name: "tv_session",
  options: {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: TOKEN_TTL_SECONDS,
  },
};
