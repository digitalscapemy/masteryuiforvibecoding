import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Telefon kaca warna bingkai timah, cahaya menyapu. Teknik: stained glass. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const ICD: Record<string, string> = {
  home: 'M-9 0L0-9L9 0V9H3V3H-3V9H-9Z', heart: 'M0 9C-14-1-9-9-4.500-9C-2-9 0-7 0-5C0-7 2-9 4.500-9C9-9 14-1 0 9Z', star: 'M0-10L3-3.500L10-3L4.500 1.500L6.500 9L0 5L-6.500 9L-4.500 1.500L-10-3L-3-3.500Z',
  bell: 'M-7 5C-5 3-6-2-5-5C-4-8 4-8 5-5C6-2 5 3 7 5ZM-2 7H2C2 9-2 9-2 7Z', play: 'M-6-9L9 0L-6 9Z', pause: 'M-7-8H-2V8H-7ZM2-8H7V8H2Z', chat: 'M-9-8H9V4H-1L-6 9V4H-9Z', pin: 'M0 10C-7 1-7-1-7-3A7 7 0 0 1 7-3C7-1 7 1 0 10ZM0-6A3 3 0 1 0 0 0A3 3 0 1 0 0-6Z',
  cloud: 'M-6 6A5 5 0 0 1-6-3A6 6 0 0 1 5-4A5 5 0 0 1 6 6Z', bolt: 'M2-10L-6 2H-1L-3 10L6-2H1Z', leaf: 'M-8 8C-9-4-2-9 9-9C9 2 4 9-5 6Z', bag: 'M-8-4H8L9 9H-9ZM-4-4C-4-11 4-11 4-4H2C2-8-2-8-2-4Z', drop: 'M0-10C5-3 7 0 7 3A7 7 0 0 1-7 3C-7 0-5-3 0-10Z',
  photo: 'M-10-8H10V8H-10ZM-7 5H7L2-3L-1 1L-3-1Z', note: 'M-3-9L8-9V5A3.500 3 0 1 1 5 2V-5H0V7A3.500 3 0 1 1-3 4Z', moon: 'M3-9A9 9 0 1 0 9 4A8 8 0 0 1 3-9Z', flag: 'M-7-10H-5V-8L8-5L-5 0V10H-7Z', cup: 'M-8-5H5V-3H8C10-3 10 4 5 3C4 7 2 8-1 8H-3C-7 8-8 4-8-5Z',
  sq: 'M-8-8H8V8H-8Z', dot: 'M0-7A7 7 0 1 0 0 7A7 7 0 1 0 0-7Z', tri: 'M0-9L9 8H-9Z', plane: 'M-10 1L10-9L3 10L-1 3Z', bars: 'M-9 9V1H-5V9ZM-2 9V-9H2V9ZM5 9V-4H9V9Z', gift: 'M-9-4H9V0H-9ZM-8 1H8V9H-8ZM-1-4C-9-12-9-4-1-4C9-12 9-4 1-4Z',
};
const ICS: Record<string, string> = {check: 'M-8 0L-2.500 6L8-6', plus: 'M0-8V8M-8 0H8', minus: 'M-8 0H8', x: 'M-6-6L6 6M6-6L-6 6', search: 'M8 8L3.500 3.500M-1.500-7A5.500 5.500 0 1 0-1.500 4A5.500 5.500 0 1 0-1.500-7', right: 'M-3-7L4 0L-3 7', left: 'M3-7L-4 0L3 7', down: 'M-7-3L0 4L7-3', up: 'M-7 3L0-4L7 3', menu: 'M-8-6H8M-8 0H8M-8 6H8', arrow: 'M-8 0H8M2-6L8 0L2 6', sun: 'M0-4A4 4 0 1 0 0 4A4 4 0 1 0 0-4M0-9V-7M0 9V7M-9 0H-7M9 0H7M-6-6L-5-5M6 6L5 5M6-6L5-5M-6 6L-5 5', mic: 'M0-9A3 3 0 0 0-3-6V-1A3 3 0 0 0 3-1V-6A3 3 0 0 0 0-9M-6-2C-6 7 6 7 6-2M0 5V9M-4 9H4', gear: 'M0-4A4 4 0 1 0 0 4A4 4 0 1 0 0-4M0-9V-6M0 9V6M-9 0H-6M9 0H6M-6.400-6.400L-4.200-4.200M6.400 6.400L4.200 4.200M6.400-6.400L4.200-4.200M-6.400 6.400L-4.200 4.200'};
const IC = (c: Ctx, n: string, x: number, y: number, s: number, k: Paint, w = 2.4, rot = 0) => T(c, x, y, rot, s / 10, () => (ICD[n] ? PA(c, ICD[n], k) : PA(c, ICS[n], null, k, w)));

const R4 = mulberry32(44), LV = A(7, (i) => A(5, (j) => [j * 110 - 220 + (j % 4 ? (R4() - 0.5) * 56 : 0), i * 133 - 400 + (i % 6 ? (R4() - 0.5) * 70 : 0)] as [number, number])), TN = A(60, () => R4());
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, 0, '#2b2420', '#3d332b', '#221c18'); c.fillRect(0, 0, W, H); const X = 620, Y = 540, sw = fr(t) * 2600 - 700; A(8, (i) => { const k = ['#3fc98a', '#ffb53a', '#4a90e8', '#7fe0b0', '#ffd77a', '#3f78c9', '#3fc98a', '#ffb53a'][i], x = 1130 + (i % 2) * 210 + Math.floor(i / 2) * 60, y = 190 + Math.floor(i / 2) * 190, b = 0.1 + 0.12 * Math.exp(-(((sw - 300 - i * 80) / 420) ** 2)); P(c, [[x, y], [x + 190, y + 46], [x + 250, y + 215], [x + 58, y + 168]], al(k, b)); });
  const gl = (k: string, x: number, y: number, i: number) => { const b = Math.exp(-(((x + y * 0.5 + 250 - sw) / 230) ** 2)), s = 0.5 + 0.5 * sn(t, 1, TN[i % 60]); return LG(c, x - 90, y - 90, x + 90, y + 90, mx(mx(k, '#ffffff', 0.18 + 0.1 * s), '#fffbe0', b * 0.72), mx(mx(k, '#08120e', 0.18 - 0.1 * s), '#fff0c0', b * 0.6)); }; SE(c, X + 24, Y + 430, 320, 40, 0.6); GL(c, X, Y, 700, '#ffdf9a', 0.16); R(c, X - 262, Y - 442, 524, 884, 92, LG(c, X - 262, Y - 442, X + 262, Y + 442, '#8a8078', '#3a342f', '#6b625a')); CP(c, () => c.roundRect(X - 232, Y - 412, 464, 824, 66), () => { T(c, X, Y, 0, 1, () => { A(6, (i) => A(4, (j) => { const q = [LV[i][j], LV[i][j + 1], LV[i + 1][j + 1], LV[i + 1][j]], cx = (q[0][0] + q[2][0]) / 2, cy = (q[0][1] + q[2][1]) / 2, n = i * 4 + j, E = 1.12, ex = (p: [number, number]): [number, number] => [j === 0 && p[0] < -150 ? -260 : j === 3 && p[0] > 150 ? 260 : p[0], i === 0 && p[1] < -330 ? -440 : i === 5 && p[1] > 330 ? 440 : p[1]]; const e = q.map(ex); void E; P(c, e, gl(['#1f8a5f', '#2f6fc0', '#e0a030', '#3fae7a', '#1f5aa0', '#c98520'][(n * 5 + i) % 6], cx, cy, n), '#1c1815', 11); A(3, (w) => { const yy = lp(e[0][1], e[3][1], 0.25 + w * 0.25); SM(c, [[lp(e[0][0], e[3][0], 0.5) + 16, yy], [cx, yy + 7 * Math.sin(n + w)], [lp(e[1][0], e[2][0], 0.5) - 16, yy]], false, null, al('#ffffff', 0.1), 4); }); })); const MD = (x: number, y: number, r: number, k: string, ic: string, i: number) => { const sc = 1; C(c, x, y, r * sc, gl('#f4ecd4', x, y, i), '#1c1815', 12); A(8, (q) => { const a = (q / 8) * TAU; L(c, [[x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72], [x + Math.cos(a) * r, y + Math.sin(a) * r]], '#1c1815', 8); }); C(c, x, y, r * 0.72, gl(k, x, y, i + 9), '#1c1815', 9); IC(c, ic, x, y, r * 0.38, '#1c1815'); IC(c, ic, x, y, r * 0.3, mx('#fff3c8', '#ffffff', os(t, 1, i * 0.1))); }; MD(0, -190, 128, '#2f7fd6', 'leaf', 1); MD(-112, 70, 82, '#e8a030', 'heart', 2); MD(112, 70, 82, '#26a06f', 'star', 3); R(c, -150, 226, 300, 84, 42, gl('#3fae7a', 0, 268, 5), '#1c1815', 12); L(c, [[-50, 226], [-50, 310]], '#1c1815', 8); L(c, [[50, 226], [50, 310]], '#1c1815', 8); }); }); R(c, X - 232, Y - 412, 464, 824, 66, null, '#1c1815', 14); R(c, X - 256, Y - 436, 512, 872, 86, null, al('#d9cfc4', 0.4), 4); [[0, -190], [-112, 70], [112, 70]].forEach(([x, y], i) => C(c, X + x + 84 * (i ? 0.66 : 1), Y + y - 84 * (i ? 0.66 : 1), 7, '#a89e94')); R(c, X - 44, Y - 434, 88, 12, 6, '#1c1815'); GR(c, 0.08);
};

export const U0194LeadlightPhone: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
