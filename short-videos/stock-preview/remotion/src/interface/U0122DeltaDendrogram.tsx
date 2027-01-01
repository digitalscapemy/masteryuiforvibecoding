import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Dendrogram sebagai delta sungai bercabang. Teknik: pemandangan udara bertekstur. */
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
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const SG: {p: Pt[]; w: number; d: number; s: number}[] = [], r0 = mulberry32(46); const go = (x: number, y: number, x1: number, y1: number, w: number, d: number, s: number) => { const p = A(13, (i) => { const u = i / 12; return [lp(x, x1, u) + Math.sin(u * Math.PI * 2 + d + y) * 16 * (1 - d * 0.1), lp(y, y1, sm(u)) + Math.sin(u * Math.PI * 3 + x) * 9 * Math.sin(Math.PI * u)]; }); SG.push({p, w, d, s}); if (d < 4) { const nx = x1 + 300 - d * 14, sp = [215, 118, 62, 32][d]; go(x1, y1, nx, y1 - sp * (0.85 + r0() * 0.3), w * 0.66, d + 1, s + 0.16); go(x1, y1, nx, y1 + sp * (0.85 + r0() * 0.3), w * 0.66, d + 1, s + 0.16); } }; go(-60, 620, 330, 620, 66, 0, 0);
const TX0 = A(900, () => [r0() * W, r0() * H, r0(), r0()]);
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#c9803f', '#b56a35', '#8f4f2c'); c.fillRect(0, 0, W, H); TX0.forEach((q) => EL(c, q[0], q[1], 14 + q[2] * 60, 5 + q[3] * 16, al(q[3] > 0.5 ? '#e5b072' : '#6b3a20', 0.13), null, 0, q[2] * 2 - 1)); P(c, [[1180, -20], [1940, -20], [1940, H + 20], [1180, H + 20], [1260, 800], [1170, 540], [1270, 260]], al('#1f7f86', 0)); const sea = A(28, (i) => [1420 + 34 * Math.sin(i * 1.1) + 12 * sn(t, 1, i * 0.08), i * 42 - 30]); P(c, [...sea.map((p) => [p[0] - 26, p[1]]), [1960, 1120], [1960, -40]], '#d9b27a'); P(c, [...sea, [1960, 1120], [1960, -40]], LG(c, 1400, 0, W, 0, '#3fb0aa', '#1f7f8f', '#14586f')); A(3, (k) => SM(c, sea.map((p, i) => [p[0] + 18 + k * 34 + 10 * sn(t, 2, i * 0.13 + k * 0.3), p[1]]), false, null, al('#ffffff', 0.5 - k * 0.14), 6 - k));
  const w = (s: (typeof SG)[0], o: number, k: Paint) => { const u = s.w + o; SM(c, s.p, false, null, k, Math.max(2, u)); }; SG.forEach((s) => w(s, 34, al('#5f8f4a', 0.5))); SG.forEach((s) => w(s, 18, '#e3bd85')); SG.forEach((s) => w(s, 7, '#8fcfc0')); SG.forEach((s) => w(s, 0, '#1f8f94')); SG.forEach((s) => { SM(c, s.p, false, null, al('#4fc4bd', 0.6), s.w * 0.45); });
  SG.forEach((s, i) => { A(3 + (4 - s.d), (q) => { const u = fr(t * 3 - s.s * 1 + q * 0.37 + i * 0.07), f = u * 11.99, k = Math.floor(f), a = s.p[k], b = s.p[Math.min(12, k + 1)], v = f - k, x = lp(a[0], b[0], v), y = lp(a[1], b[1], v) + (((q * 0.618) % 1) - 0.5) * s.w * 0.6, an = Math.atan2(b[1] - a[1], b[0] - a[0]), l = 14 + s.w * 0.5; L(c, [[x - Math.cos(an) * l, y - Math.sin(an) * l], [x + Math.cos(an) * l, y + Math.sin(an) * l]], al('#e6fffa', 0.55 * Math.sin(Math.PI * u)), 3.5); }); const g = pulse(t * 2, fr(s.s), 0.06); if (g > 0.03) SM(c, s.p, false, null, al('#d8fff4', 0.45 * g), s.w * 0.6); });
  A(4, (i) => { const x = lp(-500, 2400, fr(t + i * 0.26)), y = 130 + i * 260; EL(c, x + 60, y + 90, 200, 62, al('#3a1c0e', 0.14)); EL(c, x, y, 190, 50, al('#ffffff', 0.17)); EL(c, x + 90, y + 24, 130, 40, al('#ffffff', 0.17)); }); GR(c, 0.11);
};

export const U0122DeltaDendrogram: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
