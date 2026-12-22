"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Button from "@/components/Button";
import Clock from "@/components/Clock";
import OrbitMap from "@/components/OrbitMap";
import StatusBadge from "@/components/StatusBadge";
import { apiRequest } from "@/lib/api";
import { formatDateTime, formatNumber } from "@/lib/format";

export default function DashboardPage() {
  const [data, setData] = useState(null); // { stats, satellites, missions }
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [adding, setAdding] = useState(false);

  function loadDashboard() {
    setError("");
    // Three GET requests at the same time
    return Promise.all([
      apiRequest("/api/stats"),
      apiRequest("/api/satellites"),
      apiRequest("/api/missions"),
    ])
      .then(([stats, satellites, missions]) => setData({ stats, satellites, missions }))
      .catch((err) => setError(err.message));
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  function addSampleData() {
    setAdding(true);
    apiRequest("/api/seed", "POST", {})
      .then(loadDashboard)
      .catch((err) => setError(err.message))
      .finally(() => setAdding(false));
  }

  const openMissions = (data?.missions ?? []).filter((item) =>
    ["Planned", "In progress"].includes(item.status)
  );
  const isEmpty = data && data.stats.satellites + data.missions.length + data.stats.stations === 0;

  return (
    <div className="page">
      <div className="dashboard-head">
        <h1>Dashboard</h1>
        <Clock label="Mission time (UTC)" timeZone="UTC" showDate />
        <Clock label="Your local time" showDate />
      </div>

      {error && (
        <div className="notice notice-bad" role="alert">
          <p>{error}</p>
          <Button variant="quiet" onClick={loadDashboard}>Try again</Button>
        </div>
      )}

      {!data && !error && <p className="notice">Loading…</p>}

      {isEmpty && (
        <div className="notice">
          <p>The database is empty. Add your own records from the menu, or start with sample data.</p>
          <Button onClick={addSampleData} disabled={adding}>
            {adding ? "Adding…" : "Add sample data"}
          </Button>
        </div>
      )}

      {data && !isEmpty && (
        <>
          <section className="orbit-panel">
            <OrbitMap satellites={data.satellites} selectedId={selectedId} />
            <div>
              <h2>{data.stats.activeSatellites} of {data.stats.satellites} satellites active</h2>
              <p>Choose a satellite to highlight its orbit.</p>
              <ul className="orbit-list">
                {data.satellites.map((item) => (
                  <li key={item._id}>
                    <button
                      type="button"
                      aria-pressed={item._id === selectedId}
                      onClick={() => setSelectedId(item._id)}
                      onMouseEnter={() => setSelectedId(item._id)}
                      onFocus={() => setSelectedId(item._id)}
                    >
                      <span className="orbit-list-name">{item.name}</span>
                      <span>{formatNumber(item.altitudeKm)} km</span>
                      <StatusBadge status={item.status} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <div className="dashboard-lower">
            <section>
              <h2>{data.stats.openMissions} open missions</h2>
              {openMissions.length === 0 ? (
                <p>Nothing is scheduled. <Link href="/missions">Add a mission</Link></p>
              ) : (
                <ul className="mission-list">
                  {openMissions.slice(0, 5).map((item) => (
                    <li key={item._id}>
                      <span>{formatDateTime(item.scheduledAt)}</span>
                      <strong>{item.title}</strong>
                      <span>{item.satellite?.name}</span>
                      <StatusBadge status={item.status} />
                    </li>
                  ))}
                </ul>
              )}
            </section>
            <section>
              <h2>{data.stats.onlineStations} of {data.stats.stations} ground stations online</h2>
              <p><Link href="/stations">See all ground stations</Link></p>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
