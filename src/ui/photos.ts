import * as THREE from 'three';
import { photosAt, type Photo } from '../content/photos';
import type { PlaceStage } from '../engine/place-stage';
import { h } from './dom';
/** "Photo: Jane Roe, CC BY-SA 4.0", with links to the page and the licence. */
export function credit(p: Photo): HTMLElement {
  const out = (href: string, text: string) => h('a', { href, target: '_blank', rel: 'noopener' }, text);
  return h('p.small', null, 'Photo: ', out(p.page, p.by || 'author not named'), ', ', p.licenceUrl ? out(p.licenceUrl, p.licence) : p.licence, '. Made smaller for this site.');
}
/** Opens the photographs of one stop in a window over the scene. */
export function showPhoto(list: readonly Photo[], start: Photo): void {
  document.querySelector('dialog.photo')?.remove(); let i = Math.max(0, list.indexOf(start));
  const back = document.activeElement as HTMLElement | null, fig = h('figure'), dots = h('p.count', { 'aria-live': 'polite' });
  const go = (by: number) => { i = (i + by + list.length) % list.length; draw(); };
  const d = h('dialog.photo', { 'aria-label': 'Photograph', onclose: () => { d.remove(); back?.focus(); }, onclick: (e: Event) => { if (e.target === d) d.close(); }, onkeydown: (e: KeyboardEvent) => { e.stopPropagation(); if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1); } },
    h('button.close', { type: 'button', 'aria-label': 'Close the photograph', onclick: () => d.close() }, '×'), fig, list.length > 1 ? h('div.turn', null, h('button.act.quiet', { type: 'button', onclick: () => go(-1) }, 'Previous'), dots, h('button.act.quiet', { type: 'button', onclick: () => go(1) }, 'Next')) : null);
  function draw(): void { const p = list[i]!; fig.replaceChildren(h('img', { src: p.file, alt: p.alt, width: p.w, height: p.h, decoding: 'async' }), h('figcaption', null, h('p', null, p.caption), credit(p))); dots.textContent = `${i + 1} of ${list.length}`; }
  draw(); document.body.append(d); d.showModal();
}
/** The row of small pictures in the panel: the same photographs as the pins, for keyboards and small screens. */
export function photoRow(place: string, stop: string): HTMLElement | null {
  const list = photosAt(place, stop); if (!list.length) return null;
  return h('div.photos', null, h('h3', null, 'As the camera sees it'), h('ul', null, list.map((p) => h('li', null, h('button', { type: 'button', 'aria-label': `Photograph: ${p.caption}`, onclick: () => showPhoto(list, p) }, h('img', { src: p.file, alt: '', loading: 'lazy', decoding: 'async' }))))));
}
/** Pins in the scene for the stop you are at. They follow the camera. */
export function pinPhotos(s: PlaceStage, layer: HTMLElement): void {
  let stop = '', pins: { e: HTMLElement; at: THREE.Vector3 | null; aside: number; under: number }[] = []; const v = new THREE.Vector3();
  s.onFrame = () => {
    if (s.stop !== stop) {
      stop = s.stop; const list = photosAt(s.place.id, stop);
      pins = list.map((p, k) => { const at = p.at; return { at: at ? new THREE.Vector3(at[0], s.ground.height(at[0], at[2]) + at[1], at[2]) : null, /* Pins with no spot of their own stand side by side, a little under what you came to see. */ under: p.at ? 0 : 0.1, aside: p.at ? 0 : list.slice(0, k).filter((x) => !x.at).length * 50, e: h('button.pin', { type: 'button', title: p.caption, 'aria-label': `Photograph: ${p.caption}`, onclick: () => showPhoto(list, p) }) }; });
      layer.replaceChildren(...pins.map((p) => p.e));
    }
    const w = innerWidth, hi = innerHeight;
    for (const p of pins) { /* The point the camera came to rest on, which also works in rooms far under the ground. */ if (!p.at) { if (!s.settled) { p.e.classList.add('away'); continue; } p.at = s.rig.focus.clone(); } v.copy(p.at).project(s.camera); const on = s.settled && v.z < 1 && Math.abs(v.x) < 0.97 && Math.abs(v.y) < 0.97; p.e.classList.toggle('away', !on); if (on) p.e.style.transform = `translate(${((v.x * 0.5 + 0.5) * w + p.aside).toFixed(1)}px, ${((0.5 - v.y * 0.5 + p.under) * hi).toFixed(1)}px)`; }
  };
}
