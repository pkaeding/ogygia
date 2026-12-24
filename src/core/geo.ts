import { DEG, clamp, cross, dot, norm, turn, type Vec3 } from './vec';
export interface LatLon { lat: number; lon: number }
export const EARTH_KM = 6371.0088;
/** Unit vector with y to the north pole and longitude 0 on +x, 90 E on -z (three.js' sphere mapping). */
export const toVec = ({ lat, lon }: LatLon): Vec3 => [Math.cos(lat * DEG) * Math.cos(lon * DEG), Math.sin(lat * DEG), -Math.cos(lat * DEG) * Math.sin(lon * DEG)];
export const toLatLon = (v: Vec3): LatLon => { const n = norm(v); return { lat: Math.asin(clamp(n[1], -1, 1)) / DEG, lon: Math.atan2(-n[2], n[0]) / DEG }; };
export function distanceKm(a: LatLon, b: LatLon): number { const u = toVec(a), v = toVec(b); return Math.atan2(Math.hypot(...cross(u, v)), dot(u, v)) * EARTH_KM; }
/** Bearing from a to b along the shortest way, degrees from north. */
export function heading(a: LatLon, b: LatLon): number {
  const d = (b.lon - a.lon) * DEG, p = a.lat * DEG, q = b.lat * DEG;
  return turn(Math.atan2(Math.sin(d) * Math.cos(q), Math.cos(p) * Math.sin(q) - Math.sin(p) * Math.cos(q) * Math.cos(d)) / DEG);
}
/** How far a place lies from the great circle whose axis is `pole`, km. */
export const offCircleKm = (pole: Vec3, p: LatLon): number => Math.abs(Math.asin(clamp(dot(pole, toVec(p)), -1, 1))) * EARTH_KM;
export const circleThrough = (a: LatLon, b: LatLon): Vec3 => norm(cross(toVec(a), toVec(b)));
/** Points along the shortest way, lifted in the middle by `lift` radii. */
export function arc(a: LatLon, b: LatLon, n = 48, lift = 0.15): Vec3[] {
  const u = toVec(a), v = toVec(b), w = Math.acos(clamp(dot(u, v), -1, 1)), s = Math.sin(w) || 1;
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, p = Math.sin((1 - t) * w) / s, q = Math.sin(t * w) / s, r = 1 + lift * Math.sin(Math.PI * t);
    return [0, 1, 2].map((k) => (w < 1e-6 ? u[k]! : p * u[k]! + q * v[k]!) * r) as Vec3;
  });
}
