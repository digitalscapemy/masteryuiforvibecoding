import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, W} from '../lib';
import {css, Ctx, Cv, Grain, mod1, P2, P3, pol, rgb, smooth, starPts, trace} from './M201CompassConstruct';

/** Heksagon cat air mekar dari titis, bertindih, kemudian pudar kering; pusat kertas dibiar kosong. */
const COL: P3[] = ['#e8629a', '#2fa8a0', '#f2b233', '#7a6fd0', '#f0835a', '#4fb3d9'].map(rgb), R = 158;
type Hx = {x: number; y: number; r: number; c: P3; ph: number; w: number[]; st: boolean; sp: P2[]};
const HX: Hx[] = (() => {
  const r = mulberry32(38), o: Hx[] = [], DX = R * 1.5, DY = R * Math.sqrt(3);
  for (let i = -1; i < 10; i++) for (let j = -1; j < 6; j++) { const x = i * DX - 10 + (r() - 0.5) * 30, y = j * DY + (i & 1 ? DY / 2 : 0) - 30 + (r() - 0.5) * 30, d = Math.hypot((x - W / 2) / 1.75, y - H / 2); if (d < 352 || r() < 0.06) continue; o.push({x, y, r: R * (0.86 + r() * 0.34), c: COL[Math.floor(r() * 6)], ph: mod1(Math.atan2(y - H / 2, x - W / 2) / TAU + r() * 0.12), w: Array.from({length: 48}, () => r()), st: r() > 0.35, sp: Array.from({length: 5}, () => [r() * TAU, 1.05 + r() * 0.4]) }); }
  return o;
})();
const edge = (h: Hx, s: number, lay: number): P2[] => Array.from({length: 48}, (_, k) => { const a = (k * TAU) / 48 + 0.26 + lay * 0.02, m = ((a % (TAU / 6)) + TAU / 6) % (TAU / 6) - TAU / 12, hx = Math.cos(TAU / 12) / Math.cos(m), w = 1 + (h.w[(k + lay * 11) % 48] - 0.5) * 0.055 + (h.w[(k * 3 + lay * 7) % 48] - 0.5) * 0.03; return pol(h.r * s * (hx * 0.92 + 0.08) * w, a, h.x, h.y); });
const soft = (g: Ctx, p: P2[]) => { g.beginPath(); p.forEach((a, i) => { const b = p[(i + 1) % p.length], m: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; i ? g.quadraticCurveTo(...a, ...m) : g.moveTo(...m); }); const a = p[0], b = p[1]; g.quadraticCurveTo(...a, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); g.closePath(); };
const draw = (g: Ctx, t: number) => {
  g.globalCompositeOperation = 'multiply';
  for (const h of HX) {
    const p = mod1(t - h.ph), gr = 1 - (1 - Math.min(1, p / 0.42)) ** 3, o = smooth(p / 0.05) * (1 - smooth((p - 0.74) / 0.25)); if (o < 0.004) continue; const s = 0.06 + 0.94 * gr, wet = 1 - smooth((p - 0.1) / 0.5);
    for (let L = 0; L < 3; L++) { soft(g, edge(h, s * (1 - L * 0.05), L)); if (h.st && L === 1) { trace(g, starPts(8, h.r * 0.46 * s, h.r * 0.33 * s, 0.2, h.x, h.y)); } const f = g.createRadialGradient(h.x - h.r * 0.2, h.y - h.r * 0.25, h.r * 0.05, h.x, h.y, h.r * s * 1.05); f.addColorStop(0, css(h.c, (0.17 + 0.1 * wet) * o)); f.addColorStop(0.72, css(h.c, 0.3 * o)); f.addColorStop(1, css(h.c, 0.46 * o)); g.fillStyle = f; g.fill('evenodd'); }
    soft(g, edge(h, s, 0)); g.strokeStyle = css([h.c[0] * 0.75, h.c[1] * 0.75, h.c[2] * 0.8], 0.42 * o); g.lineWidth = 2.6; g.stroke();
    if (h.st) { g.beginPath(); trace(g, starPts(8, h.r * 0.46 * s, h.r * 0.33 * s, 0.2, h.x, h.y)); g.lineWidth = 1.6; g.strokeStyle = css(h.c, 0.4 * o); g.stroke(); }
    for (const [a, d] of h.sp) { const q = pol(h.r * s * d, a, h.x, h.y); g.beginPath(); g.arc(...q, 2.4 + 4 * h.w[Math.floor(a * 7)], 0, TAU); g.fillStyle = css(h.c, 0.5 * o); g.fill(); }
  }
};
export const M235WatercolorHexes: React.FC = () => (
  <AbsoluteFill style={{background: '#fdfaf3'}}><Cv draw={draw} style={{mixBlendMode: 'multiply'}} /><Grain o={0.16} size={2.2} seed={3} blend="screen" /><Grain o={0.13} size={1.4} seed={13} />
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 30%)'}} /></AbsoluteFill>
);
