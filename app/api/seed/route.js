import { withApi } from "@/middlewares/withApi";
import { jsonBody } from "@/middlewares/jsonBody";
import { httpError, sendJson } from "@/lib/json";
import { sampleMissions, sampleSatellites, sampleStations } from "@/lib/sampleData";
import Satellite from "@/models/Satellite";
import Mission from "@/models/Mission";
import Station from "@/models/Station";

// POST /api/seed - adds sample records, only when the database is empty
export const POST = withApi((request) => {
  return jsonBody(request, [])
    .then(() =>
      Promise.all([Satellite.countDocuments(), Mission.countDocuments(), Station.countDocuments()])
    )
    .then((counts) => {
      if (counts.some((count) => count > 0)) {
        throw httpError(409, "The database already has records, so no sample data was added");
      }
      return Satellite.create(sampleSatellites);
    })
    .then((satellites) => {
      const idByName = Object.fromEntries(satellites.map((item) => [item.name, item._id]));
      return Promise.all([Mission.create(sampleMissions(idByName)), Station.create(sampleStations)]);
    })
    .then(() => sendJson({ message: "Sample data added" }, 201));
});
