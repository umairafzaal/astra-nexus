export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="page prose">
      <h1>About Astra Nexus</h1>
      <p>
        Astra Nexus is a student project: a small system for running space operations. It keeps
        satellites, missions and ground stations in one place.
      </p>
      <h2>Orbit types</h2>
      <dl>
        <dt>LEO, low Earth orbit</dt>
        <dd>Below 2,000 km. One orbit takes about 90 minutes to 2 hours. Space stations fly here.</dd>
        <dt>MEO, medium Earth orbit</dt>
        <dd>From 2,000 km up to geostationary height. Navigation satellites use it.</dd>
        <dt>GEO, geostationary height</dt>
        <dd>Close to 35,786 km. One orbit takes about one day, so over the equator the satellite stays above one spot.</dd>
        <dt>HEO, high Earth orbit</dt>
        <dd>Anything above geostationary height.</dd>
      </dl>
      <h2>Built with</h2>
      <p>Next.js and React for the pages and the API, and MongoDB with Mongoose for the data.</p>
    </div>
  );
}
