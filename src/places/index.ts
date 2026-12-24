import type { Build } from '../engine/kit';
const found = import.meta.glob<{ build: Build }>('./*/index.ts');
export const HAS_SCENE: string[] = Object.keys(found).map((k) => k.split('/')[1]!);
export async function builder(id: string): Promise<Build | null> { const f = found[`./${id}/index.ts`]; return f ? (await f()).build : null; }
