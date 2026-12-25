// Compares src/lib/sky.ts with published reference values. Run: npm run check:sky
import { MakeTime } from "astronomy-engine";
import { newMoons, skyAt, solarEclipses } from "../src/lib/sky.ts";

// NASA GSFC, eclipse.gsfc.nasa.gov/SEdecade/SEdecade2021.html
// Times are Terrestrial Dynamical Time (TD), which runs about 69 s ahead of UTC.
const NASA: [string, string][] = [
  ["2027-02-06T16:00:47Z", "annular"],
  ["2027-08-02T10:07:49Z", "total"],
  ["2028-01-26T15:08:58Z", "annular"],
  ["2028-07-22T02:56:39Z", "total"],
];

// US Naval Observatory, aa.usno.navy.mil/api/moon/phases/year?year=2027 (UT, to the minute)
const USNO_NEW_MOONS = [
  "2027-01-07T20:24Z",
  "2027-02-06T15:56Z",
  "2027-03-08T09:29Z",
  "2027-04-06T23:51Z",
  "2027-05-06T10:58Z",
  "2027-06-04T19:40Z",
  "2027-07-04T03:02Z",
  "2027-08-02T10:05Z",
  "2027-08-31T17:41Z",
  "2027-09-30T02:36Z",
  "2027-10-29T13:36Z",
  "2027-11-28T03:24Z",
  "2027-12-27T20:12Z",
];

// JPL Horizons, geocentric: UT, Moon longitude, Moon latitude, Sun longitude (degrees, ecliptic of date)
const JPL: [string, number, number, number][] = [
  ["2026-12-25T00:00Z", 106.5984, 2.9415, 273.1887],
  ["2027-01-24T00:00Z", 144.6135, -0.3752, 303.7509],
  ["2027-02-23T00:00Z", 181.328, -3.4532, 334.1326],
  ["2027-03-25T00:00Z", 216.4928, -5.0098, 4.1169],
  ["2027-04-24T00:00Z", 250.1541, -4.6286, 33.6049],
  ["2027-05-24T00:00Z", 282.6652, -2.6321, 62.6318],
  ["2027-06-23T00:00Z", 314.7306, 0.2485, 91.3442],
  ["2027-07-23T00:00Z", 347.2888, 3.1001, 119.9571],
  ["2027-08-22T00:00Z", 21.2533, 4.942, 148.7062],
  ["2027-09-21T00:00Z", 57.1721, 4.9168, 177.7988],
  ["2027-10-21T00:00Z", 94.9526, 2.7371, 207.3661],
  ["2027-11-20T00:00Z", 133.885, -0.805, 237.4225],
  ["2027-12-20T00:00Z", 172.8943, -3.995, 267.8489],
];

let failed = false;
function report(label: string, worst: number, limit: number, unit: string) {
  const ok = worst <= limit;
  if (!ok) failed = true;
  console.log(`${ok ? "ok  " : "FAIL"} ${label}: worst difference ${worst.toFixed(4)} ${unit} (limit ${limit})`);
}

const start = new Date("2026-12-25T00:00Z");
const J2000 = Date.UTC(2000, 0, 1, 12);

const eclipses = solarEclipses(start, NASA.length);
report(
  "Eclipse peaks vs NASA",
  Math.max(...NASA.map(([td], i) => Math.abs(J2000 + MakeTime(eclipses[i].peak).tt * 86_400_000 - Date.parse(td)) / 1000)),
  60,
  "s",
);
const kinds = NASA.filter(([, kind], i) => eclipses[i].kind !== kind).length;
report("Eclipse types vs NASA", kinds, 0, "wrong");

const moons = newMoons(start, USNO_NEW_MOONS.length);
report(
  "New moons vs USNO",
  Math.max(...USNO_NEW_MOONS.map((t, i) => Math.abs(moons[i].getTime() - Date.parse(t)) / 1000)),
  60,
  "s",
);

const wrap = (d: number) => Math.abs(((((d + 180) % 360) + 360) % 360) - 180);
report("Moon-Sun angle vs JPL", Math.max(...JPL.map(([t, moon, , sun]) => wrap(skyAt(new Date(t)).elongation - (moon - sun)))), 0.02, "deg");
report("Moon latitude vs JPL", Math.max(...JPL.map(([t, , lat]) => Math.abs(skyAt(new Date(t)).moonLatitude - lat))), 0.02, "deg");

process.exit(failed ? 1 : 0);
