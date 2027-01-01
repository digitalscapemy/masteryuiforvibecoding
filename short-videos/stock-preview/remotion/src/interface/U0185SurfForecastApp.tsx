import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** App ramalan ombak, ombak melimpah keluar telefon. Teknik: retro poster luncur. */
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
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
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

const draw = (c: Ctx, t: number) => {
  BG(c, '#f7e3b8', '#f9d79a'); const X = 690; ['#f2b84a', '#ee8f3c', '#e0603a', '#b8403a'].forEach((k, i) => C(c, X + 40, 520, 430 - i * 78, k)); C(c, X + 40, 520, 118, '#fbe9c0'); A(6, (i) => R(c, X - 420, 560 + i * 34, 940, 9 + i * 3, 0, '#f8dda8')); P(c, [[0, 900], [W, 860], [W, H], [0, H]], '#efcf8f'); A(80, (i) => C(c, (i * 241) % 1920, 900 + (i * 67) % 180, 2.5, al('#b8863f', 0.5))); T(c, 1700, 890, 0.05 * sn(t), 1, () => { SM(c, [[0, 0], [-20, -200], [20, -420], [70, -560]], false, null, '#7a4a2c', 26); A(8, (i) => { const a = -3.0 + i * 0.44 + 0.05 * sn(t, 1, i * 0.1); PA(c, `M70 -560Q${70 + Math.cos(a) * 120} ${-600 + Math.sin(a) * 120} ${70 + Math.cos(a) * 250} ${-520 + Math.sin(a) * 150}Q${70 + Math.cos(a) * 110} ${-560 + Math.sin(a) * 70} 70 -560Z`, i % 2 ? '#1f7a72' : '#2f9a8c'); }); });
  SE(c, X + 20, 1000, 330, 40, 0.35, '#7a4a1c'); T(c, X, 540, -0.03, 1, () => { PH(c, -240, -440, 480, 890, '#1f4f5a', LG(c, 0, 0, 0, 890, '#fbe9c0', '#f5c98a'), () => { R(c, 36, 56, 200, 28, 14, '#1f4f5a'); R(c, 36, 100, 130, 14, 7, al('#1f4f5a', 0.4)); C(c, 360, 190, 66, '#ee8f3c'); IC(c, 'flag', 408, 78, 20, '#e0603a'); const p = A(49, (i) => [i * 10, 270 - 34 * Math.sin(i * 0.26 - TAU * t * 2) - 14 * Math.sin(i * 0.52 - TAU * t * 2)]); P(c, [...p, [480, 420], [0, 420]], al('#2f9a9a', 0.28)); L(c, p, '#1f7a82', 6); A(7, (i) => R(c, 30 + i * 64, 210 - 50 * os(t, 1, i * 0.13), 26, 9, 4, al('#1f4f5a', 0.35))); }, 20, 66); });
  const bb = 10 * sn(t, 2), lay = (k: string, oy: number, am: number, ph: number, sp: number) => { const p = A(33, (i) => { const x = 120 + i * 42; return [x, 800 + oy + am * Math.sin(i * 0.5 - TAU * t * sp + ph) + Math.max(0, Math.abs(x - 760) - 480) * 0.35]; }); P(c, [...p, [1560, 1010 + oy * 0.4], [1180, 1050], [500, 1060], [60, 1000]], k); }; lay('#1f6f7a', -60, 20, 0, 2); const wv = (k: string, s: number, o: number) => { c.beginPath(); const q = (x: number, y: number): [number, number] => [X + 30 + (x + o) * s, 760 + y * s + bb]; c.moveTo(...q(-620, 210)); c.bezierCurveTo(...q(-470, 150), ...q(-430, -40), ...q(-280, -230)); c.bezierCurveTo(...q(-150, -400), ...q(110, -430), ...q(250, -270)); c.bezierCurveTo(...q(330, -180), ...q(310, -90), ...q(246, -70)); c.bezierCurveTo(...q(266, -150), ...q(180, -220), ...q(70, -190)); c.bezierCurveTo(...q(-70, -150), ...q(-90, 20), ...q(60, 110)); c.bezierCurveTo(...q(260, 210), ...q(480, 180), ...q(700, 220)); c.lineTo(...q(600, 320)); c.lineTo(...q(-560, 320)); c.closePath(); c.fillStyle = k; c.fill(); }; wv('#1a5a66', 1.05, -14); wv('#1f7f88', 1, 0); wv('#2fa39f', 0.9, 24); wv('#5fc4b4', 0.76, 50); A(9, (i) => { const u = fr(t * 2 + i / 9), a = -2.6 + u * 3.4, r = 250 - i * 9; AR(c, X + 90, 700 + bb, r * 0.86, a, a + 0.35, al('#fbf3dc', 0.75 * Math.sin(Math.PI * u)), 7); });
  const fm = (x: number, y: number, r: number) => { C(c, x, y, r, '#fffaf0'); }; A(26, (i) => { const u = i / 25, a = -2.55 + u * 2.9, x = X + 60 + Math.cos(a) * 300, y = 640 + Math.sin(a) * 260 + bb; fm(x + 6 * sn(t, 3, i * 0.17), y + 5 * sn(t, 3, i * 0.23), (17 + (i % 4) * 7) * (0.5 + 0.5 * Math.sin(Math.PI * cl(u * 1.05)))); }); A(18, (i) => { const u = fr(t * 2 + i * 0.31), a = -0.7 - (i % 6) * 0.24; C(c, X + 290 + Math.cos(a) * u * 190, 520 + bb + Math.sin(a) * u * 170 + u * u * 210, (11 - (i % 3) * 2) * (1 - u), '#fffaf0'); }); A(28, (i) => { const x = 110 + i * 54, y = 985 + 26 * Math.sin(i * 0.9) + 12 * sn(t, 2, i * 0.1) + 14 * sn(t, 1); fm(x, y, 20 + (i % 4) * 7); }); lay('#8fd8c8', 196, 8, 1, 1); A(30, (i) => fm(80 + i * 52, 1002 + 14 * Math.sin(i * 1.3) + 16 * sn(t, 1, 0.1) + 4 * sn(t, 2, i * 0.2), 13 + (i % 3) * 5));
  const sx = X - 190 + 60 * sn(t, 1), sy = 700 - 40 * sn(t, 1) + bb; T(c, sx, sy, -0.72 + 0.14 * sn(t, 1, 0.1), 1, () => { EL(c, 8, 16, 190, 34, al('#0f3f4a', 0.35)); PA(c, 'M-190 0C-130-42 110-46 196 0C110 46-130 42-190 0Z', '#fbe9c0'); PA(c, 'M-186 0C-130-14 110-15 194 0C110 15-130 14-186 0Z', '#e0603a'); PA(c, 'M60-34C66-12 66 12 60 34L92 31C97 12 97-12 92-31Z', '#1f7a72'); PA(c, 'M-150 0L-196-22V22Z', '#1f4f5a'); }); GR(c, 0.14);
};

export const U0185SurfForecastApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
