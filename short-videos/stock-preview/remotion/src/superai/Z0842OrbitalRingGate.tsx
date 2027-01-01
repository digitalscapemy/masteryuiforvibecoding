// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
/** Putar y (a) kemudian x (b). */
const R3 = (p: number[], a: number, b: number) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = p[2] * Math.cos(a) - p[0] * Math.sin(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const NS = 22, r = mulberry32(3), ST = rg(240, () => [r() * W, r() * H, 0.6 + r() * 1.8, r()]), TR = rg(26, () => [r(), r() * TAU, 0.15 + 0.6 * Math.sqrt(r()), 1 + Math.floor(r() * 2), r()]);
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lgr(c, 0, 0, W, H, [[0, '#071320'], [0.6, '#0d2836'], [1, '#04090f']]); c.fillRect(0, 0, W, H);
  for (const s of ST) { c.fillStyle = `rgba(215,240,255,${0.35 + 0.4 * Math.sin(TAU * (t * (1 + Math.floor(s[3] * 3)) + s[3]))})`; c.beginPath(); c.arc(s[0], s[1], s[2], 0, TAU); c.fill(); }
  // planet
  glow(c, 560, 1620, 1260, '90,220,210', 0.55); c.save(); c.beginPath(); c.arc(560, 1620, 980, 0, TAU); c.clip(); c.fillStyle = rgr(c, 560, 1620, 200, 1000, [[0, '#0c5b62'], [0.85, '#1f8f92'], [1, '#a8fff0']]); c.fillRect(-500, 600, 2200, 600); for (let i = 0; i < 22; i++) { const x = fr(hs(i, 2) + t) * 2400 - 500, y = 680 + hs(i, 5) * 400 + ((x - 560) / 980) ** 2 * 260; c.fillStyle = `rgba(230,255,250,${0.1 + 0.2 * hs(i, 7)})`; c.beginPath(); c.ellipse(x, y, 90 + 180 * hs(i, 3), 8 + 14 * hs(i, 4), (x - 560) / 2400, 0, TAU); c.fill(); } c.fillStyle = lgr(c, 0, 640, 300, 1080, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(2,10,16,.75)']]); c.fillRect(0, 600, W, 500); c.restore();
  const AX = -0.98, TI = 0.2, CX = 1300, CY = 460, pr = (p) => { const q = R3(p, AX, TI), f = 1900 / (1900 - q[2]); return [CX + q[0] * f, CY + q[1] * f, q[2]]; };
  const trail = (front) => { for (const [p, a, rr, k, h] of TR) { const u = fr(t * k * 2 + p) * 2 - 1, z = -u * 1900, L = 260; const A = [rr * 330 * Math.cos(a), rr * 330 * Math.sin(a), z], B = [A[0], A[1], z + L]; if ((z + L / 2 < 0) !== front) continue; const P = pr(A), Q = pr(B), o = Math.sin(Math.PI * (u + 1) / 2) ** 0.7, col = h > 0.5 ? '255,214,150' : '150,255,240'; const g = c.createLinearGradient(P[0], P[1], Q[0], Q[1]); g.addColorStop(0, `rgba(${col},${o})`); g.addColorStop(1, `rgba(${col},0)`); c.strokeStyle = g; c.lineWidth = 3.5 + 3 * h; c.lineCap = 'round'; pth(c, [P, Q], false); c.stroke(); glow(c, P[0], P[1], 22, col, 0.9 * o); } };
  const box = []; for (let i = 0; i < NS; i++) { const a0 = (i + 0.06) / NS * TAU + t * TAU / NS * 2, a1 = a0 + 0.88 / NS * TAU, big = i % 2 === 0, R0 = 318, R1 = big ? 430 : 396, Z = big ? 62 : 42, V = (a, R, z) => pr([R * Math.cos(a), R * Math.sin(a), z]); const A = [V(a0, R0, Z), V(a1, R0, Z), V(a1, R1, Z), V(a0, R1, Z)], B = [V(a0, R0, -Z), V(a1, R0, -Z), V(a1, R1, -Z), V(a0, R1, -Z)], am = (a0 + a1) / 2, li = (x, y, z) => { const n = R3([x, y, z], AX, TI); return cl(0.18 + 0.8 * Math.max(0, n[0] * -0.35 + n[1] * -0.6 + n[2] * 0.7)); };
    box.push([A, li(0, 0, 1), 0, i], [B, li(0, 0, -1), 0, i], [[A[0], A[1], B[1], B[0]], li(-Math.cos(am), -Math.sin(am), 0), 1, i], [[A[3], A[2], B[2], B[3]], li(Math.cos(am), Math.sin(am), 0), 2, i], [[A[0], A[3], B[3], B[0]], li(Math.sin(a0), -Math.cos(a0), 0), 0, i], [[A[1], A[2], B[2], B[1]], li(-Math.sin(a1), Math.cos(a1), 0), 0, i]); }
  box.forEach((b) => (b[4] = (b[0][0][2] + b[0][1][2] + b[0][2][2] + b[0][3][2]) / 4)); box.sort((a, b) => a[4] - b[4]);
  const disc = rg(60, (i) => pr([318 * Math.cos(i / 60 * TAU), 318 * Math.sin(i / 60 * TAU), 0])); let done = false; const mid = () => { pth(c, disc); c.fillStyle = rgr(c, CX, CY, 20, 330, [[0, 'rgba(190,255,245,.5)'], [0.7, 'rgba(60,200,200,.2)'], [1, 'rgba(160,255,240,.5)']]); c.fill(); for (let k = 0; k < 4; k++) { const q = fr(t * 2 + k / 4), P = rg(60, (i) => pr([318 * q * Math.cos(i / 60 * TAU), 318 * q * Math.sin(i / 60 * TAU), 0])); pth(c, P); c.strokeStyle = `rgba(210,255,250,${0.5 * Math.sin(Math.PI * q)})`; c.lineWidth = 3; c.stroke(); } trail(true); };
  trail(false); for (const [P, L, k, i, z] of box) { if (!done && z > 0) { mid(); done = true; } pth(c, P); c.fillStyle = k === 1 ? mix('#39d6cb', '#d8fffa', 0.3 + 0.4 * L + 0.3 * Math.sin(TAU * (t * 3 + i / NS * 2))) : mix('#1a2a35', '#c5d6da', L); c.fill(); c.strokeStyle = 'rgba(5,14,20,.7)'; c.lineWidth = 1.6; c.stroke(); }
};

/** gelang gerbang gergasi di orbit planet: segmen berputar, cahaya melintas. */
export const Z0842OrbitalRingGate: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
