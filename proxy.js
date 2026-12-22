import { NextResponse } from "next/server";
import { corsHeaders } from "@/middlewares/cors";

// GLOBAL MIDDLEWARE
// Next.js 16 renamed the file "middleware.js" to "proxy.js". It is the same
// thing: this runs before every request that matches the config below.
export function proxy(request) {
  const headers = corsHeaders(request.headers.get("origin"));

  // Browsers send OPTIONS first to ask "am I allowed?"
  if (request.method === "OPTIONS") {
    return new NextResponse(null, { status: 204, headers });
  }

  const response = NextResponse.next();
  for (const [name, value] of Object.entries(headers)) response.headers.set(name, value);
  return response;
}

export const config = { matcher: "/api/:path*" };
