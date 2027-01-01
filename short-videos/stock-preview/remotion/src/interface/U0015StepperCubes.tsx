import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, useT, W} from '../lib';

/** Butang tambah tolak menambah kiub. Teknik: isometrik. */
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
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const TX = (c: Ctx, x: number, y: number, ws: number[], k: string, h = 10, gap = 22) => ws.forEach((w, i) => R(c, x, y + i * gap, w, h, h / 2, k));
const IS = (ox: number, oy: number, u: number) => (x: number, y: number, z = 0): Pt => [ox + (x - y) * u * 0.866, oy + (x + y) * u * 0.5 - z * u];
const IB = (c: Ctx, q: (x: number, y: number, z?: number) => Pt, x: number, y: number, z: number, w: number, d: number, h: number, top: Paint, left: Paint, right: Paint) => { P(c, [q(x, y + d, z), q(x + w, y + d, z), q(x + w, y + d, z + h), q(x, y + d, z + h)], left, left, 1); P(c, [q(x + w, y, z), q(x + w, y + d, z), q(x + w, y + d, z + h), q(x + w, y, z + h)], right, right, 1); P(c, [q(x, y, z + h), q(x + w, y, z + h), q(x + w, y + d, z + h), q(x, y + d, z + h)], top, top, 1); };
const IT = (c: Ctx, q: (x: number, y: number, z?: number) => Pt, z: number, f: () => void) => { const o = q(0, 0, z), a = q(1, 0, z), b = q(0, 1, z); c.save(); c.transform(a[0] - o[0], a[1] - o[1], b[0] - o[0], b[1] - o[1], o[0], o[1]); f(); c.restore(); };

const q = IS(800, 560, 105);
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#24356b', '#1a2652', '#131b3e'); c.fillRect(0, 0, W, H); GL(c, 800, 350, 900, '#5a78d8', 0.4);
  const s = q(2.5, 2.5, -0.7); SE(c, s[0], s[1] + 150, 720, 270, 0.5, '#050a20'); IB(c, q, -2.3, -2.3, -0.5, 5.2, 5.2, 0.5, '#f4e8d4', '#c9b595', '#ddcbae'); IB(c, q, -2, -2, 0, 3, 3, 0.18, '#31467f', '#1e2d5a', '#26376b');
  const f = fr(t) * 16, n0 = Math.floor(f), up = n0 < 8, u = sm(f - n0, 0.1, 0.8), N = up ? n0 : 16 - n0, pos = (i: number) => [-1.85 + (i % 2) * 1.4, -1.85 + (Math.floor(i / 2) % 2) * 1.4, 0.18 + Math.floor(i / 4) * 1.28];
  const cnt = up ? N + 1 : N; A(cnt, (i) => { const p = pos(i), last = i === cnt - 1, v = last ? (up ? 1 - u : u) : 0, z = p[2] + v * v * 4.2, k = [['#ff8d78', '#d9503f', '#ef6a57'], ['#ffc07a', '#dd8a3a', '#f0a354']][Math.floor(i / 4 + i) % 2], sc = last ? 1 - sm(v, 0.75, 1) : 1; if (sc > 0.02) OP(c, sc, () => { IB(c, q, p[0], p[1], z, 1.26, 1.26, 1.26, k[0], k[1], k[2]); IT(c, q, z + 1.26, () => R(c, p[0] + 0.12, p[1] + 0.12, 1.02, 1.02, 0.18, null, al('#ffffff', 0.35), 0.05)); }); });
  ([[1.55, -2, 1, '#2fc3a2', '#15836c', '#1fa387'], [1.55, 0.1, 0, '#ff6f7d', '#b33747', '#dc4f5f']] as [number, number, number, string, string, string][]).forEach((b) => { const hot = (b[2] === 1) === up, d = hot ? 0.24 * Math.exp(-(((f - n0 - 0.2) / 0.075) ** 2)) : 0; IB(c, q, b[0] - 0.06, b[1] - 0.06, 0, 1.34, 1.72, 0.12, '#223263', '#16224a', '#1b2a56'); IB(c, q, b[0] + 0.05, b[1] + 0.05, 0.12, 1.12, 1.5, 0.42 - d, b[3], b[4], b[5]); IT(c, q, 0.54 - d, () => { R(c, b[0] + 0.28, b[1] + 0.72, 0.66, 0.16, 0.05, '#ffffff'); if (b[2]) R(c, b[0] + 0.53, b[1] + 0.47, 0.16, 0.66, 0.05, '#ffffff'); }); });
  IB(c, q, -2, 1.9, 0, 4.7, 0.7, 0.1, '#223263', '#16224a', '#1b2a56'); A(8, (i) => { const on = cl((up ? N + u : N - u) - i); IT(c, q, 0.11, () => R(c, -1.85 + i * 0.56, 2.05, 0.44, 0.4, 0.08, mx('#3c5192', '#ffd166', on))); });
  A(3, (i) => TX(c, 1400, 430 + i * 96, [330 - i * 70], al('#ffffff', 0.14), 22)); GR(c, 0.04);
};

export const U0015StepperCubes: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
