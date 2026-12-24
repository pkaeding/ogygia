/** Sea level since the last ice age, after Lambeck and others 2014 (doi:10.1073/pnas.1411762111). Thousands of years ago, metres. */
const CURVE: [number, number][] = [[22, -134], [21, -134], [18, -122], [16.5, -118], [14.6, -100], [14.1, -82], [12.5, -66], [11.5, -60], [8.2, -12], [6.7, -4], [4.2, -1], [0, 0], [-10, 0]];
export const SEA_NOTE = 'Read from the turning points described in the paper. Good to about 5 m, and to more than that on coasts that sink or rise.';
export function seaLevel(year: number): number {
  const k = (1950 - year) / 1000;
  for (let i = 1; i < CURVE.length; i++) {
    const [a, x] = CURVE[i - 1]!, [b, y] = CURVE[i]!;
    if (k >= b) return x + ((Math.min(a, k) - a) / (b - a)) * (y - x);
  }
  return 0;
}
/** Metres per century the sea was climbing. */
export const seaRise = (year: number): number => seaLevel(year + 50) - seaLevel(year - 50);
/** Share of the great ice sheets still standing beyond today's, 0..1: taken from the sea, which is where the ice went. */
export const iceShare = (year: number): number => Math.min(1, Math.max(0, -seaLevel(year) / 134));
