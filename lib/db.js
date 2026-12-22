import mongoose from "mongoose";
import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

// Next.js reloads files while you develop. Keeping the connection on
// `globalThis` means we reuse one connection instead of opening many.
const cache = globalThis.mongooseCache ?? { promise: null };
globalThis.mongooseCache = cache;

export function connectDB() {
  // 1 = connected
  if (mongoose.connection.readyState === 1) return Promise.resolve(mongoose);

  // 0 = disconnected, so any old promise is no longer useful
  if (mongoose.connection.readyState === 0) cache.promise = null;

  if (!cache.promise) {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      const error = new Error("MONGODB_URI is missing. Add it to the .env.local file.");
      error.status = 503;
      return Promise.reject(error);
    }

    cache.promise = mongoose
      .connect(uri, { serverSelectionTimeoutMS: 5000 })
      .catch((error) => {
        cache.promise = null; // let the next request try again
        throw error;
      });
  }

  return cache.promise;
}
