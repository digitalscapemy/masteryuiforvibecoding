import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** App kecergasan dengan kasut lari dan gelang aktiviti. Teknik: flat vector. */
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
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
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
  BG(c, '#1b1e26', '#262b36'); A(7, (i) => P(c, [[-200 + i * 380 + fr(t * 4) * 380 - 380, 0], [-60 + i * 380 + fr(t * 4) * 380 - 380, 0], [-360 + i * 380 + fr(t * 4) * 380 - 380, 820], [-500 + i * 380 + fr(t * 4) * 380 - 380, 820]], al('#ffffff', 0.022))); P(c, [[0, 800], [W, 800], [W, H], [0, H]], '#e85a46'); A(4, (i) => R(c, 0, 838 + i * 62, W, 7, 0, al('#ffffff', 0.75))); A(9, (i) => { const x = W - fr(i / 9 + t * 4 / 9 * 2) * 2240 + 120; R(c, x, 812, 120, 12, 6, al('#ffffff', 0.35)); });
  PH(c, 980, 110, 430, 840, '#3a4152', '#f7f9f3', () => { R(c, 34, 56, 180, 24, 12, '#1b1e26'); R(c, 34, 94, 110, 12, 6, '#c9cfc0'); const X = 215, Y = 330; [['#b6f03a', 150, 0.1, 0], ['#ff6a52', 108, 0.06, 0.1], ['#33b6e8', 66, 0.14, 0.2]].forEach(([k, r, b, p], i) => { AR(c, X, Y, r as number, Math.PI * 0.75, Math.PI * 2.25, al(k as string, 0.22), 30); const v = kf(t + (p as number), [[0.02, b as number], [0.55, 0.96 - i * 0.1], [0.72, 0.96 - i * 0.1], [0.98, b as number]]); AR(c, X, Y, r as number, Math.PI * 0.75, Math.PI * (0.75 + 1.5 * v), k as string, 30); }); IC(c, 'bolt', X, Y, 24, '#1b1e26'); A(3, (i) => { const k = ['#b6f03a', '#ff6a52', '#33b6e8'][i]; R(c, 34 + i * 124, 510, 112, 96, 22, mx(k, '#ffffff', 0.72)); R(c, 54 + i * 124, 532, 56, 18, 9, mx(k, '#1b1e26', 0.25)); R(c, 54 + i * 124, 564, 72, 9, 4, mx(k, '#1b1e26', 0.1)); }); R(c, 34, 632, 362, 174, 26, '#1b1e26'); const p = A(40, (i) => [50 + i * 8.5, 740 - 34 * Math.sin(i * 0.5 - TAU * t * 3) - 22 * Math.sin(i * 1.3 - TAU * t * 5)]); L(c, p, '#b6f03a', 6); R(c, 56, 654, 90, 11, 5, al('#ffffff', 0.5)); });
  const st = fr(t * 8), up = Math.abs(Math.sin(Math.PI * st)), X = 560, Y = 690 - up * 150, rt = -0.16 + 0.3 * Math.sin(TAU * st + 0.6) * 0.7; EL(c, X + 20, 812, 290 * (1 - up * 0.35), 24 * (1 - up * 0.35), al('#7a1f16', 0.55)); A(5, (i) => { const y = Y - 130 + i * 62; L(c, [[X - 360 - ((i * 61) % 90) - 60 * up, y], [X - 560 - ((i * 97) % 160), y]], al('#b6f03a', 0.8 - i * 0.1), 11); }); if (st < 0.35) A(6, (i) => { const u = st / 0.35; C(c, X - 60 + i * 24 - u * 170, 806 - u * 30 * (i % 3), (12 + i * 2) * (1 - u), al('#ffd0c6', 0.9)); });
  T(c, X, Y, rt, 1.12, () => { PA(c, 'M-262 66C-276 104-240 116-196 114H206C262 114 292 98 284 66Z', '#ffffff'); PA(c, 'M-264 76C-274 106-240 116-196 114H206C262 114 290 98 284 76C120 104-120 104-264 76Z', '#b6f03a'); A(11, (i) => R(c, -228 + i * 42, 104, 24, 13, 4, '#7fb81a')); PA(c, 'M-258 68C-276-10-262-70-232-112C-206-140-170-120-150-96C-120-66-96-76-70-108L-32-130C20-60 90-16 180-2C250 8 288 30 286 68C120 84-120 84-258 68Z', LG(c, -260, -120, 280, 80, '#ff8a6e', '#ff6a52', '#e0432e')); PA(c, 'M180-2C250 8 288 30 286 68C240 74 200 76 160 78C150 40 156 14 180-2Z', '#1b1e26'); PA(c, 'M-258 68C-270 10-264-30-250-74C-220-20-206 20-204 74Z', '#1b1e26'); PA(c, 'M-232-112C-206-140-170-120-150-96C-120-66-96-76-70-108L-52-86C-90-44-140-46-172-82C-190-100-212-106-232-112Z', '#ffd0c6'); PA(c, 'M-190 40C-90 60 30 30 110-22L140-8C60 60-80 88-180 62Z', '#b6f03a'); A(5, (i) => { const x = -44 + i * 36, y = -106 + i * 23; L(c, [[x, y], [x + 30, y - 24]], '#ffffff', 11); C(c, x, y, 6, '#1b1e26'); }); }); GR(c, 0.04);
};

export const U0154ActivityShoeApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
