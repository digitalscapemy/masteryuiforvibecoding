import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Sarang semut keratan rentas sebagai peta laman. Teknik: ilustrasi buku cerita. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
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

const RM = [[960, 400, 130, 'home'], [470, 560, 105, 'search'], [1000, 680, 110, 'bag'], [1500, 570, 110, 'chat'], [250, 830, 92, 'photo'], [660, 880, 96, 'star'], [1260, 900, 92, 'heart'], [1690, 860, 92, 'gear']] as [number, number, number, string][], ED = [[0, 1], [0, 2], [0, 3], [1, 4], [1, 5], [2, 6], [3, 7]];
const r0 = mulberry32(33), PB = A(130, () => [r0() * W, 330 + r0() * 750, 5 + r0() * 18, r0()]); const mid = (i: number) => { const a = RM[ED[i][0]], b = RM[ED[i][1]]; return [(a[0] + b[0]) / 2 + (i % 2 ? 50 : -50), (a[1] + b[1]) / 2 + (i % 3 ? 34 : -30)]; }, bz = (i: number, u: number) => { const a = RM[ED[i][0]], b = RM[ED[i][1]], m = mid(i), v = 1 - u; return [v * v * a[0] + 2 * v * u * m[0] + u * u * b[0], v * v * a[1] + 2 * v * u * m[1] + u * u * b[1]]; };
const draw = (c: Ctx, t: number) => {
  BG(c, '#bfe8f2', '#e9f7e4'); C(c, 1640, 110, 62, '#fff0a8'); P(c, [[0, 240], ...A(25, (i) => [i * 80, 236 + Math.sin(i * 0.9) * 12]), [W, 240], [W, H], [0, H]], LG(c, 0, 240, 0, H, '#a8703f', '#7d4e2a', '#55331b')); PB.forEach((p) => EL(c, p[0], p[1], p[2], p[2] * 0.7, al(p[3] > 0.5 ? '#c99a66' : '#4a2b15', 0.45), null, 0, p[3] * 3)); A(3, (i) => SM(c, A(12, (k) => [k * 180 - 20, 440 + i * 220 + Math.sin(k * 0.9 + i) * 24]), false, null, al('#4a2b15', 0.15), 14));
  const tun = (w: number, k: string) => { ED.forEach((_, i) => { c.beginPath(); const a = RM[ED[i][0]], b = RM[ED[i][1]], m = mid(i); c.moveTo(a[0], a[1]); c.quadraticCurveTo(m[0], m[1], b[0], b[1]); c.strokeStyle = k; c.lineWidth = w; c.stroke(); }); L(c, [[960, 400], [990, 300], [960, 190]], k, w); RM.forEach((r) => EL(c, r[0], r[1], r[2] * 1.25 + (w - 62) / 2, r[2] * 0.82 + (w - 62) / 2, k)); }; tun(84, '#5e3819'); tun(62, '#e9c48d'); RM.forEach((r) => EL(c, r[0], r[1] + r[2] * 0.3, r[2] * 1.12, r[2] * 0.48, '#d6aa6e'));
  P(c, [[830, 244], [900, 176], [1020, 176], [1090, 244]], '#8f5c33'); EL(c, 960, 182, 52, 14, '#5e3819'); A(60, (i) => { const x = i * 33, d = 22 + (i * 13) % 26, s = 5 * sn(t, 1, i * 0.06); PA(c, `M${x - 7} 246Q${x + s * 0.5} ${240 - d * 0.5} ${x + s} ${240 - d}Q${x + 6 + s * 0.5} ${240 - d * 0.5} ${x + 7} 246Z`, i % 2 ? '#5fa24a' : '#7dbb5e'); });
  RM.forEach((r, i) => { const g = pulse(t * 2, i * 0.11, 0.09), w = r[2] * 1.15; SE(c, r[0], r[1] + r[2] * 0.52, w * 0.7, 12, 0.35, '#3a2008'); R(c, r[0] - w / 2, r[1] - r[2] * 0.48 - 7 * g, w, r[2] * 0.94, 12, '#fffaf0'); R(c, r[0] - w / 2, r[1] - r[2] * 0.48 - 7 * g, w, 18, [12, 12, 0, 0], ['#e8654a', '#3f8fc4', '#4fa35a', '#e5a52e'][i % 4]); IC(c, r[3], r[0], r[1] + 8 - 7 * g, r[2] * 0.2, '#6b4a2c', 3); });
  const ant = (x: number, y: number, a: number, k: string | null, ph: number) => T(c, x, y, a, 1, () => { const fl = Math.cos(a) < 0 ? -1 : 1; T(c, 0, 0, 0, 1, () => { for (const q of [-12, 0, 12]) for (const s of [0, 1]) { const w = 7 * Math.sin(ph + q + s * Math.PI); L(c, [[q * 0.6, 4], [q + w * 0.6 + (s ? 5 : -5), 13], [q + w, 25]], '#3a1b12', 3.5); } EL(c, -22, -2, 17, 12, '#7a2f1e'); EL(c, -1, 0, 10, 8, '#8f3b26'); C(c, 17, -5, 11, '#7a2f1e'); C(c, 21, -8, 3, '#ffffff'); C(c, 22, -8, 1.6, '#1a0a05'); SM(c, [[22, -14], [32, -24], [40, -20]], false, null, '#3a1b12', 3); SM(c, [[19, -15], [25, -28], [34, -29]], false, null, '#3a1b12', 3); if (k) { T(c, -2, -28, 0.06 * Math.sin(ph), 1, () => { R(c, -24, -18, 48, 34, 6, '#ffffff', '#5e3819', 2.5); R(c, -24, -18, 48, 9, [6, 6, 0, 0], k); R(c, -16, -3, 30, 5, 2, '#d6c6ae'); R(c, -16, 6, 20, 5, 2, '#d6c6ae'); }); } }, fl); });
  ED.forEach((_, i) => A(2, (n) => { const u = fr(t + i * 0.13 + n * 0.5), bk = u > 0.5, v = bk ? 2 - u * 2 : u * 2, e = 0.03 + sm(v, 0, 1) * 0.94, p = bz(i, e), q = bz(i, Math.min(1, e + 0.02)), a = Math.atan2(q[1] - p[1], q[0] - p[0]) + (bk ? Math.PI : 0), o = Math.sin(Math.PI * cl(v * 8, 0, 0.5)) ; OP(c, o, () => ant(p[0], p[1] + 8, a, bk ? null : ['#e8654a', '#3f8fc4', '#4fa35a', '#e5a52e'][i % 4], TAU * t * 20 + i)); })); GR(c, 0.08);
};

export const U0079SitemapAntNest: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
