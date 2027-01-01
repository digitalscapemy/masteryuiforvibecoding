import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** App galeri, cetakan foto meluncur keluar dari telefon. Teknik: fotografik lukis. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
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
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SH = (c: Ctx, x: number, y: number, w: number, h: number, r: number, b: number, a = 0.25, k = '#000000') => { const n = 18; for (let i = 0; i < n; i++) { const q = b * (1 - (2 * i) / (n - 1)); R(c, x - q, y - q, w + q * 2, h + q * 2, Math.max(0, r + q), al(k, (a / n) * 1.35)); } };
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
const PH = (c: Ctx, x: number, y: number, w: number, h: number, k: string, scr: Paint, f: () => void, b = 14, r = 46) => { R(c, x - b, y - b, w + b * 2, h + b * 2, r + b, LG(c, x - b, y, x + w + b, y + h, mx(k, '#ffffff', 0.35), k, mx(k, '#000000', 0.35))); R(c, x - b + 4, y - b + 4, w + b * 2 - 8, h + b * 2 - 8, r + b - 4, mx(k, '#000000', 0.55)); c.save(); c.translate(x, y); c.beginPath(); c.roundRect(0, 0, w, h, r); c.clip(); c.fillStyle = scr; c.fillRect(0, 0, w, h); f(); c.restore(); R(c, x + w / 2 - 26, y + 15, 52, 9, 5, 'rgba(0,0,0,.35)'); };

const pic = (c: Ctx, v: number, w: number, h: number) => { const K = [['#ff9a5a', '#ffd98a', '#7a3f6b', '#4a2a55'], ['#5fb8e8', '#d8f2ff', '#3f8a5a', '#2a6a48'], ['#2b3f8a', '#8a6fd0', '#1f2a55', '#141c3c'], ['#ffc2d0', '#fff0e8', '#d97a8a', '#a8506a'], ['#8fd6c4', '#f4f9dc', '#3f9aa8', '#2a7488'], ['#f7d08a', '#fff3cf', '#c98a4a', '#8a5a34']][v % 6]; c.fillStyle = LG(c, 0, -h / 2, 0, h / 2, K[0], K[1]); c.fillRect(-w / 2, -h / 2, w, h); C(c, w * (v % 2 ? 0.22 : -0.2), -h * 0.16, h * 0.12, al('#fffbe8', 0.95)); const m = (b: number, am: number, sd: number, k: string) => P(c, [[-w / 2, h / 2], ...A(13, (i) => [-w / 2 + (i * w) / 12, h * b - am * h * Math.abs(Math.sin(i * 0.8 + sd) * Math.cos(i * 0.37 + sd * 2))]), [w / 2, h / 2]], k); m(0.2, 0.36, v, K[2]); m(0.34, 0.2, v * 2 + 1, K[3]); if (v % 3 === 1) { P(c, [[-w / 2, h * 0.36], [w / 2, h * 0.33], [w / 2, h / 2], [-w / 2, h / 2]], al('#8fd0ea', 0.8)); A(4, (i) => L(c, [[-w * 0.3 + i * w * 0.15, h * (0.39 + i * 0.025)], [-w * 0.14 + i * w * 0.15, h * (0.39 + i * 0.025)]], al('#ffffff', 0.7), 3)); } };
const PS = [[1010, 300, 0.16], [1370, 250, -0.12], [1690, 380, 0.2], [1120, 660, -0.2], [1480, 620, 0.07], [1760, 760, -0.1], [1290, 880, 0.14], [1600, 950, -0.22]];
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#b98a5c', '#9c6e44', '#7a5230'); c.fillRect(0, 0, W, H); A(8, (i) => { R(c, 0, i * 138, W, 136, 0, al(i % 2 ? '#6b421f' : '#d9ac7c', 0.13)); A(6, (k) => SM(c, A(12, (q) => [q * 180 - 30, i * 138 + 14 + k * 21 + Math.sin(q * 0.8 + k + i * 2) * 7]), false, null, al('#3f2410', 0.13), 3)); L(c, [[0, i * 138], [W, i * 138]], al('#3f2410', 0.45), 4); }); GL(c, 1300, 200, 1100, '#fff0d8', 0.35); const X = 440, Y = 540; SE(c, X + 30, Y + 40, 320, 500, 0.5, '#2a1608');
  const g = PS.map((_, i) => kf(t, [[0.03 + i * 0.045, 0], [0.15 + i * 0.045, 1], [0.66 + (7 - i) * 0.018, 1], [0.78 + (7 - i) * 0.018, 0]])); const pr = (i: number) => { const v = g[i]; if (v < 0.01) return; const p = PS[i], x = lp(X + 60, p[0], v), y = lp(Y - 60, p[1], v) - Math.sin(Math.PI * v) * 60, s = lp(0.5, 1, sm(v, 0, 0.6)), l = Math.sin(Math.PI * v); T(c, x, y, p[2] * v + (1 - v) * 0.5 * (i % 2 ? 1 : -1) * l, s * (1 + l * 0.12), () => { SH(c, -150 + 8 + l * 24, -124 + 12 + l * 40, 300, 248, 8, 14 + l * 18, 0.35, '#2a1608'); R(c, -150, -124, 300, 248, 8, '#fdfbf5'); c.save(); c.beginPath(); c.rect(-132, -106, 264, 190); c.clip(); pic(c, i, 264, 190); P(c, [[-132, -106], [-20, -106], [-110, 84], [-132, 84]], al('#ffffff', 0.13)); c.restore(); }); };
  PH(c, X - 235, 70, 470, 940, '#23262f', '#ffffff', () => { R(c, 32, 52, 170, 24, 12, '#23262f'); C(c, 420, 64, 18, '#e8654a'); A(3, (i) => R(c, 32 + i * 110, 104, 92, 36, 18, i ? '#eceef2' : '#23262f')); A(8, (i) => { const x = 32 + (i % 2) * 208, y = 168 + Math.floor(i / 2) * 176, k = g[i]; R(c, x, y, 198, 164, 18, '#eceef2'); c.save(); c.beginPath(); c.roundRect(x, y, 198, 164, 18); c.clip(); OP(c, 1 - k * 0.75, () => T(c, x + 99, y + 82, 0, 1, () => pic(c, i, 198, 164))); c.restore(); if (k > 0.5) { C(c, x + 168, y + 30, 17, '#3f8cf0'); IC(c, 'check', x + 168, y + 30, 9, '#ffffff', 4); } }); R(c, 0, 866, 470, 80, 0, '#f7f8fa'); ['photo', 'heart', 'search', 'cloud'].forEach((k, i) => IC(c, k, 70 + i * 110, 902, 17, i ? '#a9afbb' : '#e8654a', 3)); });
  PS.forEach((_, i) => pr(i)); GR(c, 0.08);
};

export const U0161GalleryPrints: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, (t + 0.5) % 1);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
