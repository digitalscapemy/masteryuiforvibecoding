import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Dinding skrin dashboard dalam pejabat berpokok. Teknik: interior flat. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#3f8a86', '#347773'); R(c, 0, 830, W, 250, 0, '#d9a873'); A(8, (i) => L(c, [[0, 836 + i * i * 4.2], [W, 836 + i * i * 4.2]], al('#8a5a30', 0.3), 3)); R(c, 0, 812, W, 22, 0, '#f4ead8'); const s = 60 * sn(t); [0, 1].forEach((k) => P(c, [[330 + k * 190 + s, 0], [490 + k * 190 + s, 0], [150 + k * 190 + s, 812], [-10 + k * 190 + s, 812]], al('#fff0b8', 0.13)));
  const scr = (x: number, y: number, w: number, h: number, f: () => void) => { R(c, x + 10, y + 16, w, h, 16, al('#153a38', 0.35)); R(c, x, y, w, h, 16, '#1f2937'); CP(c, () => c.roundRect(x + 12, y + 12, w - 24, h - 24, 8), () => { c.fillStyle = '#f9f5ec'; c.fillRect(x, y, w, h); R(c, x + 34, y + 34, w * 0.25, 13, 6, '#2c3e50'); f(); }); L(c, [[x + 16, y + 16], [x + w * 0.3, y + 16]], al('#ffffff', 0.12), 4); };
  scr(740, 110, 620, 380, () => { const f = (x: number, o: number) => 300 + 60 * Math.sin(x * 0.011 - TAU * t * 2 + o) + 26 * Math.sin(x * 0.026 - TAU * t * 3 + o); [['#2fa39a', 0], ['#f08a4b', 2]].forEach(([k, o]) => { const p = A(58, (i) => [752 + i * 10.5, f(i * 10.5, o as number) + (o ? 40 : 0)]); P(c, [...p, [1350, 480], [752, 480]], al(k as string, 0.2)); L(c, p, k as string, 6); }); }); scr(1390, 110, 360, 240, () => { let a = -Math.PI / 2; [0.44 + 0.08 * sn(t), 0.3, 0.26 - 0.08 * sn(t)].forEach((v, i) => { AR(c, 1510, 250, 54, a, a + v * TAU, ['#2fa39a', '#f08a4b', '#f2c14e'][i], 26); a += v * TAU; c.lineCap = 'butt'; }); c.lineCap = 'round'; A(3, (i) => R(c, 1606, 214 + i * 30, [92, 70, 82][i], 12, 6, ['#2fa39a', '#f08a4b', '#f2c14e'][i])); }); scr(1390, 380, 360, 200, () => A(9, (i) => { const h = 30 + 74 * os(t, 2, i * 0.1); R(c, 1424 + i * 34, 556 - h, 22, h, 4, i % 3 ? '#2fa39a' : '#f08a4b'); })); scr(1000, 520, 360, 200, () => A(3, (i) => { R(c, 1034, 588 + i * 34, 290, 14, 7, '#e5dcc8'); R(c, 1034, 588 + i * 34, 290 * (0.5 + 0.34 * sn(t, 1, i * 0.25)), 14, 7, ['#f2c14e', '#2fa39a', '#f08a4b'][i]); }));
  SE(c, 1180, 1000, 620, 40, 0.3, '#5a3415'); R(c, 720, 770, 960, 34, 8, '#8f5a33'); R(c, 720, 770, 960, 11, 5, '#b5794a'); [[760, 0], [1620, 0]].forEach(([x]) => P(c, [[x, 804], [x + 30, 804], [x + 20, 1000], [x + 6, 1000]], '#6b4022')); R(c, 1330, 804, 220, 130, 8, '#a8693c'); R(c, 1400, 860, 80, 11, 5, '#f4dcb8'); R(c, 890, 640, 0, 0, 0, '#000000'); R(c, 800, 728, 130, 42, 6, '#f08a4b'); R(c, 812, 700, 108, 28, 5, '#f2c14e'); R(c, 1440, 716, 44, 54, 8, '#fbf6ea'); AR(c, 1486, 742, 14, -1.4, 1.4, '#fbf6ea', 8); A(2, (i) => { const u = fr(t * 2 + i / 2); SM(c, A(5, (k) => [1456 + i * 14 + 9 * Math.sin(k + u * 7), 706 - k * 16 - u * 22]), false, null, al('#ffffff', 0.35 * Math.sin(Math.PI * u)), 7); }); L(c, [[1590, 770], [1590, 640], [1530, 590]], '#2c3e50', 10); P(c, [[1478, 590], [1548, 556], [1572, 606], [1490, 644]], '#2c3e50'); GL(c, 1500, 680, 200, '#ffe6a0', 0.45); EL(c, 1590, 770, 40, 9, '#2c3e50');
  PA(c, 'M1130 760C1110 700 1120 640 1150 620H1260C1290 640 1300 700 1280 760Z', '#f2c14e'); R(c, 1120, 750, 170, 50, 22, '#e0a93a'); L(c, [[1205, 800], [1205, 930]], '#2c3e50', 14); L(c, [[1130, 980], [1205, 926], [1280, 980]], '#2c3e50', 12); for (const x of [1130, 1205, 1280]) C(c, x, 986, 12, '#1f2937'); const lf = (x: number, y: number, a: number, l: number, k: string, p: number) => T(c, x, y, a + 0.05 * sn(t, 1, p), 1, () => { PA(c, `M0 0C${l * 0.25}-${l * 0.3} ${l * 0.8}-${l * 0.25} ${l} 0C${l * 0.8} ${l * 0.25} ${l * 0.25} ${l * 0.3} 0 0Z`, k); L(c, [[0, 0], [l * 0.92, 0]], al('#ffffff', 0.2), 4); }); [[-1.9, 300], [-1.2, 310], [-2.5, 250], [-0.6, 250], [-1.55, 370], [-2.95, 190], [-0.2, 180]].forEach((q, i) => lf(250, 820, q[0], q[1], ['#2f6b4a', '#3f8a5c', '#57a56e'][i % 3], i * 0.13)); P(c, [[160, 810], [340, 810], [310, 990], [190, 990]], '#e5784e'); R(c, 148, 796, 204, 34, 8, '#f08f66'); SE(c, 250, 996, 130, 16, 0.3, '#5a3415'); [[-1.9, 130], [-1.2, 140], [-1.55, 170], [-2.5, 100], [-0.7, 100]].forEach((q, i) => lf(540, 980, q[0], q[1], ['#3f8a5c', '#6fbf7f'][i % 2], i * 0.2)); R(c, 496, 966, 88, 80, [6, 6, 20, 20], '#f4ead8'); GR(c, 0.06);
};

export const U0134StudioWallScreens: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
