import { NextResponse } from "next/server";

// JSON functions: every API answer has the same shape.
//   success -> { success: true,  data }
//   failure -> { success: false, message, errors? }

export function sendJson(data, status = 200) {
  return NextResponse.json({ success: true, data }, { status });
}

export function sendError(message, status = 500, errors) {
  return NextResponse.json({ success: false, message, errors }, { status });
}

// An error that already knows its HTTP status, e.g. httpError(404, "Not found")
export function httpError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}
