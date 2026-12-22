import { withApi } from "@/middlewares/withApi";
import { jsonBody } from "@/middlewares/jsonBody";
import { httpError, sendJson } from "@/lib/json";
import Station from "@/models/Station";

const FIELDS = ["name", "country", "latitude", "longitude", "band", "status"];

// GET /api/stations/:id - read one
export const GET = withApi(async (request, { params }) => {
  const { id } = await params;
  return Station.findById(id).then((item) => {
    if (!item) throw httpError(404, "Station not found");
    return sendJson(item);
  });
});

// PUT /api/stations/:id - update one
export const PUT = withApi(async (request, { params }) => {
  const { id } = await params;
  const body = await jsonBody(request, FIELDS);

  return Station.findById(id)
    .then((item) => {
      if (!item) throw httpError(404, "Station not found");
      item.set(body);
      return item.save(); // save() also checks the model's rules
    })
    .then((item) => sendJson(item));
});

// DELETE /api/stations/:id - remove one
export const DELETE = withApi(async (request, { params }) => {
  const { id } = await params;
  return Station.findByIdAndDelete(id).then((item) => {
    if (!item) throw httpError(404, "Station not found");
    return sendJson({ _id: id });
  });
});
