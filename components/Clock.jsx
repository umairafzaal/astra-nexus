"use client";

import { useEffect, useState } from "react";

// Live clock. Give it timeZone="UTC" for UTC, or nothing for local time.
export default function Clock({ label, timeZone, showDate = false }) {
  // Starts empty because the server and the browser have different times
  const [now, setNow] = useState(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer); // stop the timer when the clock is removed
  }, []);

  const time = now ? now.toLocaleTimeString("en-GB", { timeZone }) : "--:--:--";
  const date = now
    ? now.toLocaleDateString("en-GB", { timeZone, weekday: "long", day: "numeric", month: "long", year: "numeric" })
    : "\u00a0";

  return (
    <div className={showDate ? "clock clock-large" : "clock"}>
      <span className="clock-label">{label}</span>
      <time className="clock-time">{time}</time>
      {showDate && <span className="clock-date">{date}</span>}
    </div>
  );
}
