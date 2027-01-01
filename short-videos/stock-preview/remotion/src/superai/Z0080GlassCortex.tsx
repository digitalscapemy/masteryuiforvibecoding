import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tingkap kaca warna berbentuk otak: cahaya beralih antara kaca. Teknik: kaca warna. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rx = mulberry32(19), SD0 = A(150, () => { const a = rx() * TAU, d = Math.sqrt(rx()) * 445; return [Math.cos(a) * d, Math.sin(a) * d]; }); for (let k = 0; k < 6; k++) { const s = SD0.map(() => [0, 0, 0]); for (let y = -445; y < 446; y += 11) for (let x = -445; x < 446; x += 11) { if (x * x + y * y > 445 * 445) continue; let b = 0, m = 1e9; SD0.forEach((p, i) => { const d = (p[0] - x) ** 2 + (p[1] - y) ** 2; if (d < m) { m = d; b = i; } }); s[b][0] += x; s[b][1] += y; s[b][2]++; } s.forEach((v, i) => { if (v[2]) SD0[i] = [v[0] / v[2], v[1] / v[2]]; }); }
const inG = (x: number, y: number) => Math.hypot((x + 20) / 335, (y + 40) / (y > -40 ? 190 : 250)) < 1 || Math.hypot((x - 200) / 130, (y - 138) / 84) < 1 || (Math.abs(x - 70 - y * 0.1) < 40 && y > 100 && y < 300); const VC = SD0.map((p, i) => { let q = A(28, (k) => [Math.cos((k / 28) * TAU) * 450, Math.sin((k / 28) * TAU) * 450]); SD0.forEach((o, j) => { if (j === i || Math.hypot(o[0] - p[0], o[1] - p[1]) > 260) return; const mxx = (p[0] + o[0]) / 2, my = (p[1] + o[1]) / 2, nx = o[0] - p[0], ny = o[1] - p[1], f = (z: number[]) => (z[0] - mxx) * nx + (z[1] - my) * ny, r: number[][] = []; q.forEach((a, m) => { const b = q[(m + 1) % q.length], fa = f(a), fb = f(b); if (fa <= 0) r.push(a); if (fa * fb < 0) { const u = fa / (fa - fb); r.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); } }); q = r; }); return {q, p, b: inG(p[0], p[1]), h: rx()}; });

const draw = (c: Ctx, t: number) => {
  BG(c, '#17131c', '#221b28', '#0f0c13'); for (let j = 0; j < 12; j++) for (let i = -1; i < 11; i++) R(c, i * 200 + (j % 2) * 100 + 3, j * 94 + 3, 194, 88, 7, M('#2a222f', '#3a3040', ((i * 5 + j * 7 + 20) % 9) / 9)); c.fillStyle = '#00000044'; c.fillRect(0, 0, W, H); const X = 660, Y = 540; G(c, X, Y, 780, '#ffb86a', 0.28); for (let i = 0; i < 4; i++) { c.fillStyle = RG(c, X, Y, 1500, ['#d8304a', '#3a6ae0', '#f0a83a', '#6a3ac0'][i] + '2e', '#00000000'); c.beginPath(); const a = 0.05 + i * 0.16 + 0.03 * wave(t, 1, i * 0.2); c.moveTo(X, Y); c.lineTo(X + Math.cos(a) * 1600, Y + Math.sin(a) * 1600); c.lineTo(X + Math.cos(a + 0.13) * 1600, Y + Math.sin(a + 0.13) * 1600); c.fill(); }
  C(c, X, Y, 496, '#4a3f4c', '#17131c', 8); C(c, X, Y, 466, '#0c0a0e'); for (const v of VC) { const l = 0.5 + 0.5 * Math.sin(v.p[0] * 0.006 - v.p[1] * 0.004 - TAU * t + v.h * 0.9), l2 = Math.pow(os(t, 2, v.h), 6), k = v.b ? M(M('#b81c38', '#f0782e', v.h), '#ffe08a', l * 0.6 + l2 * 0.3) : M(M('#142a80', '#2a78c8', v.h), '#9fe0ff', l * 0.34 + l2 * 0.1); const q = v.q.map((z) => [X + z[0], Y + z[1]]); P(c, q, LG(c, X + v.p[0] - 50, Y + v.p[1] - 50, X + v.p[0] + 50, Y + v.p[1] + 50, M(k, '#ffffff', 0.28), k, M(k, '#08060c', 0.32)), '#0c0a0e', 9); } for (let i = 0; i < VC.length; i++) for (let j = i + 1; j < VC.length; j++) { if (VC[i].b === VC[j].b) continue; const sh = VC[i].q.filter((a) => VC[j].q.some((b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1.5)); if (sh.length >= 2) L(c, [[X + sh[0][0], Y + sh[0][1]], [X + sh[1][0], Y + sh[1][1]]], '#0c0a0e', 20); } C(c, X, Y, 458, undefined, '#0c0a0e', 16); C(c, X, Y, 481, undefined, '#6f6070', 5); for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU; C(c, X + Math.cos(a) * 481, Y + Math.sin(a) * 481, 8, '#8a7888', '#17131c', 3); }
  for (let i = 0; i < 40; i++) { const u = fr(t + i * 0.618); C(c, 1150 + (i * 191) % 740, 250 + (i * 131) % 760 - u * 90, 2.6 * Math.sin(u * Math.PI), '#ffdca088'); }
};

export const Z0080GlassCortex: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
