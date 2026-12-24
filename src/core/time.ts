/** Years are astronomical: 0 is 1 BC, -1 is 2 BC. */
/** Astronomical year for a year BC. */
export const bc = (year: number): number => 1 - year;
export const NOW = 2026;
export function yearText(year: number): string {
  const y = Math.round(year);
  const n = y <= 0 ? 1 - y : y;
  const s = n >= 10000 ? n.toLocaleString('en-GB') : String(n);
  return y <= 0 ? `${s} BC` : y < 1000 ? `AD ${s}` : s;
}
/** A span of years, saying the era once when it can: "2600 to 2500 BC". */
export function spanText(from: number, to: number): string {
  if (from === to) return yearText(from);
  const a = yearText(from), b = yearText(to);
  return from <= 0 && to <= 0 ? `${a.replace(' BC', '')} to ${b}` : `${a} to ${b}`;
}
/** Rounded to fifty years before 100 BC, for sliders over deep time. */
export const aboutYear = (year: number): string => (year > -100 ? yearText(year) : yearText(1 - Math.round((1 - year) / 50) * 50));

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const LENGTHS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
/** Seasons count from the March equinox, day 0 (20 March), so they stay put however far back you go. */
export function dayText(day: number): string {
  let d = (Math.round(day) + 78 + 365 * 2) % 365;
  for (let m = 0; m < 12; m++) { if (d < LENGTHS[m]!) return `${d + 1} ${MONTHS[m]}`; d -= LENGTHS[m]!; }
  return '';
}
export function hourText(hour: number): string {
  const m = Math.round((((hour % 24) + 24) % 24) * 60) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
}
