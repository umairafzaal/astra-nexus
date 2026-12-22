import { withApi } from "@/middlewares/withApi";
import { jsonBody } from "@/middlewares/jsonBody";
import { sendJson } from "@/lib/json";
import Satellite from "@/models/Satellite";

const FIELDS = ["name", "operator", "altitudeKm", "inclinationDeg", "status"];

// GET /api/satellites - read all
export const GET = withApi(() => {
  return Satellite.find()
    .sort({ altitudeKm: 1 })
    .then((items) => sendJson(items));
});

// POST /api/satellites - create one
export const POST = withApi((request) => {
  return jsonBody(request, FIELDS)
    .then((body) => Satellite.create(body))
    .then((item) => sendJson(item, 201));
});
