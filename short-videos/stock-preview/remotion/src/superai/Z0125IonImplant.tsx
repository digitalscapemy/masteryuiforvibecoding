import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pancaran ion ditanam dalam silikon: ion menembusi dan berhenti berlapis. Teknik: infografik bulat. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rJ = mulberry32(83), IO = A(120, () => ({y: rJ(), p: rJ(), d: 0.15 + Math.pow(rJ(), 0.8) * 0.75, w: (rJ() - 0.5) * 2, s: 1 + Math.floor(rJ() * 2)}));

const draw = (c: Ctx, t: number) => {
  BG(c, '#101a3f', '#16245a', '#0c1433'); const X0 = 1020, Z = 62; for (let i = 0; i < 12; i++) L(c, [[0, 60 + i * 90], [X0, 60 + i * 90]], '#ffffff07', 3); const ab = A(5, (i) => 90 + i * 150); ab.forEach((x, i) => { const g = os(t, 4, -i / 5); for (const d of [-1, 1]) R(c, x, d < 0 ? 80 : 760, 66, 240, 12, M(i % 2 ? '#4a5aa8' : '#5f72c8', '#a8b8ff', g * 0.6), '#0c1433', 5); }); c.fillStyle = LG(c, 0, 360, 0, 720, '#4affb000', '#4affb02e', '#4affb000'); c.fillRect(0, 340, X0, 400); const ht = A(30, () => 0), HY = A(18, () => 0); void ht; const lt: number[][] = []; for (let j = -1; j < 19; j++) for (let i = 0; i < 16; i++) lt.push([X0 + 40 + i * Z + (j % 2 ? Z / 2 : 0), j * Z + 12]);
  R(c, X0, -10, W - X0 + 20, H + 20, 0, LG(c, X0, 0, W, 0, '#3a4a9a', '#1f2a66')); for (const q of IO) { const u = fr(t * q.s + q.p), e = cl((u - 0.42) / 0.16); if (e > 0 && e < 1 && u < 0.6) HY[0] = 1; } const fly = IO.map((q) => { const u = fr(t * q.s + q.p), y0 = 400 + q.y * 280, xe = X0 + 60 + q.d * 640, ye = y0 + q.w * 90 * q.d * 1.4; if (u < 0.4) return {x: mx(-60, X0, u / 0.4), y: y0, v: 1, a: 1, st: 0, q, y0}; const e = 1 - Math.pow(1 - cl((u - 0.4) / 0.2), 3); return {x: mx(X0, xe, e), y: mx(y0, ye, e) + 12 * Math.sin(e * 14) * (1 - e), v: 1 - e, a: u > 0.88 ? 1 - sm((u - 0.88) / 0.12) : 1, st: e, q, y0}; });
  for (let i = 0; i < lt.length; i++) { const [x, y] = lt[i]; let dx = 0, dy = 0; for (const f of fly) if (f.st > 0 && f.st < 0.98) { const d = Math.hypot(f.x - x, f.y - y); if (d < 90) { const k = ((90 - d) / 90) * 15 * f.v; dx += ((x - f.x) / (d + 1)) * k; dy += ((y - f.y) / (d + 1)) * k; } } if (i % 1 === 0) { L(c, [[x + dx, y + dy], [x + Z / 2, y + Z]], '#7f92e044', 4); L(c, [[x + dx, y + dy], [x - Z / 2, y + Z]], '#7f92e044', 4); } C(c, x + dx, y + dy, 15, M('#7f92e0', '#ffffff', cl(Math.hypot(dx, dy) / 16)), '#1f2a66', 4); } L(c, [[X0, -10], [X0, H + 10]], '#a8b8ff', 9); for (const f of fly) { c.globalAlpha = f.a; if (f.v > 0.02) { const l = 90 * f.v; for (let k = 0; k < 6; k++) L(c, [[f.x - (l * k) / 6, f.y], [f.x - (l * (k + 1)) / 6, f.y]], `rgba(74,255,176,${0.6 * (1 - k / 6)})`, 10 - k); } if (f.st > 0) { L(c, A(9, (k) => { const e = (f.st * k) / 8, xe = X0 + 60 + f.q.d * 640, ye = f.y0 + f.q.w * 90 * f.q.d * 1.4; return [mx(X0, xe, e), mx(f.y0, ye, e) + 12 * Math.sin(e * 14) * (1 - e)]; }), '#ff7fc055', 4); } C(c, f.x, f.y, 12, f.st > 0.9 ? '#ff7fc0' : '#4affb0', '#ffffff', 3); c.globalAlpha = 1; if (f.st > 0 && f.st < 0.3) G(c, X0, f.y0, 80, '#ffffff', 0.7 * (1 - f.st / 0.3)); } for (let i = 0; i < 4; i++) { const u = fr(t * 4 + i / 4); L(c, [[700 + u * 120, 220], [760 + u * 120, 250], [700 + u * 120, 280]], `rgba(74,255,176,${Math.sin(u * Math.PI)})`, 10); }
};

export const Z0125IonImplant: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
