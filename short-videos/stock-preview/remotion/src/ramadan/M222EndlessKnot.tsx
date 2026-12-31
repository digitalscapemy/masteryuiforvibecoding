import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {css, Ctx, Cv, Grain, mixc, P2, P3, rgb} from './M201CompassConstruct';

/** Reben satin zamrud membentuk simpulan (3,8) tanpa hujung; kilauan berlari sepanjang reben. */
const CX = 1275, CY = 540, N = 960;
const at = (u: number): P3 => { const a = u * TAU, R = 312 + 128 * Math.cos(8 * a); return [CX + R * Math.cos(3 * a - Math.PI / 2), CY + R * Math.sin(3 * a - Math.PI / 2), Math.sin(8 * a)]; };
const P = Array.from({length: N + 3}, (_, i) => at((i - 1) / N));
const ALL = Array.from({length: N / 4}, (_, i) => i * 4), LOW = ALL.filter((i) => P[i + 2][2] <= 0), TOP = ALL.filter((i) => P[i + 2][2] > 0);
const DK = rgb('#02241c'), MD = rgb('#0b7a55'), LT = rgb('#57e0a4'), GOLD = rgb('#f3cf7a');
const seg = (g: Ctx, i: number, w: number, c: string, ox = 0, oy = 0, side = 0) => {
  g.beginPath(); for (let k = -1; k <= 5; k++) { const q = P[(i + k + 1 + N) % N], n = P[(i + k + 2 + N) % N], dx = n[0] - q[0], dy = n[1] - q[1], l = Math.hypot(dx, dy) || 1, x = q[0] + ox - (dy / l) * side, y = q[1] + oy + (dx / l) * side; k > -1 ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.strokeStyle = c; g.lineWidth = w; g.stroke();
};
const draw = (g: Ctx, t: number) => {
  g.lineCap = 'butt'; g.lineJoin = 'round';
  for (const [k, i] of [...LOW, ...TOP].entries()) {
    if (k === LOW.length) for (const j of TOP) { const z = P[j + 2][2]; for (const [w, o] of [[74, 0.16], [66, 0.2], [58, 0.24]]) seg(g, j, w, `rgba(0,8,6,${o * z})`, 8, 12); }
    const z = P[i + 2][2], u = i / N, a = P[i + 1], b = P[i + 3], an = Math.atan2(b[1] - a[1], b[0] - a[0]), W0 = 50 + 7 * z, lit = 0.5 + 0.5 * Math.cos(an * 2 - 0.9), run = Math.exp(-(((((((u * 4 - t * 2) % 1) + 1.5) % 1) - 0.5) / 0.09) ** 2));
    seg(g, i, W0 + 7, '#011510'); 
    const base = mixc(mixc(DK, MD, 0.35 + 0.5 * lit + 0.18 * z), LT, 0.25 * lit + 0.6 * run);
    seg(g, i, W0, css(mixc(base, DK, 0.5))); seg(g, i, W0 * 0.78, css(base)); seg(g, i, W0 * 0.42, css(mixc(base, LT, 0.22 + 0.2 * lit)), 0, 0, -W0 * 0.08); seg(g, i, W0 * 0.14, css(mixc(base, [230, 255, 240], 0.35 + 0.5 * run)), 0, 0, -W0 * 0.12);
    const gd = css(mixc(mixc(GOLD, [90, 56, 10], 0.55 * (1 - lit)), [255, 255, 236], run * 0.8)); seg(g, i, 5, gd, 0, 0, W0 * 0.42); seg(g, i, 5, gd, 0, 0, -W0 * 0.42);
  }
};
const Cloth: React.FC = () => <Cv res={0.5} draw={(g, t) => {
  for (let i = 0; i < 16; i++) { const x = i * 150 - 300, w = 12 * wave(t, 1, i * 0.11); const l = g.createLinearGradient(x + w, 0, x + 260 + w, 0); l.addColorStop(0, 'rgba(120,20,60,0)'); l.addColorStop(0.45, 'rgba(176,40,88,0.34)'); l.addColorStop(0.6, 'rgba(20,0,12,0.42)'); l.addColorStop(1, 'rgba(20,0,12,0)'); g.fillStyle = l; g.beginPath(); g.moveTo(x + w, 0); g.lineTo(x + 260 + w, 0); g.lineTo(x + 260 + w, 1080); g.lineTo(x + w, 1080); g.fill(); }
}} />;
export const M222EndlessKnot: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 66% 45%, #6b1238 0%, #430a26 48%, #1d0412 100%)'}}><Cloth /><Cv draw={draw} /><Grain o={0.14} />
    <AbsoluteFill style={{background: 'linear-gradient(95deg, rgba(24,3,14,0.75) 0%, rgba(24,3,14,0) 42%)'}} /></AbsoluteFill>
);
