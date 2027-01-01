import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Bingkai skrin disambung wayar prototaip, titik mengalir. Teknik: flat vector. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SH = (c: Ctx, x: number, y: number, w: number, h: number, r: number, b: number, a = 0.25, k = '#000000') => { const n = 18; for (let i = 0; i < n; i++) { const q = b * (1 - (2 * i) / (n - 1)); R(c, x - q, y - q, w + q * 2, h + q * 2, Math.max(0, r + q), al(k, (a / n) * 1.35)); } };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const TX = (c: Ctx, x: number, y: number, ws: number[], k: string, h = 10, gap = 22) => ws.forEach((w, i) => R(c, x, y + i * gap, w, h, h / 2, k));
const ICD: Record<string, string> = {
  home: 'M-9 0L0-9L9 0V9H3V3H-3V9H-9Z', heart: 'M0 9C-14-1-9-9-4.500-9C-2-9 0-7 0-5C0-7 2-9 4.500-9C9-9 14-1 0 9Z', star: 'M0-10L3-3.500L10-3L4.500 1.500L6.500 9L0 5L-6.500 9L-4.500 1.500L-10-3L-3-3.500Z',
  bell: 'M-7 5C-5 3-6-2-5-5C-4-8 4-8 5-5C6-2 5 3 7 5ZM-2 7H2C2 9-2 9-2 7Z', play: 'M-6-9L9 0L-6 9Z', pause: 'M-7-8H-2V8H-7ZM2-8H7V8H2Z', chat: 'M-9-8H9V4H-1L-6 9V4H-9Z', pin: 'M0 10C-7 1-7-1-7-3A7 7 0 0 1 7-3C7-1 7 1 0 10ZM0-6A3 3 0 1 0 0 0A3 3 0 1 0 0-6Z',
  cloud: 'M-6 6A5 5 0 0 1-6-3A6 6 0 0 1 5-4A5 5 0 0 1 6 6Z', bolt: 'M2-10L-6 2H-1L-3 10L6-2H1Z', leaf: 'M-8 8C-9-4-2-9 9-9C9 2 4 9-5 6Z', bag: 'M-8-4H8L9 9H-9ZM-4-4C-4-11 4-11 4-4H2C2-8-2-8-2-4Z', drop: 'M0-10C5-3 7 0 7 3A7 7 0 0 1-7 3C-7 0-5-3 0-10Z',
  photo: 'M-10-8H10V8H-10ZM-7 5H7L2-3L-1 1L-3-1Z', note: 'M-3-9L8-9V5A3.500 3 0 1 1 5 2V-5H0V7A3.500 3 0 1 1-3 4Z', moon: 'M3-9A9 9 0 1 0 9 4A8 8 0 0 1 3-9Z', flag: 'M-7-10H-5V-8L8-5L-5 0V10H-7Z', cup: 'M-8-5H5V-3H8C10-3 10 4 5 3C4 7 2 8-1 8H-3C-7 8-8 4-8-5Z',
  sq: 'M-8-8H8V8H-8Z', dot: 'M0-7A7 7 0 1 0 0 7A7 7 0 1 0 0-7Z', tri: 'M0-9L9 8H-9Z', plane: 'M-10 1L10-9L3 10L-1 3Z', bars: 'M-9 9V1H-5V9ZM-2 9V-9H2V9ZM5 9V-4H9V9Z', gift: 'M-9-4H9V0H-9ZM-8 1H8V9H-8ZM-1-4C-9-12-9-4-1-4C9-12 9-4 1-4Z',
};
const ICS: Record<string, string> = {check: 'M-8 0L-2.500 6L8-6', plus: 'M0-8V8M-8 0H8', minus: 'M-8 0H8', x: 'M-6-6L6 6M6-6L-6 6', search: 'M8 8L3.500 3.500M-1.500-7A5.500 5.500 0 1 0-1.500 4A5.500 5.500 0 1 0-1.500-7', right: 'M-3-7L4 0L-3 7', left: 'M3-7L-4 0L3 7', down: 'M-7-3L0 4L7-3', up: 'M-7 3L0-4L7 3', menu: 'M-8-6H8M-8 0H8M-8 6H8', arrow: 'M-8 0H8M2-6L8 0L2 6', sun: 'M0-4A4 4 0 1 0 0 4A4 4 0 1 0 0-4M0-9V-7M0 9V7M-9 0H-7M9 0H7M-6-6L-5-5M6 6L5 5M6-6L5-5M-6 6L-5 5', mic: 'M0-9A3 3 0 0 0-3-6V-1A3 3 0 0 0 3-1V-6A3 3 0 0 0 0-9M-6-2C-6 7 6 7 6-2M0 5V9M-4 9H4', gear: 'M0-4A4 4 0 1 0 0 4A4 4 0 1 0 0-4M0-9V-6M0 9V6M-9 0H-6M9 0H6M-6.400-6.400L-4.200-4.200M6.400 6.400L4.200 4.200M6.400-6.400L4.200-4.200M-6.400 6.400L-4.200 4.200'};
const IC = (c: Ctx, n: string, x: number, y: number, s: number, k: Paint, w = 2.4, rot = 0) => T(c, x, y, rot, s / 10, () => (ICD[n] ? PA(c, ICD[n], k) : PA(c, ICS[n], null, k, w)));

const FRM = [[190, 210, 'home'], [640, 90, 'search'], [640, 560, 'heart'], [1090, 250, 'photo'], [1540, 90, 'bag'], [1540, 560, 'check']] as [number, number, string][], LK = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5]], FW0 = 230, FH = 400, PAT = [0, 1, 3, 4, 0, 2, 3, 5];
const draw = (c: Ctx, t: number) => {
  BG(c, '#f1f3f7', '#e5e9f1'); for (let j = 0; j < 27; j++) for (let i = 0; i < 48; i++) { c.fillStyle = '#d3d9e4'; c.fillRect(i * 40 + 18, j * 40 + 18, 4, 4); } const n = PAT.length, f = fr(t) * n, i0 = Math.floor(f), u = f - i0, cur = PAT[i0], nx = PAT[(i0 + 1) % n], on = FRM.map((_, i) => (i === cur ? 1 - sm(u, 0.72, 0.9) : 0) + (i === nx ? sm(u, 0.8, 0.98) : 0));
  const bz = (a: number, b: number, v: number) => { const x0 = FRM[a][0] + FW0, y0 = FRM[a][1] + 250, x1 = FRM[b][0] - 8, y1 = FRM[b][1] + 120, d = 120, w = 1 - v; return [w ** 3 * x0 + 3 * w * w * v * (x0 + d) + 3 * w * v * v * (x1 - d) + v ** 3 * x1, w ** 3 * y0 + 3 * w * w * v * y0 + 3 * w * v * v * y1 + v ** 3 * y1]; };
  FRM.forEach((q, i) => { const [x, y, ic] = q, o = cl(on[i]), k = ['#4d7cf3', '#ff8a5c', '#e5588a', '#8a63e6', '#2fb58f', '#37a7e0'][i]; SH(c, x, y + 12 + o * 12, FW0, FH, 30, 22 + o * 18, 0.15 + 0.1 * o, '#2b3f6b'); if (o > 0.01) R(c, x - 9, y - 9, FW0 + 18, FH + 18, 38, null, al('#4d7cf3', o), 6); R(c, x, y, FW0, FH, 30, '#ffffff'); R(c, x + 18, y + 20, 70, 11, 5, '#c5cddb'); C(c, x + FW0 - 30, y + 25, 9, k); if (i % 3 === 0) { R(c, x + 18, y + 48, FW0 - 36, 130, 18, LG(c, x, y, x + FW0, y + 170, mx(k, '#ffffff', 0.3), k)); IC(c, ic, x + FW0 / 2, y + 113, 28, '#ffffff'); A(3, (m) => { C(c, x + 38, y + 218 + m * 52, 17, mx(k, '#ffffff', 0.7)); TX(c, x + 66, y + 207 + m * 52, [110, 70], '#d9dfe9', 9, 17); }); } else if (i % 3 === 1) { R(c, x + 18, y + 48, FW0 - 36, 42, 21, '#eef1f6'); IC(c, ic, x + 42, y + 69, 10, k, 3); A(4, (m) => R(c, x + 18 + (m % 2) * 101, y + 106 + Math.floor(m / 2) * 112, 93, 100, 16, m % 3 ? '#eef1f6' : mx(k, '#ffffff', 0.25))); } else { C(c, x + FW0 / 2, y + 130, 54, mx(k, '#ffffff', 0.75)); IC(c, ic, x + FW0 / 2, y + 131, 28, k, 4); TX(c, x + 45, y + 212, [140, 140, 90], '#d9dfe9', 10, 24); } R(c, x + 18, y + 336, FW0 - 36, 42, 21, mx('#e2e7f0', k, o)); R(c, x + 80, y + 353, 70, 9, 4, '#ffffff'); });
  LK.forEach(([a, b], i) => { const act = a === cur && b === nx, p = A(31, (k) => bz(a, b, k / 30)), g = act ? sm(u, 0.15, 0.35) * (1 - sm(u, 0.94, 1)) : 0; L(c, p, mx('#a9b7d2', '#4d7cf3', g), 5 + 2 * g); const e = bz(a, b, 1), z = bz(a, b, 0); C(c, z[0], z[1], 12, '#ffffff', mx('#a9b7d2', '#4d7cf3', g), 5); P(c, [[e[0] + 8, e[1]], [e[0] - 16, e[1] - 13], [e[0] - 16, e[1] + 13]], mx('#a9b7d2', '#4d7cf3', g)); A(2, (k) => { const q = bz(a, b, fr(t * 3 + k / 2 + i * 0.2)); C(c, q[0], q[1], 7, al('#7f97c9', 0.5)); }); if (act) { const v = sm(u, 0.3, 0.82), q = bz(a, b, v), o = Math.min(1, v * 20) * (1 - sm(v, 0.96, 1)); OP(c, o, () => { GL(c, q[0], q[1], 60, '#4d7cf3', 0.5); C(c, q[0], q[1], 17, '#4d7cf3'); C(c, q[0], q[1], 7, '#ffffff'); }); } }); GR(c, 0.02);
};

export const U0088PrototypeNoodles: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
