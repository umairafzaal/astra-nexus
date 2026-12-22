import Satellite from "@/models/Satellite";
import { httpError } from "@/lib/json";

// A mission must point to a satellite that really exists.
export function checkSatellite(body) {
  if (!body.satellite) return body;
  return Satellite.exists({ _id: body.satellite }).then((found) => {
    if (!found) throw httpError(400, "The chosen satellite does not exist");
    return body;
  });
}
