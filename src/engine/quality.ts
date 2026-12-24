export type Tier = 'low' | 'medium' | 'high';
export interface Quality { tier: Tier; dpr: number; shadow: number; post: boolean; /** 0.35..1: how many plants, people and stones to draw. */ amount: number; calm: boolean }
const of = (tier: Tier): Quality => ({
  tier, dpr: Math.min(globalThis.devicePixelRatio ?? 1, tier === 'high' ? 2 : tier === 'medium' ? 1.5 : 1),
  shadow: tier === 'high' ? 4096 : tier === 'medium' ? 2048 : 1024, post: tier !== 'low', amount: tier === 'high' ? 1 : tier === 'medium' ? 0.7 : 0.35,
  calm: globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false,
});
export function pickQuality(gl: WebGL2RenderingContext | WebGLRenderingContext): Quality {
  const asked = new URLSearchParams(location.search).get('q');
  if (asked === 'low' || asked === 'medium' || asked === 'high') return of(asked);
  const info = gl.getExtension('WEBGL_debug_renderer_info'), name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
  if (/swiftshader|llvmpipe|software/i.test(name)) return of('low');
  if (matchMedia('(pointer: coarse)').matches) return of(/adreno \(tm\) [1-5]|mali-[t4]|powervr/i.test(name) ? 'low' : 'medium');
  if (/intel|uhd|iris/i.test(name) && !/arc/i.test(name)) return of('medium');
  return of('high');
}
