import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Reben penanda disulam jahitan demi jahitan. Teknik: sulaman. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const r0 = mulberry32(4), ROWS = 46, ST0: number[][] = []; for (let j = 0; j < ROWS; j++) { const y = 220 + j * 14, l = 520, r = 940, n = 7, vy = 220 + (ROWS - 1) * 14, k = Math.max(0, (y - (vy - 190)) / 190) * 210; for (let i = 0; i < n; i++) { const ii = j % 2 ? n - 1 - i : i, a = l + (ii * (r - l)) / n, b = l + ((ii + 1) * (r - l)) / n, cx = 730; if (k > 0) { const a2 = a, b2 = b; if (a2 > cx - k && b2 < cx + k) continue; ST0.push([b2 > cx - k && a2 < cx ? a2 : a2 < cx + k && b2 > cx ? cx + k : a2, y, b2 > cx - k && a2 < cx ? Math.min(b2, cx - k) : b2, y + 3, r0()]); } else ST0.push([a, y, b, y + 3, r0()]); } }
const draw = (c: Ctx, t: number) => {
  BG(c, '#e6d8bf'); for (let i = 0; i < 275; i++) { c.fillStyle = al(i % 2 ? '#ffffff' : '#9a8560', 0.1 + ((i * 29) % 7) * 0.012); c.fillRect(i * 7, 0, 3, H); } for (let i = 0; i < 155; i++) { c.fillStyle = al(i % 2 ? '#ffffff' : '#8a7550', 0.1 + ((i * 31) % 7) * 0.012); c.fillRect(0, i * 7, W, 3); } GL(c, 300, 80, 1100, '#fff8e6', 0.5); 
  const g = kf(t, [[0.03, 0], [0.62, 1], [0.8, 1], [0.97, 0]]), n = ST0.length, f = g * n, dn = 0; SM(c, [[490, 190], [970, 190], [970, 900], [730, 690], [490, 900]], false, null, 'rgba(0,0,0,0)', 1);
  const bd = [[490, 186], [970, 186], [970, 900], [730, 694], [490, 900], [490, 186]]; for (let s = 0; s < 5; s++) { const a = bd[s], b = bd[s + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.round(d / 30), o = fr(t * 2); for (let i = 0; i < m; i++) { const u0 = (i + o) / m, u1 = Math.min(1, u0 + 0.62 / m); if (u0 >= 1) continue; const p = [lp(a[0], b[0], u0), lp(a[1], b[1], u0)], q = [lp(a[0], b[0], u1), lp(a[1], b[1], u1)]; L(c, [[p[0] + 3, p[1] + 5], [q[0] + 3, q[1] + 5]], al('#4a3820', 0.3), 9); L(c, [p, q], '#2d4a7c', 8); L(c, [[p[0], p[1] - 2], [q[0], q[1] - 2]], '#6f8fc0', 2.5); } }
  let tip = [520, 220]; ST0.forEach((s, i) => { if (i < dn || i > f) return; const k = cl(f - i), x2 = lp(s[0], s[2], k); if (Math.abs(s[2] - s[0]) < 4) return; L(c, [[s[0] + 3, s[1] + 6], [x2 + 3, s[3] + 6]], al('#4a1010', 0.28), 13); L(c, [[s[0], s[1]], [x2, s[3]]], mx('#c22f35', '#e0484a', s[4]), 13); L(c, [[s[0] + 3, s[1] - 3], [x2 - 3, s[3] - 3]], al('#ffb0a0', 0.55), 3); L(c, [[s[0] + 4, s[1] + 3], [x2 - 4, s[3] + 3]], al('#7a1218', 0.5), 2); tip = [x2, s[3]]; });
  const nx = tip[0] + 90 + 20 * sn(t, 20), ny = tip[1] - 60 + 14 * sn(t, 20, 0.25), ex = nx + 300, ey = ny - 190; SM(c, [tip, [tip[0] + 40, tip[1] + 60], [nx + 170, ny + 130], [ex + 60, ey + 130], [ex - 10, ey + 8]], false, null, al('#4a3820', 0.2), 8); SM(c, [tip, [tip[0] + 40, tip[1] + 40], [nx + 170, ny + 110], [ex + 60, ey + 110], [ex - 14, ey + 10]], false, null, '#d23a3f', 7);
  T(c, 8, 20, 0, 1, () => P(c, [[nx - 50, ny + 32], [ex - 8, ey - 12], [ex + 10, ey + 14]], al('#4a3820', 0.25))); P(c, [[nx - 50, ny + 32], [ex - 6, ey - 11], [ex + 9, ey + 11]], LG(c, ex - 10, ey - 12, ex + 12, ey + 14, '#ffffff', '#9aa4b0', '#5d6773')); L(c, [[ex - 30, ey + 16], [ex - 4, ey + 1]], '#3a4250', 5); GR(c, 0.08);
};

export const U0037StitchedBookmark: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, (t + 0.7) % 1);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
