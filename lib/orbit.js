// Orbit maths for a circular orbit around Earth.
export const EARTH_RADIUS_KM = 6371;
const MU = 398600.4418; // Earth's gravitational parameter, km^3/s^2

// Kepler's third law: T = 2 * pi * sqrt(r^3 / mu)
export function orbitalPeriodMinutes(altitudeKm) {
  const r = EARTH_RADIUS_KM + altitudeKm;
  return (2 * Math.PI * Math.sqrt(r ** 3 / MU)) / 60;
}

// v = sqrt(mu / r)
export function orbitalSpeedKmS(altitudeKm) {
  return Math.sqrt(MU / (EARTH_RADIUS_KM + altitudeKm));
}

export function orbitTypeFor(altitudeKm) {
  if (altitudeKm < 2000) return "LEO";
  if (Math.abs(altitudeKm - 35786) <= 200) return "GEO";
  if (altitudeKm < 35786) return "MEO";
  return "HEO";
}
