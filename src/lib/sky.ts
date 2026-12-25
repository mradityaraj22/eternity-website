import {
  Body,
  EclipticGeoMoon,
  GeoVector,
  NextGlobalSolarEclipse,
  SearchGlobalSolarEclipse,
  SearchMoonPhase,
  SunPosition,
} from "astronomy-engine";

/**
 * Everything the site knows about the sky.
 * Positions are geocentric: seen from the centre of the Earth, not from the visitor's town.
 * `npm run check:sky` compares these functions with NASA, USNO and JPL.
 */

const KM_PER_AU = 149_597_870.7;
const SUN_RADIUS_KM = 695_700;
const MOON_RADIUS_KM = 1_737.4;
const DAY_MS = 86_400_000;

/** Average speed at which the Moon pulls ahead of the Sun. */
const MOON_DEGREES_PER_DAY = 360 / 29.530588;

const degrees = (radians: number) => (radians * 180) / Math.PI;

/**
 * The library's own MoonPhase ignores the 8 minutes sunlight takes to reach us,
 * which puts new moons about 40 seconds late. SunPosition corrects for it.
 */
function elongationAt(date: Date, moonLongitude: number): number {
  return (moonLongitude - SunPosition(date).elon + 360) % 360;
}

export type Sky = {
  /** How far the Moon has moved ahead of the Sun: 0 is new moon, 180 is full moon. */
  elongation: number;
  /** Degrees the Moon is north (+) or south (-) of the Sun's path. */
  moonLatitude: number;
  /** Apparent widths in degrees. */
  moonWidth: number;
  sunWidth: number;
};

export function skyAt(date: Date): Sky {
  const moon = EclipticGeoMoon(date);
  const sunKm = GeoVector(Body.Sun, date, true).Length() * KM_PER_AU;
  return {
    elongation: elongationAt(date, moon.lon),
    moonLatitude: moon.lat,
    moonWidth: 2 * degrees(Math.asin(MOON_RADIUS_KM / (moon.dist * KM_PER_AU))),
    sunWidth: 2 * degrees(Math.asin(SUN_RADIUS_KM / sunKm)),
  };
}

export type SolarEclipse = {
  kind: "partial" | "annular" | "total";
  /** Moment of greatest eclipse, somewhere on Earth. */
  peak: Date;
};

/** Solar eclipses anywhere on Earth whose peak is after `from`. */
export function solarEclipses(from: Date, count: number): SolarEclipse[] {
  const found: SolarEclipse[] = [];
  let next = SearchGlobalSolarEclipse(from);
  while (found.length < count) {
    if (next.peak.date > from) {
      found.push({ kind: next.kind as SolarEclipse["kind"], peak: next.peak.date });
    }
    next = NextGlobalSolarEclipse(next.peak);
  }
  return found;
}

/** New moons after `from`. */
export function newMoons(from: Date, count: number): Date[] {
  const found: Date[] = [];
  let start = from;
  while (found.length < count) {
    const estimate = SearchMoonPhase(0, start, 40);
    if (!estimate) throw new Error("No new moon found within 40 days");
    const { date } = estimate;
    const elongation = elongationAt(date, EclipticGeoMoon(date).lon);
    const past = elongation > 180 ? elongation - 360 : elongation;
    const exact = new Date(date.getTime() - (past / MOON_DEGREES_PER_DAY) * DAY_MS);
    if (exact > from) found.push(exact);
    start = new Date(exact.getTime() + DAY_MS);
  }
  return found;
}
