import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Carta garis dikait pada baju panas, gelung muncul baris demi baris. Teknik: sulaman. */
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
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const CW = 40, CH = 34, NX = 50, NY = 34, VL = [9, 11, 10, 13, 12, 15, 14, 17, 16, 19, 21, 20, 23], GX = (i: number) => { const u = ((i - 1) / 48) * 12, k = Math.min(11, Math.max(0, Math.floor(u))); return Math.round(lp(VL[k], VL[k + 1], u - k)); }, BK = (i: number, j: number) => { const y = 31 - j; if (y === 1 || y === 0) return (i + y) % 2 ? '#f4e8d0' : '#c8322e'; if (y === 3) return i % 4 < 2 ? '#f4e8d0' : '#1f5a45'; const g = GX(i) + 3; if (y === g || y === g + 1) return '#e0403a'; const b = Math.floor(i / 4), bh = 3 + [3, 4, 3, 5, 6, 5, 7, 8, 8, 10, 11, 10, 12][b % 13]; if (i % 4 < 2 && y > 4 && y < bh + 4) return '#f4e8d0'; if (y > g + 4 && (i + y * 2) % 8 === 0) return '#8fbfa0'; return '#1f5a45'; };
const draw = (c: Ctx, t: number) => {
  BG(c, '#123a2c'); const g = kf(t, [[0.04, 0.22], [0.56, 1.05], [0.72, 1.05], [0.98, 0.22]]) * NY; const sway = (y: number) => 5 * sn(t, 1, y * 0.0006);
  for (let j = NY - 1; j >= 0; j--) { const row = NY - 1 - j, v = cl(g - row); if (v <= 0) continue; for (let i = 0; i < NX; i++) { const vis = v >= 1 ? 1 : cl(v * NX - (row % 2 ? NX - 1 - i : i)); if (vis <= 0) continue; const x = i * CW - 40 + sway(j * CH), y = j * CH - 30, k = BK(i, j), s = vis; for (const d of [-1, 1]) { const q = [[x + CW / 2 + d * 1, y + CH * 1.16], [x + CW / 2 + d * CW * 0.5, y + CH * 0.3 * s], [x + CW / 2 + d * CW * 0.44, y - CH * 0.08], [x + CW / 2 + d * CW * 0.16, y + CH * 0.34]]; SM(c, q.map((p) => [p[0] + 2, p[1] + 4]), true, al('#04140e', 0.5)); SM(c, q, true, k, k, 2); L(c, [[x + CW / 2 + d * CW * 0.38, y + CH * 0.18], [x + CW / 2 + d * CW * 0.1, y + CH * 0.86]], al('#ffffff', 0.2), 3); L(c, [[x + CW / 2 + d * CW * 0.28, y + CH * 0.16], [x + CW / 2 + d * CW * 0.05, y + CH * 0.72]], mx(k, '#04140e', 0.3), 2); } } }
  const rw = Math.min(NY - 1, Math.floor(g)), ty = (NY - 1 - rw) * CH - 30, u = fr(g) * (g < NY ? 1 : 0), hx0 = (rw % 2 ? 1 - u : u) * NX * CW - 40; if (ty > -60) { for (let i = 0; i < NX; i++) { const x = i * CW - 20 + sway(ty); AR(c, x, ty + 30, 13, Math.PI, TAU, BK(i, NY - 1 - rw), 8); } const nd = (y: number, r: number, k: string) => T(c, hx0, y, r, 1, () => { L(c, [[-900, 12], [900, 12]], al('#04140e', 0.4), 20); L(c, [[-900, 0], [900, 0]], LG(c, 0, -10, 0, 10, '#f5d9a8', '#c9945a'), 18); L(c, [[-900, -5], [900, -5]], al('#ffffff', 0.5), 4); void k; }); nd(ty + 18, 0.012 * sn(t, 20), ''); SM(c, [[hx0, ty + 20], [hx0 + 90, ty - 40], [hx0 + 260, ty + 10], [hx0 + 420, ty - 90], [hx0 + 700, ty - 160]], false, null, '#1f5a45', 11); } GR(c, 0.1);
};

export const U0145KnittedTrend: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, (t + 0.64) % 1);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
