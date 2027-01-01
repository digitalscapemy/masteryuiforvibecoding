import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** App anak angkat kucing, kad diseret dan kucing berkelip. Teknik: kartun garis tebal. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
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

const O = '#2a2035', KT = [['#ff9f45', '#ffd9a8', '#a9e5d0'], ['#8f95a8', '#e2e5ee', '#ffd6dc'], ['#3a3548', '#6b6480', '#ffe59a'], ['#fff3e0', '#ffc9a0', '#b9d4ff']];
const cat = (c: Ctx, i: number, bl: number, tt: number, t: number) => { const [k, k2] = KT[i], ew = 0.1 * tt; SM(c, [[70, 150], [150, 130], [170, 40 + 16 * sn(t, 2)], [130, 10 + 20 * sn(t, 2)]], false, null, O, 44); SM(c, [[70, 150], [150, 130], [170, 40 + 16 * sn(t, 2)], [130, 10 + 20 * sn(t, 2)]], false, null, k, 28); PA(c, 'M-90 190C-100 90-60 50 0 50C60 50 100 90 90 190Z', k, O, 9); EL(c, 0, 150, 42, 44, k2); for (const s of [-1, 1]) { T(c, s * 78, -74, s * ew, 1, () => { PA(c, `M${-s * 46} 20L${s * 22} -70L${s * 34} 44Z`, k, O, 9); PA(c, `M${-s * 18} 10L${s * 16} -40L${s * 20} 26Z`, '#ff9fb0'); }); EL(c, s * 40, 186, 30, 17, k2, O, 8); } PA(c, 'M0-90C80-90 118-46 118 0C118 56 66 84 0 84C-66 84-118 56-118 0C-118-46-80-90 0-90Z', k, O, 9); PA(c, 'M-50 50C-40 20 40 20 50 50C40 74-40 74-50 50Z', k2); if (i !== 3) A(3, (q) => L(c, [[-22 + q * 22, -82], [-20 + q * 20, -50]], mx(k, O, 0.45), 9)); for (const s of [-1, 1]) { if (bl > 0.4) SM(c, [[s * 50 - 22, -4], [s * 50, 8], [s * 50 + 22, -4]], false, null, O, 8); else { EL(c, s * 50, -4, 25, 29, '#ffffff', O, 7); EL(c, s * 50 + 5 * tt, -2, 13, 21, i === 2 ? '#3fa56b' : O); C(c, s * 50 - 5 + 5 * tt, -12, 7, '#ffffff'); } A(2, (q) => L(c, [[s * 66, 34 + q * 12], [s * 138, 24 + q * 24]], O, 5)); EL(c, s * 74, 34, 15, 9, al('#ff7f8f', 0.5)); } PA(c, 'M-10 26H10L0 38Z', '#ff7f8f', O, 5); SM(c, [[-18, 48], [-6, 52], [0, 40], [6, 52], [18, 48]], false, null, O, 6); };
const draw = (c: Ctx, t: number) => {
  BG(c, '#a9e9d6', '#8fdcc5'); A(9, (j) => A(12, (i) => { const x = i * 180 + (j % 2) * 90, y = j * 135 + 20; T(c, x, y, 0.4, 1, () => { EL(c, 0, 8, 17, 14, al('#ffffff', 0.3)); [[-20, -10], [-7, -22], [9, -22], [22, -9]].forEach((p) => EL(c, p[0], p[1], 7, 9, al('#ffffff', 0.3))); }); })); const X = 700, n = 4, f = fr(t) * n, i0 = Math.floor(f), u = f - i0, sw = sm(u, 0.56, 0.86), pop = sm(u, 0.42, 0.52) * (1 - sm(u, 0.84, 0.94)); SE(c, X, 1040, 330, 26, 0.3, '#1f5a4a'); R(c, X - 262, 36, 524, 990, 76, '#ff7f8f', O, 12); R(c, X - 232, 70, 464, 924, 50, '#fff9ee', O, 9); R(c, X - 190, 104, 170, 24, 12, O); C(c, X + 170, 116, 20, '#ffd35a', O, 7);
  CP(c, () => c.rect(0, 0, W, H), () => { const cd = (i: number, x: number, y: number, r: number, s: number, bl: number, tt: number) => T(c, x, y, r, s, () => { R(c, -196, -300, 392, 600, 44, '#ffffff', O, 10); R(c, -172, -276, 344, 420, 28, KT[i][2], O, 8); CP(c, () => c.roundRect(-168, -272, 336, 412, 24), () => { C(c, 0, 190, 210, al('#ffffff', 0.45)); T(c, 0, 0, 0, 1.06, () => cat(c, i, bl, tt, t)); }); R(c, -160, 172, 180, 26, 13, O); R(c, -160, 216, 250, 15, 7, '#d9d0c4'); R(c, -160, 246, 190, 15, 7, '#d9d0c4'); }); const nx = (i0 + 1) % n, b2 = Math.exp(-(((u - 0.2) / 0.03) ** 2)) + Math.exp(-(((u - 0.96) / 0.02) ** 2)) * 0; cd((i0 + 2) % n, X, lp(470, 484, sw), 0, lp(0.88, 0.94, sw), 0, 0); cd(nx, X, lp(484, 460, sw), 0, lp(0.94, 1, sw), 0, 0); if (sw < 1) { cd(i0, X + sw * 980, 460 - 90 * Math.sin(Math.PI * sw * 0.6), sw * 0.42, 1, b2, Math.sin(u * 8) * (1 - sw)); if (pop > 0) T(c, X + sw * 980 - 96, 260 - 90 * Math.sin(Math.PI * sw * 0.6), -0.24 + sw * 0.42, pop * 7.5, () => PA(c, ICD.heart, '#ff4f6a', O, 1.5)); } });
  const bt = (x: number, k: string, ic: string, s: number) => { C(c, x, 900 + 8, 58 * s, O); C(c, x, 900, 58 * s, k, O, 9); IC(c, ic, x, 902, 26 * s, '#ffffff', 5); }; bt(X - 110, '#8f9fc4', 'x', 1); bt(X + 110, '#ff5f78', 'heart', 1 + 0.16 * pop); A(7, (i) => { const v = cl((u - 0.5) / 0.4), s = Math.sin(Math.PI * v); if (s > 0.02) IC(c, 'heart', X + 110 + (i - 3) * 50 * v, 870 - v * (210 + (i % 3) * 90), 20 * s, i % 2 ? '#ff5f78' : '#ffd35a'); }); GR(c, 0.04);
};

export const U0169KittenSwipeApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
