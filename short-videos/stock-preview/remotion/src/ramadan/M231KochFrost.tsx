import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {clamp, Ctx, Cv, P2, pol, smooth, trace} from './M201CompassConstruct';

/** Fraktal Koch atas oktagon: empat aras cabang ais tumbuh berturutan pada kaca beku, kemudian cair kembali. */
const C: P2 = [715, 540];
const koch = (R: number, rot: number, lv: number[], sg: number): P2[] => {
  let p: P2[] = Array.from({length: 8}, (_, i) => pol(R, rot + (i * TAU) / 8, ...C));
  for (const h of lv) { const o: P2[] = []; p.forEach((a, i) => { const b = p[(i + 1) % p.length], dx = b[0] - a[0], dy = b[1] - a[1], f = 0.5 - h * 0.2; o.push(a, [a[0] + dx * f, a[1] + dy * f], [a[0] + dx / 2 + dy * 0.52 * h * sg, a[1] + dy / 2 - dx * 0.52 * h * sg], [a[0] + dx * (1 - f), a[1] + dy * (1 - f)]); }); p = o; }
  return p;
};
const FR = (() => { const r = mulberry32(23); return Array.from({length: 70}, () => ({x: r() * W, y: r() * H, s: 2 + r() * 5, p: r(), k: r() > 0.5 ? 1 : 2, a: r() * 2})); })();
const draw = (g: Ctx, t: number) => {
  const G = 0.5 + 0.62 * Math.cos(TAU * t - 0.25), lv = [0, 1, 2, 3].map((i) => smooth(clamp((G - i * 0.2 + 0.12) / 0.3))), rot = TAU / 16 + (t * TAU) / 8;
  const RS: [number, number, number, number][] = [[262, 0, 1, 1], [200, TAU / 16, -1, 0.75], [140, 0, 1, 0.7], [84, TAU / 16, 1, 0.8], [40, 0, 1, 0.9]];
  RS.forEach(([R, o, sg, w], i) => {
    const p = koch(R, rot * (i % 2 ? -1 : 1) + o, i > 2 ? lv.slice(0, 2) : i ? lv.slice(0, 3) : lv, sg); g.lineJoin = 'round'; g.beginPath(); trace(g, p);
    const f = g.createRadialGradient(C[0] - R * 0.4, C[1] - R * 0.5, 0, ...C, R * 1.7); f.addColorStop(0, `rgba(255,255,255,${0.34 - i * 0.02})`); f.addColorStop(1, `rgba(120,190,245,${0.1 + 0.05 * i})`); g.fillStyle = f; g.fill();
    for (const [lw, a] of [[22, 0.05], [11, 0.1], [2.6 * w + 1, 0.95]]) { g.lineWidth = lw; g.strokeStyle = `rgba(236,250,255,${a})`; g.stroke(); }
  });
  // jejari hablur
  for (let i = 0; i < 16; i++) { const a = rot + (i * TAU) / 16, l = (i % 2 ? 250 : 330) * (0.45 + 0.55 * lv[1]); g.strokeStyle = 'rgba(240,252,255,0.6)'; g.lineWidth = i % 2 ? 1.6 : 2.6; g.beginPath(); g.moveTo(...pol(22, a, ...C)); g.lineTo(...pol(l, a, ...C)); g.stroke(); for (let k = 1; k < 6; k++) { const q = pol((l * k) / 6, a, ...C), s = 34 * lv[2] * (1 - k / 8); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(...q); g.lineTo(...pol(s, a + e * 0.8, ...q)); g.stroke(); } } }
  for (const q of FR) { const o = Math.max(0, wave(t, q.k, q.p)) ** 3; if (o < 0.02) continue; g.strokeStyle = `rgba(255,255,255,${o * 0.85})`; g.lineWidth = 1.5; for (let k = 0; k < 4; k++) { const a = q.a + (k * TAU) / 8; g.beginPath(); g.moveTo(...pol(q.s * 1.6, a, q.x, q.y)); g.lineTo(...pol(-q.s * 1.6, a, q.x, q.y)); g.stroke(); } }
};
// paku-pakis beku statik di tepi tingkap
const fern = (g: Ctx, x: number, y: number, a: number, l: number, d: number, r: () => number) => { if (d < 0 || l < 5) return; const n = 9; let X = x, Y = y, A = a; g.lineWidth = 0.7 + d * 0.9; for (let i = 0; i < n; i++) { A += (r() - 0.5) * 0.12 + 0.035; const X2 = X + (Math.cos(A) * l) / n, Y2 = Y + (Math.sin(A) * l) / n; g.beginPath(); g.moveTo(X, Y); g.lineTo(X2, Y2); g.stroke(); X = X2; Y = Y2; if (i > 0) for (const s of [-1, 1]) fern(g, X, Y, A + s * 0.92, l * 0.36 * (1 - i / (n + 2)), d - 1, r); } };
const Pane: React.FC = React.memo(() => <canvas width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} ref={(el) => { if (!el) return; const g = el.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); const r = mulberry32(9); g.strokeStyle = 'rgba(238,250,255,0.42)'; g.lineCap = 'round'; for (const [x, y, a, l] of [[0, H, -0.7, 360], [0, 700, -0.3, 250], [160, H, -1.2, 290], [W, H, -2.4, 420], [W, 760, -2.8, 300], [1660, H, -1.8, 300], [W, 0, 2.5, 330], [W, 240, 2.9, 230], [1640, 0, 1.9, 230], [0, 0, 0.7, 300], [220, 0, 1.2, 220], [1380, H, -1.5, 210], [420, H, -1.4, 200]]) fern(g, x, y, a, l, 2, r); }} />);
export const M231KochFrost: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(circle at 38% 48%, #a9dcf7 0%, #5aa6de 32%, #2b66ad 66%, #163b76 100%)'}}><Pane /><Cv draw={draw} /></AbsoluteFill>;
