import { readFileSync } from 'node:fs';
export const PHOTOS = JSON.parse(readFileSync('src/content/photos.json', 'utf8')) as { place: string; stop: string; by: string; licence: string }[];
