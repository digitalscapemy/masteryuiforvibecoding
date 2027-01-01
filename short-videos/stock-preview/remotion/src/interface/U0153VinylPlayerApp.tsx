import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** App muzik, piring hitam berputar keluar tepi telefon. Teknik: 3D plastik lembut. */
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
const WD = (c: Ctx, x: number, y: number, r0: number, r1: number, a0: number, a1: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r1), a0, a1); if (r0 > 0) c.arc(x, y, r0, a1, a0, true); else c.lineTo(x, y); c.closePath(); FS(c, f, s, w); };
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

const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#ffe9d4', '#ffd0ae', '#ffb890'); c.fillRect(0, 0, W, H); GL(c, 1500, 120, 900, '#fff8ee', 0.9); const X = 1100, Y = 540, rx = X + 290 + 30 * sn(t), R0 = 320; SE(c, rx + 50, Y + 70, R0 * 1.25, R0 * 1.2, 0.5, '#7a2f14'); C(c, rx + 6, Y + 10, R0, '#15101f'); C(c, rx, Y, R0, LG(c, rx - 220, Y - 240, rx + 220, Y + 240, '#4a4060', '#1c1628', '#342a48')); T(c, rx, Y, t * TAU * 5, 1, () => { A(15, (i) => C(c, 0, 0, 130 + i * 12.4, null, al(i % 2 ? '#ffffff' : '#000000', 0.09), 3)); for (const s of [0, Math.PI]) { WD(c, 0, 0, 120, R0 - 8, s - 0.22, s + 0.22, al('#ffffff', 0.13)); WD(c, 0, 0, 120, R0 - 8, s - 0.1, s + 0.1, al('#ffffff', 0.15)); } C(c, 0, 0, 112, '#ff8a3c'); WD(c, 0, 0, 0, 112, 0, Math.PI / 2, '#7c4df0'); WD(c, 0, 0, 0, 112, Math.PI, Math.PI * 1.5, '#7c4df0'); C(c, 0, 0, 52, '#fff3e4'); C(c, 0, 0, 13, '#1c1628'); });
  SE(c, X - 150 + 40, Y + 480, 300, 46, 0.5, '#7a2f14'); R(c, X - 420 + 22, Y - 440 + 26, 480, 880, 90, al('#7a2f14', 0.28)); R(c, X - 420, Y - 440, 500, 880, 90, LG(c, X - 420, Y - 440, X + 80, Y + 440, '#a98aff', '#7c4df0', '#5426c4')); R(c, X - 412, Y - 432, 470, 850, 82, null, al('#ffffff', 0.35), 8); R(c, X - 384, Y - 400, 424, 800, 58, LG(c, 0, Y - 400, 0, Y + 400, '#2a1a5a', '#1a103c')); R(c, X - 220, Y - 374, 96, 18, 9, '#120a2c');
  const sx = X - 384; R(c, sx + 40, Y - 330, 344, 330, 50, LG(c, sx, Y - 330, sx + 384, Y, '#ffb36a', '#ff7a4a', '#e0407a')); CP(c, () => c.roundRect(sx + 40, Y - 330, 344, 330, 50), () => { C(c, sx + 212, Y - 150 + 20, 120, '#fff0c8'); A(4, (i) => R(c, sx + 40, Y - 110 + i * 30, 344, 11, 0, '#ff7a4a')); SM(c, [[sx, Y + 60], [sx + 60, Y - 60], [sx + 180, Y - 30], [sx + 300, Y - 84], [sx + 420, Y + 60]], true, '#5426c4'); }); R(c, sx + 62, Y + 40, 220, 26, 13, '#ffffff'); R(c, sx + 62, Y + 82, 140, 14, 7, al('#ffffff', 0.4)); IC(c, 'heart', sx + 346, Y + 58, 20, '#ff7a9a'); A(19, (i) => { const h = 14 + 74 * Math.abs(Math.sin(TAU * (t * 3) + i * 0.9) * 0.6 + Math.sin(TAU * t * 7 + i * 2.1) * 0.4); R(c, sx + 46 + i * 17.6, Y + 180 - h / 2, 10, h, 5, mx('#6b5f94', '#ff9a4a', sm(fr(t) * 19 - i, 0, 1) * (1 - sm(fr(t), 0.94, 0.995)))); }); const by = Y + 308; for (const [n, d, r] of [['left', -122, 40], ['right', 122, 40]] as [string, number, number][]) { C(c, sx + 212 + d, by + 6, r, al('#000000', 0.35)); C(c, sx + 212 + d, by, r, LG(c, 0, by - 40, 0, by + 40, '#5a44a0', '#3a2a78')); IC(c, n, sx + 212 + d, by, 17, '#ffffff', 4); } const pu = 1 + 0.05 * pulse(fr(t * 10), 0.1, 0.2); C(c, sx + 212, by + 10, 62, al('#000000', 0.4)); C(c, sx + 212, by, 62 * pu, LG(c, 0, by - 60, 0, by + 60, '#ffb45a', '#ff7a3c')); EL(c, sx + 196, by - 34, 26, 11, al('#ffffff', 0.5)); IC(c, 'pause', sx + 212, by, 26, '#ffffff');
  const ta = 0.06 * sn(t) ; T(c, 1740, 150, ta, 1, () => { L(c, [[14, 30], [-60, 360], [-150, 470]], al('#7a2f14', 0.25), 22); L(c, [[0, 0], [-76, 330], [-166, 440]], '#f4eefc', 20); L(c, [[-5, 0], [-81, 328]], '#ffffff', 6); T(c, -166, 440, 0.9, 1, () => R(c, -26, -20, 76, 40, 10, '#7c4df0')); C(c, 0, 0, 56, LG(c, -40, -40, 40, 50, '#ffffff', '#cfc0ec')); C(c, 0, 0, 22, '#ff8a3c'); }); A(5, (i) => { const u = fr(t + i / 5), x = 300 + i * 74 + 30 * Math.sin(u * 7 + i); IC(c, 'note', x, 860 - u * 560, 30 + (i % 3) * 8, al(['#7c4df0', '#ff7a3c', '#e0407a'][i % 3], Math.sin(Math.PI * u)), 3, 0.3 * Math.sin(u * 9)); }); GR(c, 0.04);
};

export const U0153VinylPlayerApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
