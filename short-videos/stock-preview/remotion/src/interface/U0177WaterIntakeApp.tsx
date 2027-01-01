import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Telefon separuh berisi air minum, paras naik setiap teguk. Teknik: kaca dan cecair. */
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
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const WD = (c: Ctx, x: number, y: number, r0: number, r1: number, a0: number, a1: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r1), a0, a1); if (r0 > 0) c.arc(x, y, r0, a1, a0, true); else c.lineTo(x, y); c.closePath(); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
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

const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#e9fbf4', '#cdf1ee', '#a5dfeb'); c.fillRect(0, 0, W, H); GL(c, 500, 150, 900, '#ffffff', 0.8); A(5, (i) => C(c, 1500 + (i % 2) * 260, 160 + i * 210, 90 + (i % 3) * 50, al('#ffffff', 0.25))); const X = 700, Y = 540, w = 480, h = 900, x0 = X - w / 2, y0 = Y - h / 2, st = fr(t) * 6, k = Math.floor(st), u = st - k, lv = k < 5 ? (k + 0.28 + 0.2 * 0 + sm(u, 0.15, 0.7)) / 5.6 : lp(5.28 / 5.6, 0.28 / 5.6, sm(u, 0.1, 0.95)), hit = k < 5 ? Math.exp(-(((u - 0.3) / 0.16) ** 2)) : 0, ly = lp(y0 + h - 30, y0 + 90, lv), sl = 12 * sn(t, 6) + 9 * hit * Math.sin(u * 40); SE(c, X + 40, y0 + h + 26, 340, 40, 0.3, '#1f6a80'); P(c, [[x0 + 30, y0 + h], [x0 + w - 20, y0 + h], [x0 + w + 300, H + 20], [x0 + 240, H + 20]], LG(c, 0, y0 + h, 0, H, al('#3fc4e0', 0.35), al('#3fc4e0', 0.05)));
  R(c, x0 - 26, y0 - 26, w + 52, h + 52, 96, al('#ffffff', 0.5)); R(c, x0 - 26, y0 - 26, w + 52, h + 52, 96, null, LG(c, x0, y0, x0 + w, y0 + h, '#ffffff', '#9fd6e2', '#ffffff'), 8); CP(c, () => c.roundRect(x0, y0, w, h, 72), () => { c.fillStyle = LG(c, x0, y0, x0 + w, y0 + h, al('#ffffff', 0.7), al('#dff6fa', 0.5)); c.fillRect(x0, y0, w, h); const wv = (o: number, a: number, f: number) => A(17, (i) => [x0 - 16 + i * 32, ly + o + lp(-sl, sl, i / 16) + a * Math.sin(i * f - TAU * t * 4)]); P(c, [...wv(-12, 9, 0.7), [x0 + w + 20, y0 + h + 10], [x0 - 20, y0 + h + 10]], al('#8fe0ee', 0.75)); SM(c, [[x0 - 60, y0 + h + 60], ...wv(0, 10, 0.6), [x0 + w + 60, y0 + h + 60]], true, LG(c, 0, ly, 0, y0 + h, '#5fd0ea', '#27a8d8', '#1280bf')); A(18, (i) => { const v = fr(t * 2 + i / 18), x = x0 + 40 + ((i * 97) % (w - 80)) + 12 * Math.sin(v * 9 + i), y = lp(y0 + h - 20, ly + 20, v); if (y0 + h - 20 > ly + 30) { const r = 5 + (i % 5) * 3.5; C(c, x, y, r, al('#ffffff', 0.25), al('#ffffff', 0.75), 2.5); } }); });
  const lem = (x: number, y: number, r: number, a: number) => T(c, x, y, a, 1, () => { C(c, 0, 0, r, '#f7cf2e'); C(c, 0, 0, r * 0.9, '#fff6c8'); A(9, (i) => WD(c, 0, 0, r * 0.1, r * 0.8, (i / 9) * TAU + 0.05, ((i + 1) / 9) * TAU - 0.05, LG(c, -r, -r, r, r, '#ffe45a', '#f7c41f'))); C(c, 0, 0, r * 0.1, '#fff6c8'); AR(c, 0, 0, r * 0.95, 3.6, 4.7, al('#ffffff', 0.7), 5); }); CP(c, () => c.roundRect(x0, y0, w, h, 72), () => { OP(c, 0.97, () => { lem(X - 110, ly + 26 + 8 * sn(t, 4), 74, 0.4 * sn(t, 2)); lem(X + 120, ly + 34 + 8 * sn(t, 4, 0.3), 58, 1 + 0.4 * sn(t, 2, 0.3)); }); for (const [dx, a] of [[10, -0.4], [34, 0.5]]) T(c, X + dx, ly - 2 + 8 * sn(t, 4, 0.15), a + 0.1 * sn(t, 2), 1, () => { PA(c, 'M0 0C20-44 70-54 104-34C90 4 40 20 0 0Z', '#4fb86a'); L(c, [[6, -2], [84, -28]], al('#ffffff', 0.5), 3); }); c.fillStyle = al('#27a8d8', 0.24); c.fillRect(x0, ly + 30, w, h); });
  if (k < 5 && u > 0.02 && u < 0.5) { const v = u / 0.5; P(c, [[X - 190, y0 - 120], [X - 166, y0 - 120], [X - 170, lp(y0 - 100, ly, cl(v * 3))], [X - 186, lp(y0 - 100, ly, cl(v * 3))]].map((p) => [p[0], v > 0.66 ? lp(p[1], ly, (v - 0.66) * 3) : p[1]]), al('#5fd0ea', 0.85)); A(6, (i) => { const q = cl((v - 0.3) / 0.6), a = -Math.PI * (i + 0.5) / 6; if (q > 0 && q < 1) C(c, X - 178 + Math.cos(a) * q * 76, ly + Math.sin(a) * q * 80 + q * q * 60, 9 * (1 - q), '#8fe4f4'); }); } R(c, x0 + 26, y0 + 60, 22, h - 200, 11, al('#ffffff', 0.55)); R(c, x0 + w - 36, y0 + 120, 10, h - 420, 5, al('#ffffff', 0.5)); R(c, X - 44, y0 + 24, 88, 13, 6, al('#1280bf', 0.3)); R(c, X - 70, y0 + h - 130, 140, 24, 12, al('#ffffff', 0.9)); R(c, X - 44, y0 + h - 90, 88, 12, 6, al('#ffffff', 0.6)); A(5, (i) => { const y = lp(y0 + h - 30, y0 + 90, (i + 1.2) / 5.6), on = lv > (i + 1) / 5.6 ? 1 : 0; C(c, x0 + w + 76, y, 21, on ? '#27a8d8' : '#ffffff', '#27a8d8', 5); if (on) IC(c, 'check', x0 + w + 76, y, 10, '#ffffff', 5); R(c, x0 + w + 116, y - 7, 70, 14, 7, al('#1280bf', on ? 0.7 : 0.25)); }); GR(c, 0.03);
};

export const U0177WaterIntakeApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, (t + 0.7) % 1);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
