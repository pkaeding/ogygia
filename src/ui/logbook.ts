/** What you have seen and what you suspect. Kept in this browser and sent nowhere. */
export interface Log { seen: Record<string, string[]>; hunches: Record<string, number>; notes: Record<string, string> }
const KEY = 'ogygia-log', empty = (): Log => ({ seen: {}, hunches: {}, notes: {} });
type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
export class Logbook {
  private log: Log;
  constructor(private store: Store | null) { this.log = this.read(); }
  private read(): Log {
    try { const v = JSON.parse(this.store?.getItem(KEY) ?? 'null') as Partial<Log> | null; const ok = (o: unknown) => (o && typeof o === 'object' && !Array.isArray(o) ? o : {}); return v ? { seen: Object.fromEntries(Object.entries(ok(v.seen)).filter(([, s]) => Array.isArray(s))) as Log['seen'], hunches: ok(v.hunches) as Log['hunches'], notes: ok(v.notes) as Log['notes'] } : empty(); } catch { return empty(); }
  }
  private save(): void { try { this.store?.setItem(KEY, JSON.stringify(this.log)); } catch { /* full or blocked: carry on without */ } }
  see(id: string, stop: string): void { const s = (this.log.seen[id] ??= []); if (!s.includes(stop)) { s.push(stop); this.save(); } }
  seen(id: string): string[] { return this.log.seen[id] ?? []; }
  get visited(): string[] { return Object.keys(this.log.seen); }
  /** 0 is "the usual story", 100 is "something is missing". */
  hunch(id: string): number | undefined { return this.log.hunches[id]; }
  setHunch(id: string, v: number): void { this.log.hunches[id] = Math.round(Math.min(100, Math.max(0, v))); this.save(); }
  note(id: string): string { return this.log.notes[id] ?? ''; }
  setNote(id: string, text: string): void { if (text.trim()) this.log.notes[id] = text.slice(0, 4000); else delete this.log.notes[id]; this.save(); }
  clear(): void { this.log = empty(); try { this.store?.removeItem(KEY); } catch { /* nothing to clear */ } }
}
export const storage = (): Storage | null => { try { return window.localStorage; } catch { return null; } };
