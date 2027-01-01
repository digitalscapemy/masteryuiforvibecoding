import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Suis pil sebagai terowong kereta api kecil. Teknik: ilustrasi buku cerita. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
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
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const WD = (c: Ctx, x: number, y: number, r0: number, r1: number, a0: number, a1: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r1), a0, a1); if (r0 > 0) c.arc(x, y, r0, a1, a0, true); else c.lineTo(x, y); c.closePath(); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const tree = (c: Ctx, x: number, y: number, s: number, k: string) => { R(c, x - 6 * s, y - 30 * s, 12 * s, 34 * s, 3, '#7b5434'); EL(c, x, y - 70 * s, 42 * s, 54 * s, k); EL(c, x - 12 * s, y - 84 * s, 20 * s, 26 * s, al('#ffffff', 0.18)); };
const draw = (c: Ctx, t: number) => {
  const d = kf(t, [[0.08, 0], [0.34, 1], [0.58, 1], [0.84, 0]]), v = Math.sin(Math.PI * d);
  BG(c, '#bfe7e2', '#f9f0d3'); C(c, 1560, 210, 90, '#fff3b8'); A(5, (i) => { const x = fr(t + i * 0.23) * 2500 - 300, y = 120 + (i * 83) % 240; EL(c, x, y, 110, 30, al('#ffffff', 0.85)); EL(c, x - 30, y - 24, 54, 38, al('#ffffff', 0.85)); EL(c, x + 34, y - 18, 44, 32, al('#ffffff', 0.85)); });
  P(c, [[0, 640], [240, 430], [430, 560], [720, 380], [980, 580], [1300, 400], [1560, 560], [1760, 440], [W, 560], [W, H], [0, H]], '#9fd0bd'); SM(c, [[-50, 1200], [-50, 700], [300, 590], [800, 680], [1300, 590], [2000, 700], [2000, 1200]], true, '#82c08f'); A(16, (i) => tree(c, 60 + i * 124, 690 + Math.sin(i * 1.9) * 24, 0.8 + (i % 3) * 0.2, i % 2 ? '#4f9a6b' : '#65ad74')); SM(c, [[-50, 1200], [-50, 800], [500, 740], [1300, 790], [2000, 760], [2000, 1200]], true, '#67ad72');
  const x = 430, y = 520, w = 1060, h = 360; SE(c, 960, y + h + 30, 620, 48, 0.35, '#1d4a2f'); R(c, x - 30, y - 30, w + 60, h + 60, h / 2 + 30, '#8a5f43'); A(40, (i) => { const a = Math.PI / 2 + (i % 20) / 19 * Math.PI, l = i < 20, px = (l ? x + h / 2 : x + w - h / 2) + Math.cos(l ? a : a + Math.PI) * (h / 2 + 15), py = y + h / 2 + Math.sin(l ? a : a + Math.PI) * (h / 2 + 15); C(c, px, py, 12, i % 2 ? '#a97b5a' : '#75492f'); }); A(18, (i) => { R(c, x + h / 2 + 8 + i * 38.6, y - 27, 32, 24, 5, i % 2 ? '#a97b5a' : '#75492f'); R(c, x + h / 2 + 8 + i * 38.6, y + h + 3, 32, 24, 5, i % 2 ? '#75492f' : '#a97b5a'); });
  CP(c, () => c.roundRect(x, y, w, h, h / 2), () => {
    c.fillStyle = LG(c, 0, y, 0, y + h, mx('#48566f', '#7fd0a8', d), mx('#2f394f', '#4fae86', d)); c.fillRect(x, y, w, h); A(9, (i) => C(c, x + 130 + i * 102, y + 66, 9, mx('#6b7a96', '#fff4b8', cl(d * 9 - i)))); R(c, x, y, w, 34, 0, al('#101728', 0.25));
    R(c, x, y + h - 74, w, 80, 0, '#6b4a34'); A(24, (i) => R(c, x + 10 + i * 46, y + h - 66, 18, 46, 4, '#8e684b')); R(c, x, y + h - 74, w, 10, 2, '#d5dbe3'); R(c, x, y + h - 36, w, 10, 2, '#b8c0cc');
  });
  const tx = lp(x + 185, x + w - 185, d), ty = y + h / 2 - 8 + 3 * sn(t, 20) * v, a = d * 660 / 46;
  A(5, (i) => { const u = fr(t * 4 + i / 5); OP(c, (1 - u) * (0.25 + 0.75 * v), () => C(c, tx + 62 - u * 150 * (fr(t) < 0.5 ? 1 : -1) * v, ty - 165 - u * 120, 18 + u * 36, '#ffffff')); });
  C(c, tx, ty + 8, 146, al('#101728', 0.3)); R(c, tx + 40, ty - 182, 46, 70, 6, '#3c4257'); R(c, tx + 32, ty - 190, 62, 18, 6, '#f4c152'); C(c, tx, ty, 142, LG(c, tx - 100, ty - 120, tx + 90, ty + 120, '#ff7a66', '#d93b34')); C(c, tx, ty, 142, null, '#8f2320', 8); WD(c, tx, ty, 0, 138, 0.12, Math.PI - 0.12, '#b82a2a'); R(c, tx - 142, ty + 8, 284, 15, 6, '#f4c152');
  for (const s of [-1, 1]) { R(c, tx + s * 55 - 36, ty - 76, 72, 66, 18, '#8f2320'); R(c, tx + s * 55 - 30, ty - 70, 60, 54, 14, LG(c, 0, ty - 70, 0, ty - 16, '#d6f3ff', '#8fd0ea')); L(c, [[tx + s * 55 - 14, ty - 24], [tx + s * 55 + 10, ty - 62]], al('#ffffff', 0.7), 7); T(c, tx + s * 66, ty + 112, a, 1, () => { C(c, 0, 0, 44, '#2f3446'); C(c, 0, 0, 32, '#f4c152'); A(4, (k) => L(c, [[0, 0], [Math.cos(k * Math.PI / 2) * 30, Math.sin(k * Math.PI / 2) * 30]], '#8f5a1c', 6)); C(c, 0, 0, 9, '#2f3446'); }); } C(c, tx, ty + 46, 20, '#fff2b0', '#8f2320', 5); GL(c, tx, ty + 46, 120, '#fff2b0', 0.3);
  const gx = 1690; R(c, gx - 9, 560, 18, 330, 6, '#4b4f63'); R(c, gx - 44, 440, 88, 180, 40, '#343a4f'); C(c, gx, 488, 29, mx('#ff5b4c', '#5b2a33', d)); C(c, gx, 570, 29, mx('#234b40', '#55e09a', d)); GL(c, gx, lp(488, 570, d), 130, mx('#ff5b4c', '#55e09a', d), 0.5);
  SM(c, [[-50, 1200], [-50, 985], [400, 950], [1000, 1000], [1600, 950], [2000, 990], [2000, 1200]], true, '#4f9a62'); A(40, (i) => { const fx = (i * 197) % 1900, fy = 990 + (i * 53) % 80; L(c, [[fx, fy + 26], [fx + 3 * sn(t, 1, i * 0.1), fy]], '#3a7d4f', 4); C(c, fx + 3 * sn(t, 1, i * 0.1), fy, 8, ['#ffffff', '#ffd166', '#ff8a7a'][i % 3]); }); GR(c, 0.07);
};

export const U0018TrainToggle: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
