import { inRoom } from '../../core/derinkuyu';
import type { Place } from '../types';
const t = ['x'], S = (id: string) => ({ id, title: id, text: t, eye: inRoom(id, 'eye'), look: inRoom(id, 'look'), stay: true, when: { hour: 12 } });
const place: Place = { id: 'derinkuyu', name: 'Derinkuyu', where: 'Cappadocia, Türkiye', lat: 38.3735, lon: 34.7345, people: 'x', from: -699, to: 1923, hook: 'x', question: 'x', when: { hour: 7, day: 100, year: 900 },
  stops: [
    { id: 'chimneys', title: 'x', text: t, eye: [2600, 3.4, -2600], look: [2560, 4, -2578] , stay: true},
    S('wall'), { id: 'nest', title: 'x', text: t, eye: [118, 16, -64], look: [0, -36, 0], when: { hour: 16.75, day: 276 } }, S('stable'), S('kitchen'), S('door'), S('shaft'), S('church'),
    { id: 'breathe', title: 'x', text: t, eye: [104, 10, -56.5], look: [0, -40, 0], when: { hour: 16.9, day: 276 } }, { id: 'winter', title: 'x', text: t, eye: [27, 7, 176], look: [14, 7.5, 100], when: { hour: 21, day: 290 } },
  ], claims: [], idea: { title: 'x', by: 'x', text: [], claims: [] }, settle: [], rebuilt: 'x' };
export default place;
