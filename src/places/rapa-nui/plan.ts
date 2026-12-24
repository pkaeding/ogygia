/** Where things stand. Shared by the scene and nothing else. */
const RAD = Math.PI / 180;
/** The platform of Tongariki, read off the satellite picture: its middle, and the way the statues face. */
const FACE = 303;
export const AHU = { x: 28, z: -17, /** Bearing of the long side. */ turn: FACE - 270, spin: (180 - FACE) * RAD, nx: Math.sin(FACE * RAD), nz: -Math.cos(FACE * RAD) };
/** Metres along the platform (plus is to the right as you face the statues) and metres inland of it. */
export const at = (u: number, n: number): [number, number] => [AHU.x + AHU.nz * u + AHU.nx * n, AHU.z - AHU.nx * u + AHU.nz * n];
/** The part of Rano Raraku drawn in fine detail. */
export const QUARRY = { x0: -1310, x1: -800, z0: -420, z1: 200 };
