import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, W} from '../lib';
import {clamp, css, Ctx, Cv, Grain, inset, mixc, mod1, P2, P3, pol, poly, rgb, smooth} from './M201CompassConstruct';

/** Zellige bintang 16: setiap kepingan turun ke mortar ikut pilin, kemudian terangkat semula. */
const C: P2 = [1235, 545], N = 16, K = 7, R = 520;
const rad = (j: number) => (R * Math.cos((Math.PI * K) / N)) / Math.cos((Math.PI * j) / N);
const at = (j: number, m: number): P2 => pol(rad(j), ((m + (j % 2) / 2) * TAU) / N, ...C);
type Tile = {p: P2[]; col: P3; ord: number; seed: number};
const PAL = ['#f3ead6', '#0f6b5a', '#d9962b', '#123f63', '#f3ead6', '#2c8f78', '#a53c25', '#123f63'].map(rgb);
const TILES: Tile[] = (() => {
  const o: Tile[] = [], r = mulberry32(9); let q = 0;
  o.push({p: Array.from({length: N}, (_, m) => at(1, m)), col: rgb('#d9962b'), ord: q++, seed: r()});
  for (let j = 1; j < K; j++) for (let m = 0; m < N; m++) {
    const s = j % 2 ? 0 : -1; // titik j berselang separuh langkah
    const a = at(j, m), b = at(j, m + 1), out = at(j + 1, j % 2 ? m + 1 : m), inn = at(j - 1, j % 2 ? m + 1 : m); void s;
    o.push({p: j === 1 ? [a, out, b] : [inn, a, out, b], col: PAL[j === 3 ? 1 + (m % 2) * 4 : j], ord: q++, seed: r()});
  }
  for (let m = 0; m < N; m++) o.push({p: [at(K - 1, m), at(K, m - 1), pol(R + 4, (m * TAU) / N, ...C), at(K, m)], col: rgb(m % 2 ? '#123f63' : '#f3ead6'), ord: q++, seed: r()});
  return o;
})();
const TOT = TILES.length;
// latar: petak kecil di luar bintang
const BG = (() => { const r = mulberry32(21), o: {p: P2[]; s: number}[] = [], s = 58; for (let i = -1; i < 35; i++) for (let j = -1; j < 20; j++) { const x = i * s + 8, y = j * s - 6; if (Math.hypot(x + s / 2 - C[0], y + s / 2 - C[1]) < R + 78) continue; const n = () => (r() - 0.5) * 3; o.push({p: [[x + 2 + n(), y + 2 + n()], [x + s - 2 + n(), y + 2 + n()], [x + s - 2 + n(), y + s - 2 + n()], [x + 2 + n(), y + s - 2 + n()]], s: r()}); } return o; })();

const glaze = (g: Ctx, p: P2[], c: P3, seed: number, sheen: number) => {
  const cx = p.reduce((s, q) => s + q[0], 0) / p.length, cy = p.reduce((s, q) => s + q[1], 0) / p.length, b = 0.86 + seed * 0.26;
  const base: P3 = [c[0] * b, c[1] * b, c[2] * b], L = 60;
  const gr = g.createLinearGradient(cx - L, cy - L, cx + L, cy + L); gr.addColorStop(0, css(mixc(base, [255, 255, 255], 0.3))); gr.addColorStop(0.5, css(base)); gr.addColorStop(1, css(mixc(base, [0, 0, 0], 0.25)));
  poly(g, p, gr);
  for (let i = 0; i < p.length; i++) { // serong tepi
    const a = p[i], d = p[(i + 1) % p.length], mx = (a[0] + d[0]) / 2 - cx, my = (a[1] + d[1]) / 2 - cy, l = -(mx + my) / (Math.hypot(mx, my) * 1.414 || 1);
    g.strokeStyle = l > 0 ? `rgba(255,255,255,${0.75 * l})` : `rgba(10,10,20,${-0.5 * l})`; g.lineWidth = 3; g.beginPath(); g.moveTo(...a); g.lineTo(...d); g.stroke();
  }
  if (sheen > 0.01) { g.save(); g.beginPath(); p.forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q))); g.clip(); const sg = g.createRadialGradient(cx - 8, cy - 10, 1, cx - 8, cy - 10, 36); sg.addColorStop(0, `rgba(255,255,255,${0.6 * sheen})`); sg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = sg; g.fillRect(cx - 60, cy - 60, 120, 120); g.restore(); }
};
const draw = (g: Ctx, t0: number) => {
  const t = mod1(t0 + 0.52);
  // garis panduan pada mortar
  g.strokeStyle = 'rgba(96,62,36,0.4)'; g.lineWidth = 1.6; TILES.forEach((q) => poly(g, q.p, undefined, 'rgba(96,62,36,0.32)', 1.5));
  g.lineWidth = 3; g.beginPath(); g.arc(...C, R + 14, 0, TAU); g.stroke();
  const fly: (() => void)[] = [];
  for (const q of TILES) {
    const p = q.ord / TOT, a = clamp((t - 0.02 - 0.38 * p) / 0.075), b = clamp((t - 0.56 - 0.35 * p) / 0.075), k = smooth(a) * (1 - smooth(b)); // 1 = duduk
    if (k <= 0) continue;
    const z = 1 - k, cx = q.p.reduce((s, v) => s + v[0], 0) / q.p.length, cy = q.p.reduce((s, v) => s + v[1], 0) / q.p.length, sh = mod1(t0 * 2 - Math.atan2(cy - C[1], cx - C[0]) / TAU);
    const pp = inset(q.p, 3), sheen = 0.15 + 0.85 * Math.exp(-(((sh - 0.5) / 0.1) ** 2));
    const run = () => {
      const s = 1 + z * 0.75, rot = z * (q.seed - 0.5) * 2.4, x = cx + (cx - C[0]) * z * 0.35, y = cy + (cy - C[1]) * z * 0.35 - z * 60, o = clamp(k * 3.2);
      const T = (v: P2, X: number, Y: number): P2 => { const dx = (v[0] - cx) * s, dy = (v[1] - cy) * s; return [X + dx * Math.cos(rot) - dy * Math.sin(rot), Y + dx * Math.sin(rot) + dy * Math.cos(rot)]; };
      g.globalAlpha = o * (0.55 - 0.25 * z); poly(g, pp.map((v) => T(v, x + 4 + z * 70, y + 5 + z * 130)), '#2a1608');
      g.globalAlpha = o; glaze(g, pp.map((v) => T(v, x, y)), q.col, q.seed, sheen); g.globalAlpha = 1;
    };
    if (z > 0.001) fly.push(run); else run();
  }
  fly.forEach((f) => f());
};
const Floor: React.FC = () => {
  const ref = React.useCallback((el: HTMLCanvasElement | null) => {
    if (!el) return; const g = el.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0);
    g.fillStyle = '#c9a57c'; g.fillRect(0, 0, W, H); const r = mulberry32(8);
    for (let i = 0; i < 9000; i++) { g.fillStyle = r() > 0.5 ? 'rgba(255,240,214,0.2)' : 'rgba(92,56,30,0.16)'; const s = 1 + r() * 3.4; g.fillRect(r() * W, r() * H, s, s); }
    BG.forEach((b) => { poly(g, b.p.map(([x, y]) => [x + 3, y + 3] as P2), 'rgba(50,26,10,0.5)'); glaze(g, b.p, rgb('#0f5a4e'), b.s * 0.9, 0.12 + b.s * 0.2); });
  }, []);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
export const M203ZelligeAssemble: React.FC = () => (
  <AbsoluteFill>
    {useMemo(() => <Floor />, [])}
    <Cv draw={draw} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(4,28,24,0.86) 0%, rgba(4,28,24,0.66) 22%, rgba(4,28,24,0) 42%), radial-gradient(circle at 60% 20%, rgba(255,246,220,0.2), rgba(0,0,0,0) 50%, rgba(10,8,4,0.35) 100%)'}} />
    <Grain o={0.1} />
  </AbsoluteFill>
);
