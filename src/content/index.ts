import type { Place, Thread } from './types';
const sorted = <T extends { id: string }>(found: Record<string, unknown>): T[] => Object.values(found).map((m) => (m as { default: T }).default).sort((a, b) => a.id.localeCompare(b.id));
/** Everything in the two folders, by being there. */
export const PLACES: Place[] = sorted(import.meta.glob('./places/*.ts', { eager: true }));
export const THREADS: Thread[] = sorted(import.meta.glob('./threads/*.ts', { eager: true }));
export const place = (id: string): Place | undefined => PLACES.find((p) => p.id === id);
export const thread = (id: string): Thread | undefined => THREADS.find((t) => t.id === id);
