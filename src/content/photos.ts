import type { V3 } from './types';
import list from './photos.json';
/** A real photograph of a place, pinned to a spot in the scene. Written by scripts/data/photos.mjs, never by hand. */
export interface Photo {
  id: string; place: string; stop: string;
  /** Our words: what you are looking at. */ caption: string; /** What the picture shows, for those who cannot see it. */ alt: string;
  /** Where the pin stands, as in `Stop`. Without it, where the camera looks. */ at?: V3;
  file: string; w: number; h: number;
  /** The title, author and licence, as its page on Wikimedia Commons gives them. */ title: string; by: string; licence: string; licenceUrl?: string; page: string;
}
export const PHOTOS = list as unknown as Photo[];
export const photosAt = (place: string, stop: string): Photo[] => PHOTOS.filter((p) => p.place === place && p.stop === stop);
