import { withApi } from "@/middlewares/withApi";
import { jsonBody } from "@/middlewares/jsonBody";
import { httpError, sendJson } from "@/lib/json";
import Mission from "@/models/Mission";
import { checkSatellite } from "@/lib/checkSatellite";

const FIELDS = ["title", "satellite", "type", "priority", "status", "scheduledAt"];

// GET /api/missions/:id - read one
export const GET = withApi(async (request, { params }) => {
  const { id } = await params;
  return Mission.findById(id)
    .populate("satellite", "name orbitType")
    .then((item) => {
      if (!item) throw httpError(404, "Mission not found");
      return sendJson(item);
    });
});

// PUT /api/missions/:id - update one
export const PUT = withApi(async (request, { params }) => {
  const { id } = await params;
  const body = await jsonBody(request, FIELDS).then(checkSatellite);

  return Mission.findById(id)
    .then((item) => {
      if (!item) throw httpError(404, "Mission not found");
      item.set(body);
      return item.save(); // save() also checks the model's rules
    })
    .then((item) => sendJson(item));
});

// DELETE /api/missions/:id - remove one
export const DELETE = withApi(async (request, { params }) => {
  const { id } = await params;
  return Mission.findByIdAndDelete(id).then((item) => {
    if (!item) throw httpError(404, "Mission not found");
    return sendJson({ _id: id });
  });
});
