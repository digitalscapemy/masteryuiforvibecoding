import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Reben 3D (canvas): rantai protein terurai <-> melipat (heliks alfa + helai beta) sambil berputar. */
type V = [number, number, number];
const N = 420, SM = (u: number) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };
// bentuk terlipat: segmen heliks, gelung, helai
const F: V[] = (() => {
  const o: V[] = [], hel = (a: V, b: V, tn: number, n: number) => { for (let i = 0; i < n; i++) { const u = i / n, q = u * tn * TAU, d: V = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d), z: V = [d[0] / L, d[1] / L, d[2] / L], x: V = Math.abs(z[1]) < 0.9 ? [z[2], 0, -z[0]] : [1, 0, 0], xl = Math.hypot(...x) || 1, X: V = [x[0] / xl, x[1] / xl, x[2] / xl], Y: V = [z[1] * X[2] - z[2] * X[1], z[2] * X[0] - z[0] * X[2], z[0] * X[1] - z[1] * X[0]]; o.push([0, 1, 2].map((k) => a[k] + d[k] * u + (X[k] * Math.cos(q) + Y[k] * Math.sin(q)) * 58) as V); } };
  const st = (a: V, b: V, n: number) => { for (let i = 0; i < n; i++) { const u = i / n; o.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u + 12 * Math.sin(u * 16)]); } };
  hel([-240, 250, 40], [-250, -190, 60], 5, 100); st([-190, -260, 20], [-90, 180, -40], 45); st([-30, 210, -40], [10, -230, -20], 45); st([70, -240, 0], [90, 190, 10], 45); hel([170, 230, 60], [260, -150, 40], 4.4, 90); hel([200, -270, -60], [-150, -300, -140], 4, 95); return o;
})();
const S = F.map((_, i) => { let a = 0, b = 0, c = 0, n = 0; for (let k = -5; k <= 5; k++) { const p = F[Math.max(0, Math.min(F.length - 1, i + k))]; a += p[0]; b += p[1]; c += p[2]; n++; } return i > 98 && i < 104 || i > 142 && i < 150 || i > 187 && i < 195 || i > 230 && i < 242 || i > 322 && i < 330 ? [a / n, b / n, c / n] as V : F[i]; });

export const D370RibbonFold: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    const b = g.createRadialGradient(1240, 500, 80, 1200, 540, 1350); b.addColorStop(0, '#f4fff4'); b.addColorStop(0.5, '#cfeee0'); b.addColorStop(1, '#8fc9c6'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    const f = SM(0.5 + 0.5 * Math.cos(TAU * t)), an = TAU * t, ca = Math.cos(an), sa = Math.sin(an);
    const M = S.length, P: V[] = S.map((p, i) => { const u = i / M - 0.5, loc = SM(f * 1.9 - 0.9 * Math.abs(u) * 2), x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca, ux = u * 1500, uy = 150 * Math.sin(u * 9 + TAU * t) + 60 * Math.sin(u * 23 - TAU * t * 2), uz = 120 * Math.cos(u * 11 + TAU * t); return [ux + (x - ux) * loc, uy + (p[1] - uy) * loc, uz + (z - uz) * loc]; });
    const Q = P.map((p) => { const k = 1 + p[2] / 1500; return [1130 + (p[0] * 1.12) * k, 520 + p[1] * 1.08 * k, p[2]] as V; });
    g.save(); g.fillStyle = '#2f6f72'; for (let i = 0; i < M; i += 6) { g.globalAlpha = 0.035; g.beginPath(); g.ellipse(Q[i][0] + 20, 985 + Q[i][2] * 0.12, 74, 15, 0, 0, TAU); g.fill(); } g.restore();
    const seg: {z: number; i: number}[] = []; for (let i = 0; i < M - 1; i++) seg.push({z: (Q[i][2] + Q[i + 1][2]) / 2, i}); seg.sort((a, c) => a.z - c.z);
    const wid = (i: number) => { const lp = [101, 146, 191, 236, 326].some((k) => Math.abs(i - k) < 7) || i < 4 || i > M - 5; return lp ? 9 : i > 104 && i < 230 ? 25 : 23; };
    const hue = (i: number) => 128 + (i / M) * 150;
    for (const s of seg) { const i = s.i, a = Q[Math.max(0, i - 1)], c = Q[Math.min(M - 1, i + 2)], dx = c[0] - a[0], dy = c[1] - a[1], L = Math.hypot(dx, dy) || 1, w1 = wid(i), w2 = wid(i + 1), v: number = Math.min(1, L / 22), nx = -dy / L, ny = dx / L; const e1 = [Q[i][0] + nx * 0, Q[i][1] - w1], p = Q[i], q = Q[i + 1], hz = Math.max(-1, Math.min(1, (q[2] - p[2]) / 9)), li = 46 + 20 * hz + p[2] * 0.055 - ny * 7; void e1; void v;
      g.fillStyle = `hsl(${hue(i)} 62% ${Math.max(18, li)}%)`; g.strokeStyle = g.fillStyle; g.lineWidth = 1.6; g.beginPath(); g.moveTo(p[0], p[1] - w1); g.lineTo(q[0], q[1] - w2); g.lineTo(q[0] + 5, q[1] + w2); g.lineTo(p[0] + 5, p[1] + w1); g.closePath(); g.fill(); g.stroke();
      g.strokeStyle = `hsl(${hue(i)} 80% ${Math.min(94, li + 28)}%)`; g.lineWidth = 3.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(p[0], p[1] - w1); g.lineTo(q[0], q[1] - w2); g.stroke(); g.strokeStyle = `hsl(${hue(i)} 60% ${Math.max(10, li - 22)}%)`; g.lineWidth = 3; g.beginPath(); g.moveTo(p[0] + 5, p[1] + w1); g.lineTo(q[0] + 5, q[1] + w2); g.stroke(); }
    [0, M - 1].forEach((i, k) => { const G = g.createRadialGradient(Q[i][0] - 7, Q[i][1] - 8, 2, Q[i][0], Q[i][1], 24); G.addColorStop(0, '#fff'); G.addColorStop(0.4, k ? '#c08af2' : '#8fe07a'); G.addColorStop(1, k ? '#5a2a9a' : '#2f7a34'); g.fillStyle = G; g.beginPath(); g.arc(Q[i][0], Q[i][1], 22, 0, TAU); g.fill(); });
  });
  void N;
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
