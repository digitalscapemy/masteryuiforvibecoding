import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Cakera batu di kolam tenggelam timbul, riak berganda. Teknik: air canvas. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const r0 = mulberry32(21), PB = A(150, () => [r0() * W, r0() * H, 8 + r0() * 26, r0() * 3, r0()]), CX = 640, CY = 560;
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#8fe3d6', '#4cc2bd', '#1f8f9a'); c.fillRect(0, 0, W, H);
  const wv = (d: number) => A(4, (k) => { const u = fr(t * 2 - k / 4), R0 = u * 1350; return Math.exp(-(((d - R0) / 46) ** 2)) * (1 - u); }).reduce((a, b) => a + b, 0);
  PB.forEach((p) => { const d = Math.hypot(p[0] - CX, p[1] - CY), o = wv(d) * 16, x = p[0] + ((p[0] - CX) / (d + 1)) * o, y = p[1] + ((p[1] - CY) / (d + 1)) * o; EL(c, x + 5, y + 8, p[2] * 1.15, p[2] * 0.85, al('#0c5560', 0.18), null, 0, p[3]); EL(c, x, y, p[2], p[2] * 0.72, al(['#f4e3c0', '#d9c49a', '#b8d8c4', '#e8b995'][Math.floor(p[4] * 4)], 0.6), null, 0, p[3]); });
  c.lineJoin = 'round';
  for (let j = -1; j < 9; j++) for (let i = -1; i < 14; i++) { const o = (i * 7 + j * 13) % 10 / 10, x = i * 150 + (j % 2) * 75 + 22 * sn(t, 1, o), y = j * 140 + 22 * sn(t, 1, o + 0.3); SM(c, A(7, (k) => { const a = (k / 7) * TAU + o * 3, q = 80 + 16 * sn(t, 2, o + k * 0.23); return [x + Math.cos(a) * q, y + Math.sin(a) * q * 0.9]; }), true, null, al('#ffffff', 0.13), 5 + 4 * os(t, 1, o)); }
  const pz = kf(t * 2, [[0, 0], [0.14, 1], [0.3, 1], [0.55, 0]]);
  A(4, (k) => { const u = fr(t * 2 - k / 4 - 0.1), r = 215 + u * 1150, a = (1 - u) ** 1.5 * sm(u, 0, 0.06); C(c, CX, CY, r + 15, null, al('#0a5a66', 0.35 * a), 26); C(c, CX, CY, r, null, al('#ffffff', 0.75 * a), 11); C(c, CX, CY, r - 18, null, al('#e6fffb', 0.3 * a), 22); });
  SE(c, CX + 34 - pz * 20, CY + 46 - pz * 28, 270, 265, 0.5, '#06434d');
  const s = 1 - pz * 0.05; T(c, CX, CY, 0, s, () => {
    C(c, 0, 0, 215, LG(c, -150, -170, 150, 180, '#f5efe2', '#b9b3a4', '#7d7a70')); C(c, 0, 0, 186, LG(c, -120, -150, 130, 150, '#9f9b8e', '#e6dfcf')); C(c, 0, 0, 172, LG(c, -120, -150, 130, 150, '#efe8d8', '#c9c2b0'));
    PB.slice(0, 90).forEach((p) => { const a = p[3] * 2.1, q = Math.sqrt(p[4]) * 165; C(c, Math.cos(a) * q, Math.sin(a) * q, p[2] * 0.11, al('#6c675a', 0.35)); });
    C(c, 0, 0, 58, null, mx('#8a8474', '#2a8f93', pz), 15); L(c, [[0, -74], [0, -18]], '#dcd4c2', 36); L(c, [[0, -74], [0, -14]], mx('#8a8474', '#2a8f93', pz), 15);
    C(c, 0, 0, 215, al('#35b0b0', pz * 0.42)); AR(c, 0, 0, 205, Math.PI * 1.05, Math.PI * 1.6, al('#ffffff', 0.55), 7);
  });
  for (const s2 of [1, 2]) C(c, CX, CY, 222 + s2 * 9 + pz * 6, null, al('#ffffff', 0.35 / s2), 5);
  GL(c, 1700, 100, 900, '#f2fffb', 0.4); GR(c, 0.03);
};

export const U0009PondPushButton: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
