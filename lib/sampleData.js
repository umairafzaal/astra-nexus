// Made-up records, only for trying the website.
export const sampleSatellites = [
  { name: "Astra-1", operator: "Astra Nexus", altitudeKm: 420, inclinationDeg: 51.6, status: "Active" },
  { name: "Terra Watch", operator: "Earth Lab", altitudeKm: 705, inclinationDeg: 98.2, status: "Active" },
  { name: "Polar Scout", operator: "Astra Nexus", altitudeKm: 1200, inclinationDeg: 86.4, status: "Maintenance" },
  { name: "NavStar-7", operator: "Orbit Nav", altitudeKm: 20180, inclinationDeg: 55, status: "Active" },
  { name: "Skylink GEO", operator: "Skylink Media", altitudeKm: 35786, inclinationDeg: 0.1, status: "Standby" },
];

export function sampleMissions(idByName) {
  const inDays = (days) => new Date(Date.now() + days * 24 * 60 * 60 * 1000);
  return [
    { title: "Raise orbit by 5 km", satellite: idByName["Astra-1"], type: "Orbit adjustment", priority: "High", status: "Planned", scheduledAt: inDays(2) },
    { title: "Check solar panel", satellite: idByName["Polar Scout"], type: "Inspection", priority: "Medium", status: "In progress", scheduledAt: inDays(0) },
    { title: "Move to backup slot", satellite: idByName["Skylink GEO"], type: "Orbit adjustment", priority: "Low", status: "Planned", scheduledAt: inDays(9) },
  ];
}

export const sampleStations = [
  { name: "Karachi Ground", country: "Pakistan", latitude: 24.86, longitude: 67.0, band: "X-band", status: "Online" },
  { name: "Svalbard North", country: "Norway", latitude: 78.23, longitude: 15.39, band: "S-band", status: "Online" },
  { name: "Santiago South", country: "Chile", latitude: -33.15, longitude: -70.67, band: "Ka-band", status: "Maintenance" },
];
