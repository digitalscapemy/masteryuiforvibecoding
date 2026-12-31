import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, wave, W, H} from '../lib';
import {clamp, css, Ctx, Cv, mixc, P2, pol, poly, rgb} from './M201CompassConstruct';

/** Jalur girih atas jubin 4.6.12: sudut sentuhan (kaedah Hankin) bernafas dalam gelombang dari kanan ke kiri. */
const E = 92, A12 = E / 2 / Math.tan(Math.PI / 12), A6 = E / 2 / Math.tan(Math.PI / 6), A4 = E / 2;
const L = 2 * A12 + 2 * A4; // jarak pusat dodekagon jiran (melalui petak)
type Poly = {c: P2; n: number; a: number; rot: number};
const TILES: Poly[] = (() => {
  const o: Poly[] = [], u: P2 = [L, 0], v: P2 = [L / 2, (L * Math.sqrt(3)) / 2];
  for (let i = -4; i < 8; i++) for (let j = -2; j < 5; j++) {
    const c: P2 = [i * u[0] + j * v[0] + 330, j * v[1] + 90];
    if (c[0] < -L || c[0] > W + L || c[1] < -L || c[1] > H + L) continue;
    o.push({c, n: 12, a: A12, rot: 0});
    for (const k of [0, 1, 2]) o.push({c: pol(L / 2, (k * TAU) / 6, ...c), n: 4, a: A4, rot: (k * TAU) / 6});
    for (const k of [0, 1]) o.push({c: pol(A12 + A6, TAU / 12 + (k * TAU) / 6, ...c), n: 6, a: A6, rot: TAU / 12});
  }
  return o;
})();
const COL: Record<number, [string, string]> = {12: ['#123a78', '#1d57a5'], 6: ['#c2552f', '#db7440'], 4: ['#e3b04b', '#f2cb74']};
const draw = (g: Ctx, t: number) => {
  g.fillStyle = '#0b2350'; g.fillRect(0, 0, W, H);
  const th = (x: number, y: number) => 1.0 + 0.27 * wave(t, 1, (x * 0.9 + y * 0.35) / 2300);
  const stars = TILES.map((q) => {
    const k = Math.PI / q.n, pts: P2[] = [];
    for (let i = 0; i < q.n; i++) {
      const m = pol(q.a, q.rot + 2 * k * i, ...q.c), m2 = pol(q.a, q.rot + 2 * k * (i + 1), ...q.c);
      const v = pol(q.a / Math.cos(k), q.rot + 2 * k * i + k, ...q.c), h = th(v[0], v[1]);
      const s = (q.a * Math.tan(k)) / (Math.cos(h) + Math.sin(h) * Math.tan(k)), d = (q.a - s * Math.sin(h)) / Math.cos(k);
      pts.push(m, pol(d, q.rot + 2 * k * i + k, ...q.c)); void m2;
    }
    return {q, pts};
  });
  for (const {q, pts} of stars) {
    const gl = 0.5 + 0.5 * wave(t, 1, (q.c[0] * 0.9 + q.c[1] * 0.35) / 2300 - 0.12);
    poly(g, pts, css(mixc(rgb(COL[q.n][0]), rgb(COL[q.n][1]), gl)));
    if (q.n === 12) {
      const r = q.a * (0.3 + 0.1 * gl), st: P2[] = Array.from({length: 24}, (_, i) => pol(i % 2 ? r * 0.66 : r, (i * TAU) / 24 + (t * TAU) / 12, ...q.c));
      poly(g, st, '#e3b04b'); g.beginPath(); g.arc(...q.c, r * 0.42, 0, TAU); g.fillStyle = '#c2552f'; g.fill(); g.beginPath(); g.arc(...q.c, r * 0.17, 0, TAU); g.fillStyle = '#fbf3e2'; g.fill();
    } else if (q.n === 6) { g.beginPath(); g.arc(...q.c, 13, 0, TAU); g.fillStyle = '#fbf3e2'; g.fill(); }
  }
  g.lineJoin = 'miter';
  for (const [w, c, o] of [[22, '#071737', 3], [18, '#fbf3e2', 0], [2.2, '#b9ad93', 0]] as const) {
    g.lineWidth = w; g.strokeStyle = c;
    for (const {pts} of stars) { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x + o, y + o) : g.moveTo(x + o, y + o))); g.closePath(); g.stroke(); }
  }
};
export const M202StrapworkBreath: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Cv draw={draw} />
      <AbsoluteFill style={{background: 'linear-gradient(100deg, #081a3e 0%, rgba(8,26,62,0.97) 25%, rgba(8,26,62,0.62) 43%, rgba(8,26,62,0) 66%)'}} />
      <AbsoluteFill style={{background: `radial-gradient(circle at ${78 + 4 * wave(t, 1)}% 22%, rgba(255,236,190,${clamp(0.2 + 0.06 * wave(t, 1, 0.2))}) 0%, rgba(255,236,190,0) 46%)`}} />
    </AbsoluteFill>
  );
};
