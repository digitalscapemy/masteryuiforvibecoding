import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {css, Ctx, Cv, mixc, P2, poly, rgb} from './M201CompassConstruct';

/** Kuasihablur Penrose (rombus P3) berputar 72 darjah, gelombang cahaya keluar dari pusat. */
const PHI = (1 + Math.sqrt(5)) / 2, C: P2 = [760, 520];
type Tri = [number, P2, P2, P2];
const lerp = (a: P2, b: P2, k: number): P2 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const RHOMBS = (() => {
  let ts: Tri[] = Array.from({length: 10}, (_, i) => {
    const b: P2 = [1720 * Math.cos(((2 * i - 1) * Math.PI) / 10), 1720 * Math.sin(((2 * i - 1) * Math.PI) / 10)], c: P2 = [1720 * Math.cos(((2 * i + 1) * Math.PI) / 10), 1720 * Math.sin(((2 * i + 1) * Math.PI) / 10)];
    return i % 2 ? [0, [0, 0], b, c] : [0, [0, 0], c, b];
  });
  for (let n = 0; n < 6; n++) ts = ts.flatMap(([k, a, b, c]): Tri[] => {
    if (k === 0) { const p = lerp(a, b, 1 / PHI); return [[0, c, p, b], [1, p, c, a]]; }
    const q = lerp(b, a, 1 / PHI), r = lerp(b, c, 1 / PHI); return [[1, r, c, a], [1, q, r, b], [0, r, q, a]];
  });
  const seen = new Set<string>(), o: {k: number; p: P2[]; c: P2; r: number; a: number; d: number}[] = [];
  for (const [k, a, b, c] of ts) {
    const m = lerp(b, c, 0.5), key = `${m[0].toFixed(1)},${m[1].toFixed(1)}`; if (seen.has(key)) continue; seen.add(key);
    const d: P2 = [b[0] + c[0] - a[0], b[1] + c[1] - a[1]], r = Math.hypot(...m); if (r > 1320) continue;
    o.push({k, p: [a, b, d, c], c: m, r, a: Math.atan2(m[1], m[0]), d: Math.atan2(c[1] - b[1], c[0] - b[0])});
  }
  return o;
})();
const V = ['#1b0f3a', '#4a1f7a', '#a63d9b', '#ffb347', '#fff2c4'].map(rgb), U = ['#120b2c', '#2a1a63', '#3f56b8', '#59c9d6', '#eafff4'].map(rgb);
const ramp = (c: typeof V, x: number) => { const s = Math.min(3.999, Math.max(0, x * 4)), i = Math.floor(s); return mixc(c[i], c[i + 1], s - i); };
const draw = (g: Ctx, t: number) => {
  g.fillStyle = '#0d0722'; g.fillRect(0, 0, W, H); const rot = (t * TAU) / 5, co = Math.cos(rot), si = Math.sin(rot);
  const T = ([x, y]: P2): P2 => [C[0] + x * co - y * si, C[1] + x * si + y * co];
  for (const q of RHOMBS) {
    const c = T(q.c); if (c[0] < -90 || c[0] > W + 90 || c[1] < -90 || c[1] > H + 90) continue;
    const w1 = Math.max(0, wave(t, 2, -q.r / 620 + 0.04 * Math.cos(q.a * 5))) ** 2.2, w2 = 0.5 + 0.5 * Math.cos((q.d + rot) * 2 - 1.1), fall = Math.exp(-((q.r / 900) ** 2));
    const b = 0.1 + 0.2 * w2 + 0.78 * w1 * fall, cl = q.k ? V : U, P = q.p.map(T);
    poly(g, P, css(ramp(cl, b)));
    // faset
    g.globalAlpha = 0.24; poly(g, [P[0], P[1], c], '#fff'); g.globalAlpha = 0.2; poly(g, [P[2], P[3], c], '#000'); g.globalAlpha = 1;
    poly(g, P, undefined, css(mixc(rgb('#6b4a8f'), rgb('#ffd98a'), Math.min(1, w1 * fall * 1.4 + 0.12))), 2.4);
  }
  const gl = g.createRadialGradient(...C, 0, ...C, 560); const k = 0.42 + 0.14 * wave(t, 2, 0.1); gl.addColorStop(0, `rgba(255,214,140,${k})`); gl.addColorStop(0.3, `rgba(230,120,180,${k * 0.36})`); gl.addColorStop(1, 'rgba(90,40,160,0)');
  g.globalCompositeOperation = 'lighter'; g.fillStyle = gl; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
};
export const M204PenroseGlow: React.FC = () => (
  <AbsoluteFill><Cv draw={draw} /><AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 80% at 38% 47%, rgba(10,5,30,0) 40%, rgba(10,5,30,0.9) 100%)'}} /></AbsoluteFill>
);
