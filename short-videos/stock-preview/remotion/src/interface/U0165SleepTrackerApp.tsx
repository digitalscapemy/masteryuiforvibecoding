import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** App tidur dengan katil awan dan bulan kecil terangguk. Teknik: ilustrasi buku cerita. */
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
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const ST = (x: number, y: number, r: number, n = 5, q = 0.45, rot = -Math.PI / 2) => A(n * 2, (i) => { const a = rot + (i * Math.PI) / n, k = i % 2 ? r * q : r; return [x + Math.cos(a) * k, y + Math.sin(a) * k]; });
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

const r0 = mulberry32(48), SS = A(90, () => [r0() * W, r0() * 800, 1.5 + r0() * 4, r0()]);
const draw = (c: Ctx, t: number) => {
  BG(c, '#1d1f57', '#3a3585', '#7a66b8'); SS.forEach((s) => P(c, ST(s[0], s[1], s[2] * 2 * (0.5 + 0.7 * os(t, 2, s[3])), 4, 0.35), al('#fff3cf', 0.9))); const cloud = (x: number, y: number, s: number, k: string, k2: string) => { const q = [[-150, 20, 62], [-90, -20, 76], [0, -44, 92], [94, -18, 78], [156, 22, 58]]; q.forEach((v) => C(c, x + v[0] * s, y + v[1] * s + 14 * s, v[2] * s, k2)); q.forEach((v) => C(c, x + v[0] * s, y + v[1] * s, v[2] * s, k)); R(c, x - 196 * s, y + 10 * s, 390 * s, 72 * s, 36 * s, k2); R(c, x - 196 * s, y, 390 * s, 66 * s, 33 * s, k); }; A(5, (i) => OP(c, 0.35, () => cloud(fr(t + i * 0.21) * 2700 - 400, 200 + (i * 173) % 620, 0.6 + (i % 3) * 0.25, '#b9aee8', '#9a8fd6')));
  const mr = 0.12 * sn(t, 1), mxx = 1560, my = 300; GL(c, mxx, my, 420, '#ffe9a8', 0.4); T(c, mxx, my, mr, 1, () => { PA(c, 'M40-170C-70-180-170-90-170 20C-170 130-80 200 30 190C110 184 160 130 176 70C130 110 50 120-4 74C-70 18-50-100 40-170Z', LG(c, -170, -170, 160, 190, '#fff6cf', '#ffdf85', '#f0b84f')); SM(c, [[-112, 30], [-94, 44], [-72, 32]], false, null, '#8a5f2a', 8); SM(c, [[-58, 92], [-42, 104], [-20, 96]], false, null, '#8a5f2a', 7); EL(c, -104, 82, 20, 13, al('#ff9a7a', 0.55)); PA(c, 'M36-176C10-250-70-280-150-230C-120-220-100-196-96-150C-50-184 0-190 36-176Z', '#7fa0f0'); R(c, -112, -178, 160, 30, 15, '#ffffff', null, 0); C(c, -160, -226, 21, '#ffffff'); });
  A(3, (i) => { const u = fr(t * 2 + i / 3); T(c, mxx - 190 - u * 120 + 18 * Math.sin(u * 7), my + 20 - u * 210, -0.2, 0.5 + u * 0.9, () => EL(c, 0, 0, 20, 15, null, al('#ffffff', 0.8 * Math.sin(Math.PI * u)), 7)); });
  const X = 1210, Y = 700 + 16 * sn(t, 1, 0.1); T(c, X, Y, 0.014 * sn(t, 1), 1, () => { cloud(0, 150, 1.9, '#ffffff', '#cfc6f2'); R(c, -310, -130, 40, 260, 14, '#a8744a'); C(c, -290, -138, 26, '#c98f5f'); R(c, 290, -40, 36, 170, 14, '#a8744a'); C(c, 308, -48, 23, '#c98f5f'); R(c, -290, 20, 600, 76, 22, '#f4ecfb'); R(c, -270, -40, 180, 86, 38, LG(c, 0, -40, 0, 46, '#ffffff', '#d9d0f0')); const br = 7 * sn(t, 2); PA(c, `M-120 46C-110-30 -40 ${-58 - br} 40 ${-50 - br}C150 ${-60 - br} 260 -30 306 50V104C200 120-20 120-130 100Z`, LG(c, 0, -60, 0, 110, '#8fa8f7', '#6a7fe0', '#4f5fc0')); A(6, (i) => P(c, ST(-50 + i * 62, 20 + (i % 2) * 40 - br * 0.5, 15, 5, 0.5), '#ffe08a')); SM(c, [[-122, 46], [-60, 0], [-10, -20 - br], [20, -50 - br]], false, null, '#ffffff', 24); cloud(-210, 140, 0.75, '#ffffff', '#ded6f7'); cloud(200, 150, 0.85, '#ffffff', '#ded6f7'); });
  T(c, 1210 - 30, 430, -0.0, 1, () => { void 0; }); SE(c, 600, 980, 240, 30, 0.35, '#12103a'); T(c, 590, 560 + 10 * sn(t, 1, 0.4), -0.07, 1, () => PH(c, -195, -390, 390, 780, '#14123f', LG(c, 0, 0, 0, 780, '#2f2f7a', '#4a3f95'), () => { IC(c, 'moon', 60, 74, 22, '#ffe08a'); R(c, 100, 58, 150, 20, 10, '#ffffff'); R(c, 100, 90, 90, 11, 5, al('#ffffff', 0.4)); AR(c, 195, 250, 108, 0, TAU, al('#ffffff', 0.13), 24); AR(c, 195, 250, 108, -Math.PI / 2, -Math.PI / 2 + TAU * (0.55 + 0.25 * sn(t)), '#8fa8f7', 24); P(c, ST(195, 250, 40, 5, 0.5), '#ffe08a'); const p = A(46, (i) => [20 + i * 7.8, 500 + 44 * Math.sin(i * 0.28 - TAU * t) + 18 * Math.sin(i * 0.56 - TAU * t * 2)]); P(c, [...p, [371, 620], [20, 620]], LG(c, 0, 450, 0, 620, al('#b9a6ff', 0.7), al('#b9a6ff', 0.05))); L(c, p, '#e3dbff', 6); A(7, (i) => R(c, 34 + i * 48, 644, 28, 9, 4, al('#ffffff', 0.35))); R(c, 40, 690, 310, 52, 26, '#ffe08a'); R(c, 140, 710, 110, 12, 6, '#3a3585'); })); GR(c, 0.08);
};

export const U0165SleepTrackerApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
