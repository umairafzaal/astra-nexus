import { withApi } from "@/middlewares/withApi";
import { sendJson } from "@/lib/json";
import Satellite from "@/models/Satellite";
import Mission from "@/models/Mission";
import Station from "@/models/Station";

// GET /api/stats - totals for the dashboard
export const GET = withApi(() => {
  return Promise.all([
    Satellite.countDocuments(),
    Satellite.countDocuments({ status: "Active" }),
    Mission.countDocuments({ status: { $in: ["Planned", "In progress"] } }),
    Station.countDocuments(),
    Station.countDocuments({ status: "Online" }),
  ]).then(([satellites, activeSatellites, openMissions, stations, onlineStations]) =>
    sendJson({ satellites, activeSatellites, openMissions, stations, onlineStations })
  );
});
