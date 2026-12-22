import Link from "next/link";
import OrbitMap from "@/components/OrbitMap";

// Well-known orbits, shown as examples on the home page
const EXAMPLES = [
  { _id: "iss", name: "Space station", altitudeKm: 420, status: "Active" },
  { _id: "earth", name: "Earth imaging", altitudeKm: 800, status: "Standby" },
  { _id: "gps", name: "Navigation", altitudeKm: 20180, status: "Active" },
  { _id: "geo", name: "Television", altitudeKm: 35786, status: "Maintenance" },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-text">
            <h1>Astra Nexus</h1>
            <p className="hero-title">Space operations &amp; orbital management system</p>
            <p>
              Keep a record of your satellites, plan their missions and look after the ground
              stations that talk to them.
            </p>
            <Link className="button button-signal" href="/dashboard">Open dashboard</Link>
          </div>
          <OrbitMap satellites={EXAMPLES} />
        </div>
      </section>

      <section className="page home-sections">
        <article>
          <h2><Link href="/satellites">Satellites</Link></h2>
          <p>Enter a height and the system works out the orbit type, speed and time for one lap of Earth.</p>
        </article>
        <article>
          <h2><Link href="/missions">Missions</Link></h2>
          <p>Schedule launches, inspections and orbit changes, each linked to one satellite.</p>
        </article>
        <article>
          <h2><Link href="/stations">Ground stations</Link></h2>
          <p>Save where each station is, which radio band it uses and whether it is online.</p>
        </article>
      </section>
    </>
  );
}
