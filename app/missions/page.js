"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import CrudManager from "@/components/CrudManager";
import StatusBadge from "@/components/StatusBadge";
import { apiRequest } from "@/lib/api";
import { formatDateTime, toInputDateTime } from "@/lib/format";
import { MISSION_PRIORITY, MISSION_STATUS, MISSION_TYPES } from "@/lib/options";

const toOptions = (list) => list.map((value) => ({ value, label: value }));

const COLUMNS = [
  { label: "Mission", render: (item) => <><strong>{item.title}</strong><small>{item.type}</small></> },
  { label: "Satellite", render: (item) => item.satellite?.name ?? "Not found" },
  { label: "Scheduled", render: (item) => formatDateTime(item.scheduledAt) },
  { label: "Priority", render: (item) => item.priority },
  { label: "Status", render: (item) => <StatusBadge status={item.status} /> },
];

// The form needs only the satellite's id, and the date in input format
function toForm(item) {
  return { ...item, satellite: item.satellite?._id, scheduledAt: toInputDateTime(item.scheduledAt) };
}

function toBody(form) {
  return { ...form, scheduledAt: form.scheduledAt ? new Date(form.scheduledAt).toISOString() : "" };
}

export default function MissionsPage() {
  const [satellites, setSatellites] = useState(null);

  // The satellites fill the dropdown in the form
  useEffect(() => {
    apiRequest("/api/satellites")
      .then(setSatellites)
      .catch(() => setSatellites(null)); // the list below shows the same error
  }, []);

  const fields = [
    { name: "title", label: "Title", maxLength: 100 },
    { name: "satellite", label: "Satellite", options: (satellites ?? []).map((item) => ({ value: item._id, label: item.name })) },
    { name: "type", label: "Type", options: toOptions(MISSION_TYPES) },
    { name: "scheduledAt", label: "Date and time", type: "datetime-local", hint: "In your local time" },
    { name: "priority", label: "Priority", initial: "Medium", options: toOptions(MISSION_PRIORITY) },
    { name: "status", label: "Status", initial: "Planned", options: toOptions(MISSION_STATUS) },
  ];

  return (
    <div className="page">
      <h1>Missions</h1>
      <p className="page-intro">Every mission belongs to one satellite. The earliest is at the top.</p>
      {satellites?.length === 0 && (
        <p className="notice">A mission needs a satellite. <Link href="/satellites">Add a satellite first</Link></p>
      )}
      <CrudManager
        endpoint="/api/missions"
        itemName="mission"
        titleKey="title"
        fields={fields}
        columns={COLUMNS}
        toForm={toForm}
        toBody={toBody}
      />
    </div>
  );
}
