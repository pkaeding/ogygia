import { describe, expect, it } from 'vitest';
import { licence } from '../src/core/licence';
describe('photo licences', () => {
  it('takes the free ones', () => { for (const s of ['CC0', 'Public domain', 'PD-USGov', 'CC BY 2.0', 'CC BY-SA 4.0', 'CC BY-SA 3.0 de', 'CC BY-SA 3.0 igo']) expect(licence(s).ok, s).toBe(true); });
  it('knows which need a name', () => { expect(licence('CC0').credit).toBe(false); expect(licence('CC BY 4.0').credit).toBe(true); });
  it('refuses the rest', () => { for (const s of ['', 'CC BY-NC 2.0', 'CC BY-NC-SA 4.0', 'CC BY-ND 4.0', 'Fair use', 'GFDL', 'Copyrighted free use with permission', 'All rights reserved']) expect(licence(s).ok, s).toBe(false); });
});
