import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Carta gelembung dalam akuarium, gelembung bersaiz nilai. Teknik: bubble iridescent. */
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
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const BB = [[1180, 380, 150, '#ff8a6b', 0], [860, 560, 104, '#ffd166', 0.2], [1500, 620, 122, '#5fe0c8', 0.4], [1120, 720, 78, '#b39bff', 0.6], [740, 330, 66, '#ff9fc4', 0.75], [1640, 330, 84, '#7fd0ff', 0.1], [1340, 830, 54, '#ffd166', 0.5], [960, 240, 42, '#5fe0c8', 0.9], [640, 760, 50, '#ff8a6b', 0.33]] as [number, number, number, string, number][];
const fish = (c: Ctx, x: number, y: number, s: number, d: number, k: string, ph: number) => T(c, x, y, 0.06 * Math.sin(ph), s * d, () => { const w = Math.sin(ph * 2) * 12; PA(c, `M-58 0L-104 ${-34 + w}Q-92 ${w * 0.6} -104 ${34 + w}Z`, mx(k, '#7a1c0a', 0.15)); PA(c, 'M0-34Q-20-64-44-50Q-26-36-24-22Z', mx(k, '#7a1c0a', 0.12)); PA(c, 'M70 2C46-40-20-46-62 0C-20 44 46 42 70 2Z', k); PA(c, 'M22-31Q10 2 22 32L36 27Q24 2 36-26Z', '#ffffff'); PA(c, 'M-22-33Q-32 2-22 33L-10 35Q-20 2-10-35Z', '#ffffff'); C(c, 50, -7, 8, '#ffffff'); C(c, 52, -7, 4.5, '#1a1a2a'); PA(c, `M8 8Q-12 ${24 + w * 0.5} -18 12Z`, mx(k, '#ffffff', 0.3)); }, s);
const draw = (c: Ctx, t: number) => {
  BG(c, '#1aa3c4', '#0f6f9c', '#0a3f6b'); GL(c, 1100, 0, 1100, '#bff6ff', 0.4); A(6, (i) => P(c, [[300 + i * 280 + 40 * sn(t, 1, i * 0.2), -20], [380 + i * 280 + 40 * sn(t, 1, i * 0.2), -20], [520 + i * 330, H], [250 + i * 330, H]], al('#dffbff', 0.045))); A(6, (i) => { L(c, [[520, 180 + i * 140], [1800, 180 + i * 140]], al('#ffffff', 0.13), 2.5); R(c, 440, 174 + i * 140, 50, 12, 6, al('#ffffff', 0.3)); }); A(7, (i) => L(c, [[560 + i * 205, 140], [560 + i * 205, 900]], al('#ffffff', 0.07), 2.5));
  const pl = (x: number, h: number, k: string, p: number) => A(5, (i) => { const q = A(8, (j) => [x + (i - 2) * 24 + 26 * Math.sin(j * 0.6 + TAU * t + p + i) * (j / 8), 990 - (j / 7) * h * (1 - Math.abs(i - 2) * 0.18)]); SM(c, q, false, null, k, 18 - i % 2 * 5); }); pl(160, 420, '#1f8a6b', 0); pl(330, 280, '#2fae7d', 1.5); pl(1790, 360, '#1f8a6b', 3); SM(c, [[-50, 1150], [-50, 980], [400, 950], [1000, 990], [1600, 945], [2000, 985], [2000, 1150]], true, '#e5c98f'); A(70, (i) => EL(c, (i * 149) % 1920, 1000 + (i * 37) % 80, 6 + (i % 4) * 3, 5, al(i % 2 ? '#c9a566' : '#fff0c8', 0.6)));
  fish(c, lp(-200, 2150, fr(t)), 480 + 40 * sn(t, 2), 1.1, 1, '#ff7a35', TAU * t * 8); fish(c, lp(2150, -200, fr(t + 0.35)), 820 + 30 * sn(t, 3), 0.75, -1, '#ffb03a', TAU * t * 9);
  BB.forEach(([bx, by, r0, k, p]) => { const x = bx + 16 * sn(t, 1, p), y = by + 24 * sn(t, 1, p + 0.3), r = r0 * (1 + 0.09 * sn(t, 2, p)); C(c, x, y, r, LG(c, x - r, y - r, x + r, y + r, al(mx(k, '#ffffff', 0.55), 0.7), al(k, 0.55), al(k, 0.85))); C(c, x, y, r - 3, null, al('#ffffff', 0.55), 5); EL(c, x - r * 0.38, y - r * 0.45, r * 0.3, r * 0.16, al('#ffffff', 0.75), null, 0, -0.6); AR(c, x, y, r * 0.84, 0.5, 1.5, al('#ffffff', 0.35), r * 0.06); if (r0 > 60) { R(c, x - r * 0.36, y - 8, r * 0.72, 14, 7, '#ffffff'); R(c, x - r * 0.22, y + 16, r * 0.44, 9, 4, al('#ffffff', 0.6)); } });
  A(34, (i) => { const u = fr(t * 2 + i * 0.29), x = 160 + ((i * 59) % 1700); C(c, x + 12 * Math.sin(u * 9 + i), 970 - u * 960, 3 + (i % 4) * 2, null, al('#ffffff', 0.55 * Math.sin(Math.PI * u)), 2.5); }); GR(c, 0.05);
};

export const U0108BubbleTank: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
