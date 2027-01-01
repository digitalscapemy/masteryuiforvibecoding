import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Carta waterfall sebagai tangga batu dengan air mengalir. Teknik: low-poly. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const ST0 = [[110, 330], [320, 400], [530, 350], [740, 480], [950, 560], [1160, 520], [1370, 680]], r0 = mulberry32(29), RQ = ST0.map(() => A(40, () => [r0(), r0(), r0()]));
const draw = (c: Ctx, t: number) => {
  BG(c, '#bfe3ee', '#e6f2e4'); GL(c, 1500, 150, 800, '#fffbe0', 0.8); const mt = (b: number, am: number, sd: number, k1: string, k2: string) => { const q = mulberry32(sd); let x = -60; while (x < 1980) { const w = 140 + q() * 180, h = am * (0.5 + q() * 0.5); P(c, [[x, b], [x + w / 2, b - h], [x + w * 0.56, b]], k1); P(c, [[x + w / 2, b - h], [x + w, b], [x + w * 0.56, b]], k2); x += w * 0.72; } c.fillStyle = k2; c.fillRect(0, b - 2, W, H); }; mt(560, 300, 4, '#a9cfd2', '#95bfc4'); mt(720, 260, 8, '#7fb39a', '#6ba389'); mt(900, 210, 12, '#5a9672', '#4a8462');
  const w = 200, D = 46; ST0.forEach(([x, y], i) => { const bt = i === 0 || i === ST0.length - 1 ? 960 : Math.min(960, y + 300 + (i % 2) * 40); P(c, [[x + w, y], [x + w + D, y - D * 0.6], [x + w + D, bt - D * 0.6], [x + w, bt]], '#4f5a66'); P(c, [[x, y], [x + D, y - D * 0.6], [x + w + D, y - D * 0.6], [x + w, y]], '#8fc46a'); P(c, [[x, y], [x + w, y], [x + w, bt], [x, bt]], '#8b97a3'); CP(c, () => c.rect(x, y, w, bt - y), () => { const n = 4, m = Math.ceil((bt - y) / 62); for (let b = 0; b < m; b++) for (let a = 0; a < n; a++) { const o = (p: number, q: number) => { const z = RQ[i][(p * 5 + q * 7) % 40]; return [x + (p / n) * w + (p > 0 && p < n ? (z[0] - 0.5) * 26 : 0), y + q * 62 + (q > 0 ? (z[1] - 0.5) * 26 : 0)]; }, v = RQ[i][(a * 3 + b * 11) % 40][2]; P(c, [o(a, b), o(a + 1, b), o(a, b + 1)], mx('#76828f', '#b3bdc6', v)); P(c, [o(a + 1, b), o(a + 1, b + 1), o(a, b + 1)], mx('#687480', '#9fabb6', 1 - v)); } }); P(c, [[x, y], [x + w, y], [x + w - 30, y + 30], [x + w * 0.66, y + 16], [x + w * 0.4, y + 36], [x + 34, y + 14]], '#79b356'); });
  ST0.forEach(([x, y], i) => { const nx = ST0[i + 1], ny = nx ? nx[1] : 985; if (nx && ny < y) { const lx = x + w - 20; A(6, (k) => { const u = fr(t * 2 + k / 6); P(c, [[lx + u * 60 - 8, y - 14 - Math.sin(Math.PI * u) * (y - ny + 46)], [lx + u * 60 + 8, y - 16 - Math.sin(Math.PI * u) * (y - ny + 46)], [lx + u * 60, y - Math.sin(Math.PI * u) * (y - ny + 46)]], '#e9fbff'); }); } const tp = y - 16; P(c, [[x + 10, tp + 8], [x + 36, tp - 6], [x + w + 24, tp - 6], [x + w - 2, tp + 8]], '#5fc0dc'); A(4, (k) => { const u = fr(t * 2 + k / 4 + i * 0.2), px = lp(x + 20, x + w - 20, u); L(c, [[px, tp + 2], [px + 26, tp + 1]], al('#ffffff', 0.7), 4); }); const fx = x + w - 2, fb = ny - 8; if (fb > y) { P(c, [[fx - 2, tp + 8], [fx + 26, tp - 6], [fx + 34, fb], [fx - 6, fb]], LG(c, 0, tp, 0, fb, '#6fcbe4', '#a8e6f2', '#e6fafd')); A(7, (k) => { const u = fr(t * 4 + k / 7 + i * 0.13), yy = lp(tp, fb, u), xx = fx + ((k * 13) % 27); P(c, [[xx, yy], [xx + 5, yy + 8], [xx + 1, Math.min(fb, yy + 46)]], al('#ffffff', 0.85)); }); A(6, (k) => { const u = fr(t * 4 + k / 6), a = -Math.PI * (k + 0.5) / 6; const px = fx + 14 + Math.cos(a) * u * 46, py = fb + Math.sin(a) * u * 34; P(c, [[px, py - 10 * (1 - u)], [px + 9 * (1 - u), py + 6 * (1 - u)], [px - 9 * (1 - u), py + 6 * (1 - u)]], al('#ffffff', 0.9 * (1 - u))); }); } });
  P(c, [[0, 950], [300, 965], [700, 945], [1200, 970], [1920, 945], [W, H], [0, H]], '#4fb0cf'); A(26, (i) => { const x = (i * 197) % 1920, y = 975 + (i * 37) % 95; P(c, [[x, y], [x + 60, y - 7], [x + 90 + 10 * sn(t, 1, i * 0.1), y + 3]], al(i % 2 ? '#8fd6e8' : '#3a98bb', 0.7)); }); [[60, 940, 1], [1700, 930, 1.3], [1830, 950, 0.9], [1600, 955, 0.7]].forEach(([x, y, s]) => { P(c, [[x - 9 * s, y], [x + 9 * s, y], [x + 6 * s, y - 50 * s], [x - 6 * s, y - 50 * s]], '#7a5636'); A(3, (k) => { const o = 3 * sn(t, 1, x * 0.01) * k, yy = y - (40 + k * 52) * s; P(c, [[x - (62 - k * 14) * s, yy], [x + o, yy - 92 * s], [x, yy]], '#4f9a5c'); P(c, [[x + (62 - k * 14) * s, yy], [x + o, yy - 92 * s], [x, yy]], '#38794a'); }); }); GR(c, 0.05);
};

export const U0141StepFallsChart: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
