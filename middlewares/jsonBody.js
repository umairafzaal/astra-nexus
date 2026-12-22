import { httpError } from "@/lib/json";

// Does the same job as express.json(): reads the request body as JSON.
// `fields` lists what the client may send. Anything else is ignored.
export function jsonBody(request, fields) {
  const type = request.headers.get("content-type") ?? "";
  if (!type.includes("application/json")) {
    return Promise.reject(httpError(415, "Send the data as application/json"));
  }

  return request
    .json()
    .catch(() => {
      throw httpError(400, "The JSON in the request is not valid");
    })
    .then((body) => {
      if (body === null || typeof body !== "object" || Array.isArray(body)) {
        throw httpError(400, "Send a JSON object");
      }
      const clean = {};
      for (const field of fields) {
        if (body[field] !== undefined) clean[field] = body[field];
      }
      return clean;
    });
}
