import { withApi } from "@/middlewares/withApi";
import { jsonBody } from "@/middlewares/jsonBody";
import { sendJson } from "@/lib/json";
import Mission from "@/models/Mission";
import { checkSatellite } from "@/lib/checkSatellite";

const FIELDS = ["title", "satellite", "type", "priority", "status", "scheduledAt"];

// GET /api/missions - read all
export const GET = withApi(() => {
  return Mission.find()
    .populate("satellite", "name orbitType")
    .sort({ scheduledAt: 1 })
    .then((items) => sendJson(items));
});

// POST /api/missions - create one
export const POST = withApi((request) => {
  return jsonBody(request, FIELDS)
    .then(checkSatellite)
    .then((body) => Mission.create(body))
    .then((item) => sendJson(item, 201));
});
