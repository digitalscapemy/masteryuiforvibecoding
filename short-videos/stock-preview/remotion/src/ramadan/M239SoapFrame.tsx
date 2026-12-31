import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, TAU, wave} from '../lib';
import {css, Ctx, Cv, mixc, P2, P3, rotX, rotY} from './M201CompassConstruct';

/** Filem sabun dalam bingkai oktahedron tembaga: 12 selaput bertemu di tengah, warna nipis mengalir turun. */
const CX = 690, CY = 545, S = 375, V: P3[] = [[0, 1.12, 0], [0, -1.12, 0], [1, 0, 0], [0, 0, 1], [-1, 0, 0], [0, 0, -1]];
const E: [number, number][] = [[0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [3, 4], [4, 5], [5, 2]];
const N = 30;
const pr = (p: P3): P2 => { const k = 5.2 / (5.2 - p[2]); return [CX + p[0] * S * k, CY - p[1] * S * k]; };
const film = (h: number): P3 => { const f = (l: number) => 0.5 - 0.5 * Math.cos((TAU * h * 1.33) / l), q = 1 / (1 + h * 0.12); return [90 + 165 * mixq(f(0.65), q), 90 + 165 * mixq(f(0.55), q), 96 + 159 * mixq(f(0.45), q)]; };
const mixq = (v: number, q: number) => 0.55 + (v - 0.55) * q;
const draw = (g: Ctx, t: number, L: 0 | 1 | 2) => {
  const a = (t * TAU) / 4 + 0.35, R = (p: P3): P3 => rotX(rotY(p, a), 0.3), W = V.map(R), bob = 9 * wave(t, 1);
  g.save(); g.translate(0, bob);
  const T: {p: P3[]; z: number; c: P3; o: number}[] = [];
  for (const [i, j] of E) for (let u = 0; u < N; u++) for (let v = 0; v < N - u; v++) for (const k of [0, 1]) {
    if (k && v >= N - u - 1) continue; const at = (x: number, y: number): P3 => [0, 1, 2].map((q) => (W[i][q] * x + W[j][q] * y) / N) as P3;
    const p = k ? [at(u + 1, v), at(u + 1, v + 1), at(u, v + 1)] : [at(u, v), at(u + 1, v), at(u, v + 1)], c: P3 = [0, 1, 2].map((q) => (p[0][q] + p[1][q] + p[2][q]) / 3) as P3;
    const h = 1.05 - 0.62 * c[1] + 0.2 * Math.sin(3.1 * c[0] + 2.2 * c[1] + TAU * t) + 0.16 * Math.sin(4.3 * c[2] - 3 * c[1] + TAU * t * 2) + 0.12 * Math.sin(6 * (c[0] + c[2]) + 5 * c[1] - TAU * t); T.push({p, z: c[2], c: film(h), o: 0.3 + 0.2 * Math.abs(c[0]) });
  }
  const bars = E.map(([i, j]) => ({i, j, z: (W[i][2] + W[j][2]) / 2})).sort((p, q) => p.z - q.z);
  const bar = (b: (typeof bars)[0]) => { const A = pr(W[b.i]), B = pr(W[b.j]), k = 1 + b.z * 0.24, an = Math.atan2(B[1] - A[1], B[0] - A[0]) + Math.PI / 2, nx = Math.cos(an) * 9 * k, ny = Math.sin(an) * 9 * k, sg = ny < 0 || (ny === 0 && nx < 0) ? 1 : -1, l = g.createLinearGradient(A[0] + nx * sg, A[1] + ny * sg, A[0] - nx * sg, A[1] - ny * sg); ['#e79a63', '#ffe6c8', '#d57a43', '#8a3f1c', '#c56a3a'].forEach((c, q) => l.addColorStop(q / 4, c)); g.strokeStyle = l; g.lineCap = 'round'; g.lineWidth = 15 * k; g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.stroke(); };
  if (L === 0) bars.filter((b) => b.z < 0).forEach(bar);
  if (L === 1) for (const f of T.sort((p, q) => p.z - q.z)) { const P = f.p.map(pr), s = css(f.c, f.o); g.fillStyle = s; g.beginPath(); g.moveTo(...P[0]); g.lineTo(...P[1]); g.lineTo(...P[2]); g.closePath(); g.fill(); }
  if (L < 2) { g.restore(); return; }
  // sempadan Plateau: garis terang dari pusat ke bucu
  const O = pr([0, 0, 0]); for (const w of W) { const B = pr(w); g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 3; g.beginPath(); g.moveTo(...O); g.lineTo(...B); g.stroke(); g.strokeStyle = 'rgba(160,120,200,0.25)'; g.lineWidth = 9; g.stroke(); }
  bars.filter((b) => b.z >= 0).forEach(bar);
  for (const w of W) { const p = pr(w), r = 19 * (1 + w[2] * 0.24), l = g.createRadialGradient(p[0] - r * 0.35, p[1] - r * 0.4, 1, ...p, r); l.addColorStop(0, '#fff4e4'); l.addColorStop(0.4, '#e08a52'); l.addColorStop(1, '#7c3616'); g.fillStyle = l; g.beginPath(); g.arc(...p, r, 0, TAU); g.fill(); }
  g.restore();
};
const BB = (() => { const r = mulberry32(27); return Array.from({length: 15}, () => ({x: 80 + r() * 1760, r: 12 + r() ** 2 * 54, p: r(), h: r(), k: 1})); })();
const bub = (g: Ctx, t: number) => { for (const b of BB) { const u = (b.p + t * b.k) % 1, x = b.x + 26 * wave(t, 2, b.h), y = 1180 - u * 1320, l = g.createRadialGradient(x, y, b.r * 0.55, x, y, b.r), h = film(0.6 + b.h + 0.2 * wave(t, 1, b.h)), o = b.x > 1150 ? 0.55 : 1; l.addColorStop(0, 'rgba(255,255,255,0.04)'); l.addColorStop(0.8, css(mixc(h, [255, 255, 255], 0.3), 0.28 * o)); l.addColorStop(1, css(h, 0.75 * o)); g.fillStyle = l; g.beginPath(); g.arc(x, y, b.r, 0, TAU); g.fill(); g.fillStyle = `rgba(255,255,255,${0.85 * o})`; g.beginPath(); g.ellipse(x - b.r * 0.42, y - b.r * 0.46, b.r * 0.2, b.r * 0.1, -0.8, 0, TAU); g.fill(); } };
export const M239SoapFrame: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(125deg, #fbe3ea 0%, #e6def8 45%, #cfeaf2 100%)'}}><Cv draw={(g, t) => { bub(g, t); draw(g, t, 0); }} /><Cv res={0.4} draw={(g, t) => draw(g, t, 1)} /><Cv draw={(g, t) => draw(g, t, 2)} /></AbsoluteFill>;
