import { NextResponse } from "next/server";
import { corsHeaders } from "@/middlewares/cors";
import { COOKIE, validToken } from "@/lib/session";

// Runs before every page and API call. Without a valid login nothing opens.
export function proxy(request) {
  const { pathname } = request.nextUrl;
  const api = pathname.startsWith("/api/");
  const headers = api ? corsHeaders(request.headers.get("origin")) : {};

  if (request.method === "OPTIONS") return new NextResponse(null, { status: 204, headers });

  const open = pathname === "/login" || pathname === "/api/login";
  if (!open && !validToken(request.cookies.get(COOKIE)?.value)) {
    if (api) {
      return NextResponse.json({ success: false, message: "Access denied. Please log in." }, { status: 401, headers });
    }
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const response = NextResponse.next();
  for (const [name, value] of Object.entries(headers)) response.headers.set(name, value);
  return response;
}

export const config = { matcher: ["/((?!_next/static|_next/image|icon.svg).*)"] };
