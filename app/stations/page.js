"use client";

import CrudManager from "@/components/CrudManager";
import StatusBadge from "@/components/StatusBadge";
import { STATION_BANDS, STATION_STATUS } from "@/lib/options";

const FIELDS = [
  { name: "name", label: "Name", maxLength: 60 },
  { name: "country", label: "Country", maxLength: 60 },
  { name: "latitude", label: "Latitude", type: "number", step: "any", hint: "From -90 to 90. South is negative." },
  { name: "longitude", label: "Longitude", type: "number", step: "any", hint: "From -180 to 180. West is negative." },
  { name: "band", label: "Radio band", options: STATION_BANDS.map((value) => ({ value, label: value })) },
  { name: "status", label: "Status", initial: "Online", options: STATION_STATUS.map((value) => ({ value, label: value })) },
];

function position(item) {
  const lat = `${Math.abs(item.latitude).toFixed(2)}° ${item.latitude < 0 ? "S" : "N"}`;
  const lon = `${Math.abs(item.longitude).toFixed(2)}° ${item.longitude < 0 ? "W" : "E"}`;
  return `${lat}, ${lon}`;
}

const COLUMNS = [
  { label: "Name", render: (item) => <><strong>{item.name}</strong><small>{item.country}</small></> },
  { label: "Position", render: position },
  { label: "Band", render: (item) => item.band },
  { label: "Status", render: (item) => <StatusBadge status={item.status} /> },
];

export default function StationsPage() {
  return (
    <div className="page">
      <h1>Ground stations</h1>
      <p className="page-intro">The places on Earth that send commands to satellites and receive their data.</p>
      <CrudManager endpoint="/api/stations" itemName="station" titleKey="name" fields={FIELDS} columns={COLUMNS} />
    </div>
  );
}
