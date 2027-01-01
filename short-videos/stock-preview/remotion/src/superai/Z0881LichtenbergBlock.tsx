// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const r = mulberry32(404), SG = []; const gr = (x, y, a, d, s0, w) => { const n = d ? 5 + Math.floor(r() * 7) : 9; let X = x, Y = y, A = a, s = s0; const P = [[x, y, s]]; for (let i = 0; i < n; i++) { A += (r() - 0.5) * 0.75 + (a - A) * 0.25; const l = (d ? 30 : 46) * (0.6 + r() * 0.7) * Math.pow(0.9, d); X += l * Math.cos(A); Y += l * Math.sin(A); s += l; if (X < -345 || X > 345 || Y < -640 || Y > 8) break; P.push([X, Y, s]); if (i > 0 && d < 6 && r() < 0.5 - d * 0.055) gr(X, Y, A + (r() < 0.5 ? -1 : 1) * (0.4 + r() * 0.65), d + 1, s, w * 0.62); } SG.push({P, w, d}); };
gr(0, 0, -Math.PI / 2, 0, 0, 10); gr(0, 0, -Math.PI / 2 - 0.55, 1, 0, 7); gr(0, 0, -Math.PI / 2 + 0.6, 1, 0, 7); gr(0, 0, -Math.PI / 2 - 1.1, 2, 0, 5); gr(0, 0, -Math.PI / 2 + 1.15, 2, 0, 5); const MX = Math.max(...SG.map((s) => s.P[s.P.length - 1][2]));
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const X = 1270, Y = 870; c.fillStyle = rgr(c, X, 540, 40, 1300, [[0, '#2b1f4e'], [0.5, '#130e28'], [1, '#07060f']]); c.fillRect(0, 0, W, H); c.fillStyle = lgr(c, 0, 900, 0, H, [[0, '#1a1430'], [1, '#08060f']]); c.fillRect(0, 900, W, 180);
  const u = fr(t + 0.45), g = ss(0, 0.5, u) * 1.05, fade = 1 - ss(0.78, 0.98, u), fl = pulse(u, 0.5, 0.03) * 0.8, en = 0.35 + 0.65 * ss(0, 0.45, u) * fade;
  c.save(); c.translate(X, 940); c.scale(1, 0.2); glow(c, 0, 0, 640, '150,110,255', 0.75 * en); c.restore();
  const F = [[-370, -680], [370, -680], [370, 20], [-370, 20]].map(([a, b]) => [X + a, Y + b]), D = [70, -46];
  c.fillStyle = 'rgba(150,130,255,.08)'; pth(c, F.map((p) => [p[0] + D[0], p[1] + D[1]])); c.fill(); c.strokeStyle = 'rgba(200,190,255,.28)'; c.lineWidth = 3; c.stroke(); glow(c, X + 20, Y - 260, 520, '140,90,255', 0.35 * en + 0.3 * fl);
  c.lineCap = c.lineJoin = 'round'; for (const pass of [0, 1, 2]) for (const s of SG) { const lim = g * MX; const Q = []; for (let i = 0; i < s.P.length; i++) { const p = s.P[i]; if (p[2] <= lim) Q.push([X + 24 + p[0], Y - 6 + p[1]]); else if (i) { const q = s.P[i - 1], e = (lim - q[2]) / (p[2] - q[2]); if (e > 0) Q.push([X + 24 + lp(q[0], p[0], e), Y - 6 + lp(q[1], p[1], e)]); break; } else break; } if (Q.length < 2) continue; c.strokeStyle = pass === 0 ? `rgba(130,80,255,${0.13 * fade + 0.1 * fl})` : pass === 1 ? `rgba(176,140,255,${0.75 * fade})` : `rgba(255,250,255,${0.95 * fade})`; c.lineWidth = pass === 0 ? s.w * 2 + 12 : pass === 1 ? s.w * 0.7 + 1.6 : s.w * 0.34 + 0.6; pth(c, Q, false); c.stroke(); if (pass === 2 && g < 1.02 && Q.length < s.P.length) glow(c, Q[Q.length - 1][0], Q[Q.length - 1][1], 16, '235,220,255', 0.9); }
  glow(c, X + 24, Y - 6, 120, '230,210,255', 0.9 * en);
  // muka hadapan blok
  c.fillStyle = lgr(c, F[0][0], F[0][1], F[2][0], F[2][1], [[0, 'rgba(220,210,255,.2)'], [0.35, 'rgba(200,190,255,.03)'], [0.7, 'rgba(200,190,255,.02)'], [1, 'rgba(220,210,255,.14)']]); pth(c, F); c.fill(); for (const [a, b] of [[0, 1], [1, 2]]) { pth(c, [F[a], F[b], [F[b][0] + D[0], F[b][1] + D[1]], [F[a][0] + D[0], F[a][1] + D[1]]]); c.fillStyle = a ? 'rgba(170,150,255,.16)' : 'rgba(230,222,255,.28)'; c.fill(); } c.strokeStyle = 'rgba(238,232,255,.85)'; c.lineWidth = 4; pth(c, F); c.stroke(); c.lineWidth = 2.5; for (const i of [0, 1, 2]) { pth(c, [F[i], [F[i][0] + D[0], F[i][1] + D[1]]], false); c.stroke(); } pth(c, [0, 1, 2].map((i) => [F[i][0] + D[0], F[i][1] + D[1]]), false); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.1)'; pth(c, [[F[0][0] + 50, F[0][1] + 20], [F[0][0] + 170, F[0][1] + 20], [F[0][0] + 50, F[0][1] + 330]]); c.fill();
  c.fillStyle = lgr(c, 0, 880, 0, 960, [[0, '#4a3d78'], [0.15, '#2a2148'], [1, '#120e22']]); pth(c, [[X - 410, 888], [X + 430, 888], [X + 470, 962], [X - 450, 962]]); c.fill(); c.fillStyle = `rgba(170,130,255,${0.4 + 0.6 * en})`; c.fillRect(X - 60, 918, 130, 8);
};

/** blok akrilik dengan rajah kilat beku: dahan kilat tumbuh dan pudar. */
export const Z0881LichtenbergBlock: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
