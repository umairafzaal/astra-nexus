import { withApi } from "@/middlewares/withApi";
import { jsonBody } from "@/middlewares/jsonBody";
import { httpError, sendJson } from "@/lib/json";
import Satellite from "@/models/Satellite";
import Mission from "@/models/Mission";

const FIELDS = ["name", "operator", "altitudeKm", "inclinationDeg", "status"];

// GET /api/satellites/:id - read one
export const GET = withApi(async (request, { params }) => {
  const { id } = await params;
  return Satellite.findById(id).then((item) => {
    if (!item) throw httpError(404, "Satellite not found");
    return sendJson(item);
  });
});

// PUT /api/satellites/:id - update one
export const PUT = withApi(async (request, { params }) => {
  const { id } = await params;
  const body = await jsonBody(request, FIELDS);

  return Satellite.findById(id)
    .then((item) => {
      if (!item) throw httpError(404, "Satellite not found");
      item.set(body);
      return item.save(); // save() also checks the model's rules
    })
    .then((item) => sendJson(item));
});

// DELETE /api/satellites/:id - remove one
export const DELETE = withApi(async (request, { params }) => {
  const { id } = await params;
  return Mission.countDocuments({ satellite: id })
    .then((count) => {
      if (count > 0) {
        throw httpError(409, `This satellite has ${count} mission(s). Delete them first.`);
      }
      return Satellite.findByIdAndDelete(id);
    })
    .then((item) => {
      if (!item) throw httpError(404, "Satellite not found");
      return sendJson({ _id: id });
    });
});
