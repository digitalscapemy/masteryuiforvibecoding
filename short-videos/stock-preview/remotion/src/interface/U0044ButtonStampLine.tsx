import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kilang mengecap butang pil atas tali sawat. Teknik: kartun industri. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#bfe3f5', '#dff1f7'); A(7, (i) => { R(c, 60 + i * 290, 90, 190, 330, 16, '#a7d3ea'); R(c, 76 + i * 290, 106, 74, 298, 10, '#d5eef8'); R(c, 160 + i * 290, 106, 74, 298, 10, '#d5eef8'); }); R(c, 0, 470, W, 34, 0, '#8fbfd8'); A(17, (i) => C(c, 50 + i * 120, 487, 7, '#6ea3c0')); R(c, 0, 940, W, 140, 0, '#5b7488'); R(c, 0, 940, W, 16, 0, '#7691a5'); A(24, (i) => P(c, [[i * 90 - 40, 956], [i * 90 + 5, 956], [i * 90 - 30, 990], [i * 90 - 75, 990]], '#f5c33b'));
  const n = 5, sp = 320, st = fr(t * n), mv = sm(st, 0.5, 1), K = ['#ff6b5e', '#3a86f0', '#21b28b', '#f5a72e', '#9a62e8'], PX = 800, idx = Math.floor(fr(t) * n + 1e-9), pd = st < 0.5 ? kf(st * 2, [[0.08, 0], [0.3, 1], [0.5, 1], [0.85, 0]]) : 0, hit = st < 0.5 ? cl(1 - Math.abs(st * 2 - 0.34) * 8) : 0, by = 740 + hit * 5;
  const gear = (x: number, y: number, r: number, k: string, d: number) => { P(c, A(48, (i) => { const a = (i / 48) * TAU + d * t * TAU, q = i % 4 < 2 ? r : r * 0.82; return [x + Math.cos(a) * q, y + Math.sin(a) * q]; }), k); C(c, x, y, r * 0.5, mx(k, '#ffffff', 0.35)); C(c, x, y, r * 0.18, mx(k, '#000000', 0.5)); };
  A(3, (i) => { R(c, 150 + i * 760, 830, 44, 130, 6, '#4a6072'); R(c, 120 + i * 760, 930, 104, 24, 8, '#3b4d5c'); }); R(c, -60, by, 2040, 96, 48, '#33414d'); R(c, -60, by + 12, 2040, 72, 36, '#4c5d6b'); A(15, (i) => { const x = 20 + i * 138; C(c, x, by + 48, 30, '#8ea2b1'); T(c, x, by + 48, t * TAU * 10, 1, () => { L(c, [[-18, 0], [18, 0]], '#5d707f', 6); L(c, [[0, -18], [0, 18]], '#5d707f', 6); }); }); A(26, (i) => { const x = fr(i / 26 + (idx + mv) * sp / 2080 * 1) * 2080 - 80; R(c, x, by - 3, 40, 9, 3, '#6f8392'); });
  for (let j = -3; j < 5; j++) { const q = j - mv + 0, x = PX + (-q) * sp, id = ((j + 50) * 1 + 0), done = j < 0 || (j === 0 && st * 2 > 0.3), k = K[(((idx + j) % 5) + 5) % 5]; void id; const jj = -j; const xx = PX + (jj + mv) * sp; void x; const dn = jj > 0 || (jj === 0 && st * 2 > 0.32); void done; if (!dn) { SE(c, xx, by, 90, 12, 0.3); R(c, xx - 62, by - 74, 124, 74, 20, LG(c, 0, by - 74, 0, by, '#f5f8fa', '#b9c7d1')); } else { const sq = jj === 0 ? pd : 0; SE(c, xx, by, 130, 12, 0.3); R(c, xx - 116 - sq * 8, by - 72 + sq * 12, 232 + sq * 16, 72 - sq * 12, 36, mx(k, '#000000', 0.25)); R(c, xx - 116 - sq * 8, by - 82 + sq * 12, 232 + sq * 16, 70 - sq * 10, 35, k); R(c, xx - 92, by - 76 + sq * 12, 184, 12, 6, al('#ffffff', 0.4)); R(c, xx - 52, by - 50 + sq * 8, 104, 13, 6, '#ffffff'); } }
  R(c, PX - 230, 210, 56, by - 190, 8, '#e0a322'); R(c, PX + 174, 210, 56, by - 190, 8, '#e0a322'); const hy = 400 + pd * 178; R(c, PX - 40, 300, 80, hy - 270, 6, LG(c, PX - 40, 0, PX + 40, 0, '#dfe8ee', '#8fa1ae')); R(c, PX - 150, hy, 300, 66, 14, '#e25b3c'); R(c, PX - 150, hy, 300, 20, [14, 14, 0, 0], '#f27a5c'); R(c, PX - 128, hy + 66, 256, 30, 8, '#50626f'); R(c, PX - 280, 130, 560, 200, 34, LG(c, 0, 130, 0, 330, '#ffd24a', '#f2b022')); R(c, PX - 280, 290, 560, 40, [0, 0, 34, 34], '#d9951a'); gear(PX - 170, 226, 66, '#8396a5', 2); gear(PX - 74, 252, 42, '#5f7282', -4); R(c, PX + 10, 172, 220, 96, 18, '#2f3d49'); A(4, (i) => R(c, PX + 30 + i * 48, 250 - (20 + 44 * os(t, 5, i * 0.13)), 30, 20 + 44 * os(t, 5, i * 0.13), 5, K[i])); C(c, PX + 250, 154, 15, hit > 0.2 ? '#ff5a4a' : '#8fd06a');
  A(8, (i) => { const u = cl(st * 2 - 0.34) * 1.5; if (u > 0 && u < 1) { const s = i % 2 ? 1 : -1; C(c, PX + s * (160 + u * 190 + i * 8), by - 30 - u * (20 + i * 15), 16 + u * 30, al('#ffffff', 0.85 * (1 - u))); } }); GR(c, 0.05);
};

export const U0044ButtonStampLine: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
