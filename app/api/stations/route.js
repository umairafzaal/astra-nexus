import { withApi } from "@/middlewares/withApi";
import { jsonBody } from "@/middlewares/jsonBody";
import { sendJson } from "@/lib/json";
import Station from "@/models/Station";

const FIELDS = ["name", "country", "latitude", "longitude", "band", "status"];

// GET /api/stations - read all
export const GET = withApi(() => {
  return Station.find()
    .sort({ name: 1 })
    .then((items) => sendJson(items));
});

// POST /api/stations - create one
export const POST = withApi((request) => {
  return jsonBody(request, FIELDS)
    .then((body) => Station.create(body))
    .then((item) => sendJson(item, 201));
});
