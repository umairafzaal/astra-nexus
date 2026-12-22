import { createHash, createHmac, timingSafeEqual } from "node:crypto";

// Signed login cookie. No password is ever stored in the browser.
export const COOKIE = "astra_session";
export const MAX_AGE = 60 * 60 * 8; // 8 hours

// Login stays closed until both values are set and long enough.
export function configured() {
  return (process.env.ADMIN_PASSWORD?.length ?? 0) >= 12 && (process.env.SESSION_SECRET?.length ?? 0) >= 32;
}

// The password is part of the key, so changing it logs everyone out.
const sign = (value) =>
  createHmac("sha256", `${process.env.SESSION_SECRET}:${process.env.ADMIN_PASSWORD}`).update(value).digest("hex");

const same = (a, b) =>
  timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

export const checkPassword = (password) =>
  typeof password === "string" && same(password, process.env.ADMIN_PASSWORD);

export function createToken() {
  const expires = String(Date.now() + MAX_AGE * 1000);
  return `${expires}.${sign(expires)}`;
}

export function validToken(token) {
  if (!configured() || !token) return false;
  const [expires, signature] = token.split(".");
  return Boolean(signature) && Number(expires) > Date.now() && same(signature, sign(expires));
}
