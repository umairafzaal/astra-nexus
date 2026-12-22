import { sendError } from "@/lib/json";

// Turns any error into a clear JSON answer with the right status code.
export function errorHandler(error) {
  // Errors we made ourselves with httpError()
  if (error.status) return sendError(error.message, error.status);

  // The model's rules were broken
  if (error.name === "ValidationError") {
    const errors = {};
    for (const [field, detail] of Object.entries(error.errors)) {
      errors[field] = detail.name === "CastError" ? "This value is not valid" : detail.message;
    }
    return sendError("Check the highlighted fields", 400, errors);
  }

  // The id in the URL is not a MongoDB id
  if (error.name === "CastError") return sendError("That id is not valid", 400);

  // 11000 = a unique field already has this value
  if (error.code === 11000) {
    const field = Object.keys(error.keyPattern ?? {})[0] ?? "name";
    return sendError("A record with this name already exists", 409, {
      [field]: "This is already in use",
    });
  }

  console.error("[API ERROR]", error);

  if (/^Mongo(oseServerSelection|Network|ServerSelection)/.test(error.name)) {
    return sendError("Cannot reach MongoDB. Check that it is running and that MONGODB_URI is correct.", 503);
  }

  return sendError("Something went wrong on the server", 500);
}
