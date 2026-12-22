"use client";

import CrudManager from "@/components/CrudManager";
import StatusBadge from "@/components/StatusBadge";
import { formatNumber, formatPeriod } from "@/lib/format";
import { SATELLITE_STATUS } from "@/lib/options";
import { orbitalPeriodMinutes, orbitalSpeedKmS } from "@/lib/orbit";

const FIELDS = [
  { name: "name", label: "Name", maxLength: 60 },
  { name: "operator", label: "Operator", maxLength: 80 },
  { name: "altitudeKm", label: "Altitude (km)", type: "number", step: "any", hint: "Height above the ground, from 160 to 400,000" },
  { name: "inclinationDeg", label: "Inclination (degrees)", type: "number", step: "any", hint: "Tilt from the equator, from 0 to 180" },
  { name: "status", label: "Status", initial: "Active", options: SATELLITE_STATUS.map((value) => ({ value, label: value })) },
];

const COLUMNS = [
  { label: "Name", render: (item) => <><strong>{item.name}</strong><small>{item.operator}</small></> },
  { label: "Orbit", render: (item) => item.orbitType },
  { label: "Altitude", number: true, render: (item) => `${formatNumber(item.altitudeKm)} km` },
  { label: "Tilt", number: true, render: (item) => `${item.inclinationDeg}°` },
  { label: "Speed", number: true, render: (item) => `${orbitalSpeedKmS(item.altitudeKm).toFixed(2)} km/s` },
  { label: "One orbit", number: true, render: (item) => formatPeriod(orbitalPeriodMinutes(item.altitudeKm)) },
  { label: "Status", render: (item) => <StatusBadge status={item.status} /> },
];

export default function SatellitesPage() {
  return (
    <div className="page">
      <h1>Satellites</h1>
      <p className="page-intro">Orbit type, speed and time for one orbit are worked out from the altitude, assuming a circular orbit.</p>
      <CrudManager endpoint="/api/satellites" itemName="satellite" titleKey="name" fields={FIELDS} columns={COLUMNS} />
    </div>
  );
}
