import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {css, Ctx, Cv, Grain, mixc, P2, poly, rgb, starPts} from './M201CompassConstruct';

/** Struktur auksetik: petak kulit berengsel di bucu berpusing serentak, lompang wajik terbuka dan seluruh kepingan mengembang. */
const S = 134, CX = 735, CY = 540, N = 5;
const COL = ['#c98a4b', '#7b2f2a', '#dca765', '#8d3b30'].map(rgb);
const geo = (t: number) => { const f = 0.44 + 0.34 * Math.cos(TAU * t - 0.35), L = S * (Math.cos(f) + Math.sin(f)); const o: {c: P2; a: number; k: number; i: number; j: number}[] = []; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const e = (i + j) & 1; o.push({c: [CX + (i - 2) * L, CY + (j - 2) * L], a: (e ? -1 : 1) * f, k: e ? 1 + 2 * (((i * 3 + j) >> 1) & 1) : 2 * (((i + j * 3) >> 1) & 1), i, j}); } return {o, f, L}; };
const sq = (c: P2, a: number, h: number): P2[] => [[-h, -h], [h, -h], [h, h], [-h, h]].map(([x, y]) => [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)]);
const draw = (g: Ctx, t: number) => {
  const {o, f, L} = geo(t);
  // dalam lompang: bintang emas yang membesar bila terbuka
  for (let j = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) { const c: P2 = [CX + (i - 1.5) * L, CY + (j - 1.5) * L], r = S * 0.62 * Math.sin(f) * 0.86; poly(g, starPts(8, r, r * 0.7, (t * TAU) / 8, ...c), '#d9a13b', '#8a5a12', 1.5); poly(g, starPts(8, r * 0.55, r * 0.38, (-t * TAU) / 8, ...c), '#fff0c0'); }
  for (const q of o) {
    const P = sq(q.c, q.a, S / 2 - 1), c = COL[q.k], n = Math.cos(q.a * 2), gr = g.createLinearGradient(...P[0], ...P[2]); gr.addColorStop(0, css(mixc(c, [255, 236, 206], 0.24 + 0.06 * n))); gr.addColorStop(0.55, css(c)); gr.addColorStop(1, css(mixc(c, [30, 8, 4], 0.34)));
    g.lineJoin = 'round'; poly(g, P, gr, css(mixc(c, [30, 8, 4], 0.5)), 3);
    g.setLineDash([9, 6]); poly(g, sq(q.c, q.a, S / 2 - 13), undefined, css(mixc(c, [255, 240, 210], 0.62)), 2.8); g.setLineDash([]);
    // cap timbul
    const st = starPts(8, 38, 27, q.a, ...q.c); poly(g, st.map(([x, y]) => [x + 2, y + 2.4] as P2), css(mixc(c, [255, 236, 206], 0.4))); poly(g, st, css(mixc(c, [40, 10, 4], 0.36))); poly(g, starPts(8, 21, 15, q.a + 0.39, ...q.c), css(mixc(c, [255, 236, 206], 0.16)));
  }
  // rivet di setiap bucu bersentuhan
  const seen = new Set<string>();
  for (const q of o) for (const p of sq(q.c, q.a, S / 2)) { const k = `${Math.round(p[0] / 6)},${Math.round(p[1] / 6)}`; if (seen.has(k)) continue; seen.add(k); g.beginPath(); g.arc(p[0] + 2, p[1] + 3, 9.5, 0, TAU); g.fillStyle = 'rgba(20,10,4,0.4)'; g.fill(); const l = g.createRadialGradient(p[0] - 3, p[1] - 3, 1, ...p, 9); l.addColorStop(0, '#fffbe0'); l.addColorStop(0.5, '#e0b04c'); l.addColorStop(1, '#7c5212'); g.beginPath(); g.arc(...p, 8.6, 0, TAU); g.fillStyle = l; g.fill(); }
};
const Table: React.FC = React.memo(() => { const r = mulberry32(14); return <svg width={W} height={H} style={{position: 'absolute'}}>{Array.from({length: 420}, (_, i) => { const x = r() * W, y = r() * H, s = 3 + r() * 9, a = r() * 6; return <path key={i} d={'M' + [0, 1, 2, 3, 4].map((k) => `${(x + s * (0.6 + r() * 0.6) * Math.cos(a + k * 1.257)).toFixed(1)} ${(y + s * (0.6 + r() * 0.6) * Math.sin(a + k * 1.257)).toFixed(1)}`).join('L') + 'Z'} fill={['#f7fff8', '#7fae9c', '#e2b48c', '#5e8f80'][Math.floor(r() * 4)]} opacity={0.55} />; })}</svg>; });
export const M227AuxeticSquares: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(130deg, #c9e8d8 0%, #a9d3c0 60%, #86b7a4 100%)'}}><Table />
    <Cv res={0.12} style={{opacity: 0.5}} draw={(g, t) => { for (const q of geo(t).o) poly(g, sq([q.c[0] + 14, q.c[1] + 20], q.a, S / 2 + 3), '#12342a'); void wave; }} />
    <Cv draw={draw} /><Grain o={0.2} size={1.1} seed={3} /></AbsoluteFill>
);
