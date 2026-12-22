"use client";

import { useEffect, useRef } from "react";
import { orbitalPeriodMinutes } from "@/lib/orbit";

const CENTER = 300;
const INNER = 92; // radius on screen for the lowest orbit (160 km)
const OUTER = 268; // radius on screen for the highest orbit
const MINUTES_PER_SECOND = 5; // 1 real second = 5 minutes in space

const COLORS = { Active: "#7df0c0", Standby: "#9cc4ff", Maintenance: "#ffb347", Retired: "#a9aed6" };

// Heights go from 160 km to over 36,000 km, so a log scale is used to fit them.
function screenRadius(altitudeKm, maxAltitude) {
  const part = Math.log(altitudeKm / 160) / Math.log(maxAltitude / 160);
  return INNER + (OUTER - INNER) * part;
}

export default function OrbitMap({ satellites, selectedId }) {
  const dots = useRef({});
  const maxAltitude = Math.max(36000, ...satellites.map((item) => item.altitudeKm));
  const showAllNames = satellites.length <= 8;

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame;

    function draw(time) {
      satellites.forEach((item, index) => {
        const node = dots.current[item._id];
        if (!node) return;
        const radius = screenRadius(item.altitudeKm, maxAltitude);
        const minutes = still ? 0 : (time / 1000) * MINUTES_PER_SECOND;
        // 2.4 spreads the starting points around the circle
        const angle = index * 2.4 - (2 * Math.PI * minutes) / orbitalPeriodMinutes(item.altitudeKm);
        const x = CENTER + radius * Math.cos(angle);
        const y = CENTER + radius * Math.sin(angle);
        node.setAttribute("transform", `translate(${x} ${y})`);
        node.style.visibility = "visible";
        // Keep the name inside the picture
        const text = node.querySelector("text");
        text.setAttribute("text-anchor", x > CENTER ? "end" : "start");
        text.setAttribute("x", x > CENTER ? -13 : 13);
      });
      if (!still) frame = requestAnimationFrame(draw);
    }

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [satellites, maxAltitude]);

  return (
    <figure className="orbit-map">
      <svg viewBox="0 0 600 600" role="img" aria-label={`Orbit map showing ${satellites.length} satellites around Earth`}>
        <defs>
          <radialGradient id="earth" cx="35%" cy="35%" r="75%">
            <stop offset="0" stopColor="#8ec5ff" />
            <stop offset="0.6" stopColor="#3f74e8" />
            <stop offset="1" stopColor="#2645b0" />
          </radialGradient>
        </defs>
        {satellites.map((item) => (
          <circle
            key={item._id}
            cx={CENTER}
            cy={CENTER}
            r={screenRadius(item.altitudeKm, maxAltitude)}
            className={item._id === selectedId ? "orbit orbit-selected" : "orbit"}
          />
        ))}
        <circle cx={CENTER} cy={CENTER} r="64" fill="url(#earth)" />
        <text x={CENTER} y={CENTER + 5} textAnchor="middle" className="earth-name">Earth</text>
        {satellites.map((item) => (
          <g
            key={item._id}
            style={{ visibility: "hidden" }}
            ref={(node) => {
              dots.current[item._id] = node;
            }}
          >
            <circle r={item._id === selectedId ? 10 : 7} fill={COLORS[item.status] ?? "#fff"} />
            <text y="5" className="satellite-name">
              {showAllNames || item._id === selectedId ? item.name : ""}
            </text>
          </g>
        ))}
      </svg>
      <figcaption>
        One second here is five minutes in space. Distances are squeezed so every orbit fits.
      </figcaption>
    </figure>
  );
}
