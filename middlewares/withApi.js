import { connectDB } from "@/lib/db";
import { errorHandler } from "./errorHandler";

// Custom middleware that wraps every API handler. In order, it:
//   1. connects to MongoDB
//   2. runs the handler
//   3. catches any error and sends it to errorHandler
//   4. logs the method, path, status and time taken
export function withApi(handler) {
  return function (request, context) {
    const start = Date.now();

    return connectDB()
      .then(() => handler(request, context))
      .catch(errorHandler)
      .then((response) => {
        const path = new URL(request.url).pathname;
        console.log(`[API] ${request.method} ${path} ${response.status} ${Date.now() - start}ms`);
        return response;
      });
  };
}
