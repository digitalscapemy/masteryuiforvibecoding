import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, useT, W} from '../lib';

/** Jubin terrazzo turun satu demi satu jadi layout. Teknik: isometrik. */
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
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const IS = (ox: number, oy: number, u: number) => (x: number, y: number, z = 0): Pt => [ox + (x - y) * u * 0.866, oy + (x + y) * u * 0.5 - z * u];
const IB = (c: Ctx, q: (x: number, y: number, z?: number) => Pt, x: number, y: number, z: number, w: number, d: number, h: number, top: Paint, left: Paint, right: Paint) => { P(c, [q(x, y + d, z), q(x + w, y + d, z), q(x + w, y + d, z + h), q(x, y + d, z + h)], left, left, 1); P(c, [q(x + w, y, z), q(x + w, y + d, z), q(x + w, y + d, z + h), q(x + w, y, z + h)], right, right, 1); P(c, [q(x, y, z + h), q(x + w, y, z + h), q(x + w, y + d, z + h), q(x, y + d, z + h)], top, top, 1); };
const IT = (c: Ctx, q: (x: number, y: number, z?: number) => Pt, z: number, f: () => void) => { const o = q(0, 0, z), a = q(1, 0, z), b = q(0, 1, z); c.save(); c.transform(a[0] - o[0], a[1] - o[1], b[0] - o[0], b[1] - o[1], o[0], o[1]); f(); c.restore(); };

const TL = [[0, 0, 6, 1, '#f7f2ea'], [0, 1, 3, 3, '#f3b9a0'], [3, 1, 3, 1, '#a9c4a8'], [3, 2, 2, 2, '#f7f2ea'], [5, 2, 1, 2, '#e3a24f'], [0, 4, 2, 2, '#a9c4a8'], [2, 4, 2, 2, '#f7f2ea'], [4, 4, 2, 2, '#f3b9a0']] as [number, number, number, number, string][], r0 = mulberry32(55), CH = TL.map((q) => A(q[2] * q[3] * 16, () => { const s = 0.03 + r0() * 0.06, a = r0() * 6, x = q[0] + 0.1 + r0() * (q[2] - 0.2), y = q[1] + 0.1 + r0() * (q[3] - 0.2); return {p: A(5, (i) => [x + Math.cos(a + i * 1.25) * s * (0.7 + r0() * 0.6), y + Math.sin(a + i * 1.25) * s * (0.7 + r0() * 0.6)]), k: ['#5f8071', '#d9694a', '#2f4858', '#e0b060', '#c9b8a4'][Math.floor(r0() * 5)]}; }));
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#e9efe7', '#d3dfd2', '#b9cbb9'); c.fillRect(0, 0, W, H); GL(c, 400, 100, 1000, '#ffffff', 0.7); const q = IS(960, 330, 112); const s = q(3, 3, -0.6); SE(c, s[0], s[1], 760, 400, 0.35, '#2f4838'); IB(c, q, -0.25, -0.25, -0.35, 6.5, 6.5, 0.35, '#c8beb0', '#998e7e', '#afa494'); IT(c, q, 0, () => { c.fillStyle = '#8f8678'; c.fillRect(-0.05, -0.05, 6.1, 6.1); A(7, (i) => { L(c, [[i, 0], [i, 6]], al('#ffffff', 0.15), 0.012); L(c, [[0, i], [6, i]], al('#ffffff', 0.15), 0.012); }); });
  const u = fr(t); TL.map((_, i) => i).sort((a, b) => (TL[a][0] + TL[a][1]) - (TL[b][0] + TL[b][1])).forEach((i) => { const b = TL[i], s0 = 0.03 + i * 0.062, e0 = 0.72 + (7 - i) * 0.016, v = cl((u - s0) / 0.1), o = sm(u, e0, e0 + 0.11); if (v <= 0) return; const bn = v >= 1 ? 0.14 * Math.max(0, Math.sin(cl((u - s0 - 0.1) / 0.045) * Math.PI)) : 0, z = (1 - v * v) * 5 + bn + o * o * 5.5, a = Math.min(1, v * 4) * (1 - sm(o, 0.6, 1)); if (a < 0.01) return; if (z > 0.05) IT(c, q, 0.01, () => R(c, b[0] + 0.05, b[1] + 0.05, b[2] - 0.1, b[3] - 0.1, 0.05, al('#2a2418', 0.35 * (1 - z / 6)))); OP(c, a, () => { const g = 0.04, h = 0.17; IB(c, q, b[0] + g, b[1] + g, z, b[2] - g * 2, b[3] - g * 2, h, b[4], mx(b[4], '#3a2f20', 0.32), mx(b[4], '#3a2f20', 0.17)); IT(c, q, z + h, () => { CH[i].forEach((k) => P(c, k.p, k.k)); c.beginPath(); c.rect(b[0] + g, b[1] + g, b[2] - g * 2, b[3] - g * 2); c.clip(); const sw = fr(t * 2) * 14 - 4; P(c, [[sw, 0], [sw + 0.8, 0], [sw - 2.2, 6], [sw - 3, 6]], al('#ffffff', 0.22)); }); }); }); GR(c, 0.05);
};

export const U0089TerrazzoLaying: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, (t + 0.66) % 1);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
