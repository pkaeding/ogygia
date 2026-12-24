import type { Workshop } from './types';
const found = import.meta.glob<{ default: Workshop }>(['./*.ts', '!./index.ts', '!./types.ts'], { eager: true });
export const WORKSHOPS: Workshop[] = Object.values(found).map((m) => m.default).sort((a, b) => a.title.localeCompare(b.title));
