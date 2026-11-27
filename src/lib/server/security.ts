import "server-only";
import { createHmac, timingSafeEqual } from "crypto";

/** Simple in-memory sliding-window rate limiter (per server instance). */
const hits = new Map<string, number[]>();
export function rateLimit(key: string, limit = 8, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const arr = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  arr.push(now);
  hits.set(key, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length <= limit;
}

export function clientIp(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

/* ───── Admin session (signed cookie) ───── */
const SECRET = () => process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD || "";

export function adminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD);
}

export function checkPassword(input: string) {
  const pw = process.env.ADMIN_PASSWORD || "";
  if (!pw) return false;
  const a = Buffer.from(input);
  const b = Buffer.from(pw);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function signSession() {
  const exp = Date.now() + 1000 * 60 * 60 * 12; // 12h
  const sig = createHmac("sha256", SECRET()).update(String(exp)).digest("hex");
  return `${exp}.${sig}`;
}

export function verifySession(token: string | undefined) {
  if (!token || !SECRET()) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const expected = createHmac("sha256", SECRET()).update(exp).digest("hex");
  return sig.length === expected.length && timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
}
