import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Telefon dan ikon kain felt dengan jahitan, ikon bergoyang. Teknik: kraf felt. */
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
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const ICD: Record<string, string> = {
  home: 'M-9 0L0-9L9 0V9H3V3H-3V9H-9Z', heart: 'M0 9C-14-1-9-9-4.500-9C-2-9 0-7 0-5C0-7 2-9 4.500-9C9-9 14-1 0 9Z', star: 'M0-10L3-3.500L10-3L4.500 1.500L6.500 9L0 5L-6.500 9L-4.500 1.500L-10-3L-3-3.500Z',
  bell: 'M-7 5C-5 3-6-2-5-5C-4-8 4-8 5-5C6-2 5 3 7 5ZM-2 7H2C2 9-2 9-2 7Z', play: 'M-6-9L9 0L-6 9Z', pause: 'M-7-8H-2V8H-7ZM2-8H7V8H2Z', chat: 'M-9-8H9V4H-1L-6 9V4H-9Z', pin: 'M0 10C-7 1-7-1-7-3A7 7 0 0 1 7-3C7-1 7 1 0 10ZM0-6A3 3 0 1 0 0 0A3 3 0 1 0 0-6Z',
  cloud: 'M-6 6A5 5 0 0 1-6-3A6 6 0 0 1 5-4A5 5 0 0 1 6 6Z', bolt: 'M2-10L-6 2H-1L-3 10L6-2H1Z', leaf: 'M-8 8C-9-4-2-9 9-9C9 2 4 9-5 6Z', bag: 'M-8-4H8L9 9H-9ZM-4-4C-4-11 4-11 4-4H2C2-8-2-8-2-4Z', drop: 'M0-10C5-3 7 0 7 3A7 7 0 0 1-7 3C-7 0-5-3 0-10Z',
  photo: 'M-10-8H10V8H-10ZM-7 5H7L2-3L-1 1L-3-1Z', note: 'M-3-9L8-9V5A3.500 3 0 1 1 5 2V-5H0V7A3.500 3 0 1 1-3 4Z', moon: 'M3-9A9 9 0 1 0 9 4A8 8 0 0 1 3-9Z', flag: 'M-7-10H-5V-8L8-5L-5 0V10H-7Z', cup: 'M-8-5H5V-3H8C10-3 10 4 5 3C4 7 2 8-1 8H-3C-7 8-8 4-8-5Z',
  sq: 'M-8-8H8V8H-8Z', dot: 'M0-7A7 7 0 1 0 0 7A7 7 0 1 0 0-7Z', tri: 'M0-9L9 8H-9Z', plane: 'M-10 1L10-9L3 10L-1 3Z', bars: 'M-9 9V1H-5V9ZM-2 9V-9H2V9ZM5 9V-4H9V9Z', gift: 'M-9-4H9V0H-9ZM-8 1H8V9H-8ZM-1-4C-9-12-9-4-1-4C9-12 9-4 1-4Z',
};
const ICS: Record<string, string> = {check: 'M-8 0L-2.500 6L8-6', plus: 'M0-8V8M-8 0H8', minus: 'M-8 0H8', x: 'M-6-6L6 6M6-6L-6 6', search: 'M8 8L3.500 3.500M-1.500-7A5.500 5.500 0 1 0-1.500 4A5.500 5.500 0 1 0-1.500-7', right: 'M-3-7L4 0L-3 7', left: 'M3-7L-4 0L3 7', down: 'M-7-3L0 4L7-3', up: 'M-7 3L0-4L7 3', menu: 'M-8-6H8M-8 0H8M-8 6H8', arrow: 'M-8 0H8M2-6L8 0L2 6', sun: 'M0-4A4 4 0 1 0 0 4A4 4 0 1 0 0-4M0-9V-7M0 9V7M-9 0H-7M9 0H7M-6-6L-5-5M6 6L5 5M6-6L5-5M-6 6L-5 5', mic: 'M0-9A3 3 0 0 0-3-6V-1A3 3 0 0 0 3-1V-6A3 3 0 0 0 0-9M-6-2C-6 7 6 7 6-2M0 5V9M-4 9H4', gear: 'M0-4A4 4 0 1 0 0 4A4 4 0 1 0 0-4M0-9V-6M0 9V6M-9 0H-6M9 0H6M-6.400-6.400L-4.200-4.200M6.400 6.400L4.200 4.200M6.400-6.400L4.200-4.200M-6.400 6.400L-4.200 4.200'};
const IC = (c: Ctx, n: string, x: number, y: number, s: number, k: Paint, w = 2.4, rot = 0) => T(c, x, y, rot, s / 10, () => (ICD[n] ? PA(c, ICD[n], k) : PA(c, ICS[n], null, k, w)));

const R1 = mulberry32(91), FB = A(900, () => [R1() * 1920, R1() * 1080, R1() * 6.3, 8 + R1() * 16, R1()]);
const ft = (c: Ctx, p: () => void, x: number, y: number, k: string, st = true) => { c.save(); c.translate(x + 8, y + 13); c.beginPath(); p(); c.fillStyle = al('#3a2a20', 0.3); c.fill(); c.restore(); c.save(); c.translate(x, y); c.beginPath(); p(); c.fillStyle = mx(k, '#2a1a10', 0.2); c.fill(); c.translate(-2, -4); c.beginPath(); p(); c.fillStyle = k; c.fill(); c.lineWidth = 3; c.strokeStyle = mx(k, '#ffffff', 0.25); c.stroke(); c.restore(); void st; };
const draw = (c: Ctx, t: number) => {
  c.fillStyle = '#e9d9c3'; c.fillRect(0, 0, W, H); FB.forEach((f) => L(c, [[f[0], f[1]], [f[0] + Math.cos(f[2]) * f[3], f[1] + Math.sin(f[2]) * f[3]]], al(f[4] > 0.5 ? '#fffaf0' : '#b89c78', 0.3), 2)); const X = 620, Y = 540, rr = (x: number, y: number, w: number, h: number, r: number) => () => c.roundRect(x, y, w, h, r); ft(c, rr(-270, -470, 540, 940, 90), X, Y, '#4f8a8b'); ft(c, rr(-222, -410, 444, 790, 50), X, Y, '#fbeedb'); c.setLineDash([22, 15]); c.beginPath(); c.roundRect(X - 250, Y - 452, 496, 898, 74); c.lineWidth = 6; c.strokeStyle = '#f7e3c0'; c.stroke(); c.beginPath(); c.roundRect(X - 206, Y - 398, 408, 758, 38); c.lineWidth = 5; c.strokeStyle = '#d98b6a'; c.stroke(); c.setLineDash([]); C(c, X, Y + 414, 24, '#f2b84b'); C(c, X, Y + 414, 24, null, '#c98f2a', 5); [[-7, -7], [7, -7], [-7, 7], [7, 7]].forEach((q) => C(c, X + q[0], Y + 414 + q[1], 3.5, '#8a5a1c'));
  A(12, (i) => { const x = X - 130 + (i % 3) * 130, y = Y - 300 + Math.floor(i / 3) * 142, k = ['#e8776a', '#f2b84b', '#7fb58a', '#6f9fd0', '#b58ac4', '#ef9f6a', '#5faaa6', '#e68aa0', '#9cb45f', '#d9826f', '#7a8fd0', '#f0a84b'][i], h = Math.exp(-(((fr(t - i / 12 + 0.5) - 0.5) / 0.055) ** 2)); T(c, x, y - 12 * h, 0.05 * sn(t, 2, i * 0.13) + 0.2 * h * Math.sin(TAU * t * 12), 1 + 0.13 * h, () => { ft(c, rr(-50, -50, 100, 100, 27), 0, 0, k); c.setLineDash([9, 7]); c.beginPath(); c.roundRect(-42, -45, 82, 82, 19); c.lineWidth = 3.5; c.strokeStyle = mx(k, '#ffffff', 0.65); c.stroke(); c.setLineDash([]); IC(c, ['home', 'star', 'leaf', 'cloud', 'note', 'sq', 'chat', 'heart', 'flag', 'cup', 'moon', 'bell'][i], 2, 2, 25, al('#3a2a20', 0.25)); IC(c, ['home', 'star', 'leaf', 'cloud', 'note', 'sq', 'chat', 'heart', 'flag', 'cup', 'moon', 'bell'][i], -1, -3, 25, '#fff6e6'); }); }); ft(c, rr(-150, -27, 300, 54, 27), X, Y + 300, '#e8776a'); R(c, X - 70, Y + 290, 136, 12, 6, '#fff6e6');
  const f = (u: number): [number, number] => [1030 + u * 760, 850 + 90 * Math.sin(u * 7.5)], u = kf(t, [[0, 0], [0.02, 0], [0.8, 1], [0.985, 1], [0.999, 0]]), op = 1 - sm(t, 0.86, 0.98) + (t < 0.02 ? 0 : 0), N = 26; OP(c, op, () => { A(N, (i) => { const a = i / N, b = a + 0.62 / N; if (a > u) return; const p = f(a), q = f(Math.min(b, u)); L(c, [[p[0] + 2, p[1] + 5], [q[0] + 2, q[1] + 5]], al('#3a2a20', 0.25), 9); L(c, [p, q], '#e0604f', 9); }); const p = f(u), e = f(u + 0.01), an = Math.atan2(e[1] - p[1], e[0] - p[0]); OP(c, sm(t, 0, 0.03), () => T(c, p[0], p[1] - 8 * Math.abs(Math.sin(u * N * Math.PI)), an - 0.12, 1, () => { PA(c, 'M0-6Q60-9 150 0Q60 9 0 6Q-8 0 0-6Z', LG(c, 0, -8, 0, 8, '#ffffff', '#a8b0b8', '#6f7880')); EL(c, 14, 0, 9, 2.6, '#5a4a3a'); })); });
};

export const U0191FeltPhoneApps: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, (t + 0.35) % 1);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
