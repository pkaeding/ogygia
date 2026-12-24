/** The shape of everything we say. Words live here; pictures live in src/places. */
export const LABELS = {
  measured: { name: 'Measured', means: 'Somebody measured or dated it, and you could check.' },
  accepted: { name: 'Widely accepted', means: 'Most specialists agree. The evidence is strong but indirect.' },
  debated: { name: 'Debated', means: 'Specialists disagree, or the evidence is thin.' },
  speculative: { name: 'Speculative', means: 'Not ruled out, not shown. Follow it and see.' },
  against: { name: 'Evidence against', means: 'A lovely idea that the evidence we have speaks against.' },
} as const;
export type Label = keyof typeof LABELS;

export interface Source { title: string; url?: string; by?: string; year?: number }
export interface Claim {
  id: string;
  label: Label;
  /** One or two plain sentences that could be true or false. */
  text: string;
  /** Why it has this label: the evidence, or what is missing. */
  why: string;
  /** Whose idea it is, for ideas that have an author. */
  by?: string;
  sources: Source[];
}
/** Local solar time, days since the March equinox (about 0..365), astronomical year (0 is 1 BC). */
export interface When { hour: number; day: number; year: number }
export type V3 = [number, number, number];
export interface Stop {
  id: string;
  title: string;
  /** Short paragraphs. */
  text: string[];
  /** Camera: metres, x east, y up from the ground under the point, z south. */
  eye: V3;
  look: V3;
  when?: Partial<When>;
  /** Stand exactly here on a tall screen too, where the camera would otherwise step back. For spots with stones close behind. */
  stay?: boolean;
  /** Ids of claims shown at this stop. */
  claims?: string[];
}
export interface Place {
  id: string;
  name: string;
  /** Country or region. */
  where: string;
  lat: number;
  lon: number;
  /** Who built it, as we call them. */
  people: string;
  /** Astronomical years. When it was built or first used, by the usual dating. */
  from: number;
  to: number;
  /** The thing that makes you stop. One sentence. */
  hook: string;
  /** The question to carry away. */
  question: string;
  when: When;
  stops: Stop[];
  claims: Claim[];
  /** The boldest idea, at full strength, as its author would argue it. */
  idea: { title: string; by: string; text: string[]; claims: string[] };
  /** Finds or tests that would change minds. */
  settle: string[];
  /** What is modelled, simplified or guessed in the 3D scene. */
  rebuilt: string;
  threads?: string[];
}
/** A light on the globe with a few words and no 3D scene. */
export interface Landfall { id: string; name: string; where: string; lat: number; lon: number; from: number; hook: string; label: Label; source: Source }

export interface Tie { name: string; lat: number; lon: number; what: string; when: string; place?: string }
export interface Thread {
  id: string;
  title: string;
  hook: string;
  intro: string[];
  ties: Tie[];
  /** Three ways it could have come about, each with labelled claims. */
  cases: { contact: Claim[]; inheritance: Claim[]; coincidence: Claim[] };
  /** Our own weighing, marked as such. */
  weigh: string;
  settle: string[];
}
