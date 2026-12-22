import { sendJson, sendError } from "@/lib/json";
import { COOKIE, MAX_AGE, checkPassword, configured, createToken } from "@/lib/session";

// Basic brute-force limit. It is per server instance, so also add a Vercel Firewall rule.
const attempts = new Map();
const WINDOW = 15 * 60 * 1000;

const cookie = { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/" };

export async function POST(request) {
  if (!configured()) return sendError("Login is not set up on the server", 503);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  const now = Date.now();
  let entry = attempts.get(ip);
  if (!entry || now > entry.reset) entry = { count: 0, reset: now + WINDOW };
  if (entry.count >= 5) return sendError("Too many attempts. Try again in 15 minutes.", 429);

  const body = await request.json().catch(() => null);
  if (!checkPassword(body?.password)) {
    attempts.set(ip, { ...entry, count: entry.count + 1 });
    return sendError("Wrong password", 401);
  }

  attempts.delete(ip);
  const response = sendJson({ message: "Logged in" });
  response.cookies.set(COOKIE, createToken(), cookie);
  return response;
}

export function DELETE() {
  const response = sendJson({ message: "Logged out" });
  response.cookies.set(COOKIE, "", { ...cookie, maxAge: 0 });
  return response;
}
