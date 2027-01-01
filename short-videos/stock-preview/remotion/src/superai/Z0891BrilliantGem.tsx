// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Putar y (a) kemudian x (b). */
const R3 = (p: number[], a: number, b: number) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = p[2] * Math.cos(a) - p[0] * Math.sin(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const P = (r, y, a) => [r * Math.cos(a), y, r * Math.sin(a)], A8 = TAU / 8, FA = (() => { const F = []; for (let i = 0; i < 8; i++) { const a = i * A8, T = P(0.54, -0.33, a), T2 = P(0.54, -0.33, a + A8), K = P(0.78, -0.19, a + A8 / 2), G = P(1, 0, a), G2 = P(1, 0, a + A8), GM = P(1, 0, a + A8 / 2), K0 = P(0.78, -0.19, a - A8 / 2); F.push([T, T2, K], [T, K, G, K0], [K, G, GM], [K, GM, G2]); const g = 0.045, D = P(1, g, a), D2 = P(1, g, a + A8), DM = P(1, g, a + A8 / 2), L = P(0.24, 0.72, a + A8 / 2), L0 = P(0.24, 0.72, a - A8 / 2), C = [0, 0.95, 0]; F.push([G, GM, DM, D], [GM, G2, D2, DM], [D, DM, L], [DM, D2, L], [D, L, C, L0]); } F.push(Array.from({length: 8}, (_, i) => P(0.54, -0.33, i * A8))); return F; })();
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const X = 1260, Y = 500, S = 360; c.fillStyle = rgr(c, X, Y, 40, 1250, [[0, '#26324c'], [0.45, '#0f1524'], [1, '#04060c']]); c.fillRect(0, 0, W, H);
  c.fillStyle = '#0a0e18'; c.beginPath(); c.ellipse(X, 930, 460, 92, 0, 0, TAU); c.fill(); c.fillStyle = rgr(c, X, 905, 20, 460, [[0, '#4a628f'], [0.5, '#1c273d'], [1, '#0d1320']]); c.beginPath(); c.ellipse(X, 912, 450, 88, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(160,190,240,.45)'; c.lineWidth = 3; c.stroke(); for (let i = 0; i < 24; i++) { const q = i / 24 * TAU + TAU * t, p = [X + 420 * Math.cos(q), 912 + 80 * Math.sin(q)]; c.fillStyle = 'rgba(190,215,255,.5)'; c.beginPath(); c.ellipse(p[0], p[1], 6, 2.5, 0, 0, TAU); c.fill(); }
  const a = TAU * t, b = 0.42, Q = FA.map((f, i) => { const V = f.map((v) => R3(v, a, b)), n = [0, 1, 2].map((k) => { const [p, q, s] = V, u = q.map((w, j) => w - p[j]), v = s.map((w, j) => w - p[j]); return u[(k + 1) % 3] * v[(k + 2) % 3] - u[(k + 2) % 3] * v[(k + 1) % 3]; }), l = Math.hypot(...n), ce = [0, 1, 2].map((k) => V.reduce((s, v) => s + v[k], 0) / V.length); let N = n.map((v) => v / l); const c0 = R3([0, 0.2, 0], a, b); if (N[0] * (ce[0] - c0[0]) + N[1] * (ce[1] - c0[1]) + N[2] * (ce[2] - c0[2]) < 0) N = N.map((v) => -v); return {V, N, ce, i}; });
  const pj = (v) => [X + v[0] * S, Y - 40 + v[1] * S]; const env = (N, s) => { const u = Math.sin(N[0] * 9 * s + N[1] * 5 + 1.3) * Math.sin(N[1] * 11 * s - N[2] * 6 + 0.7); return ss(-0.35, 0.75, u); };
  for (const back of [1, 0]) for (const q of Q) { if ((q.N[2] < 0) !== !!back) continue; const e = env(q.N, back ? 1.6 : 1), fl = Math.pow(cl(q.N[0] * -0.45 + q.N[1] * -0.55 + q.N[2] * 0.7), 22), h = fr(q.N[0] * 2.1 + q.N[1] * 1.7 + q.i * 0.13), fire = [0, 1, 2].map((k) => 0.5 + 0.5 * Math.cos(TAU * (h + [0, 0.33, 0.67][k]))); const V = q.V.map(pj); pth(c, V);
    const m = back ? 0.85 : 1, col = [18 + 200 * e, 30 + 205 * e, 62 + 190 * e].map((v, k) => Math.min(255, v * m + 95 * (e > 0.4 && e < 0.8 ? 1 : 0.12) * (fire[k] - 0.4) + 255 * fl)); c.fillStyle = `rgba(${col.map(Math.round).join(',')},${back ? 1 : 0.62})`; c.fill(); c.strokeStyle = back ? 'rgba(200,225,255,.25)' : 'rgba(240,248,255,.75)'; c.lineWidth = back ? 1.2 : 2; c.lineJoin = 'round'; c.stroke(); if (fl > 0.45) { const p = pj(q.ce); glow(c, p[0], p[1], 190, '255,255,255', (fl - 0.45) * 1.2); } }
  for (let i = 0; i < 9; i++) { const k = fr(t * 2 + hs(i, 1)), v = pj(R3(P(0.54 + 0.46 * (i % 2), -0.33 + 0.33 * (i % 2), i * A8 * 1.0), a, b)), R = 60 * Math.pow(Math.sin(Math.PI * k), 6); if (R < 1) continue; c.fillStyle = '#fff'; c.beginPath(); for (let j = 0; j < 8; j++) { const q = j % 2 ? R * 0.1 : R, an = j * TAU / 8; c.lineTo(v[0] + q * Math.cos(an), v[1] + q * Math.sin(an)); } c.fill(); glow(c, v[0], v[1], R * 1.2, '190,220,255', 0.6); }
  c.fillStyle = 'rgba(160,200,255,.14)'; c.beginPath(); c.ellipse(X, 905, 150, 26, 0, 0, TAU); c.fill();
};

/** permata potongan brilliant di meja pusing: berputar, faset berkilat. */
export const Z0891BrilliantGem: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
