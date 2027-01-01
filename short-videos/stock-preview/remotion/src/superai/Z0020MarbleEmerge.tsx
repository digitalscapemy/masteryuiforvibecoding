import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Ikosahedron muncul dari bongkah marmar: serpihan terangkat, bentuk berputar. Teknik: 3D faset. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const X3 = (p: number[], a: number, b = 0) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };
const F = (1 + Math.sqrt(5)) / 2, V0 = [[-1, F, 0], [1, F, 0], [-1, -F, 0], [1, -F, 0], [0, -1, F], [0, 1, F], [0, -1, -F], [0, 1, -F], [F, 0, -1], [F, 0, 1], [-F, 0, -1], [-F, 0, 1]], FC = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
const rb = mulberry32(17), SH = A(120, () => { const a = rb() * TAU, y = rb() * 2 - 1, s = Math.sqrt(1 - y * y); return {d: [Math.cos(a) * s, y, Math.sin(a) * s], s: 20 + rb() * 62, p: rb(), v: A(5, (i) => [Math.cos(i * 1.256) * (0.6 + rb() * 0.5), Math.sin(i * 1.256) * (0.6 + rb() * 0.5), rb() * 0.5 - 0.25])}; });

const draw = (c: Ctx, t: number) => {
  BG(c, '#d9d6d2', '#eeebe6', '#c9c3bb'); const X = 1270, Y = 500, o = sm(os(t) * 1.15 - 0.07); G(c, 800, 200, 1100, '#ffffff', 0.8);
  E(c, X + 20, 930, 430, 54, 0, '#6b625855'); P(c, [[X - 260, 850], [X + 260, 850], [X + 300, 950], [X - 300, 950]], LG(c, 0, 850, 0, 950, '#f6f4f0', '#b9b1a7')); E(c, X, 850, 260, 32, 0, '#fbfaf7', '#b9b1a7', 2);
  const items: {z: number; f: () => void}[] = [], ry = (TAU * t), LT = [-0.5, -0.65, 0.58];
  const sc = 158 + 10 * o, vs = V0.map((v) => X3(v.map((k) => k * sc * 0.72 * 1.15), ry, 0.35));
  for (const f of FC) { const p = f.map((i) => vs[i]), z = (p[0][2] + p[1][2] + p[2][2]) / 3; if (z < 0) continue; const m = [0, 1, 2].map((k) => (p[0][k] + p[1][k] + p[2][k]) / 3), q = Math.hypot(m[0], m[1], m[2]), l = cl((m[0] * LT[0] + m[1] * LT[1] + m[2] * LT[2]) / q); items.push({z: z, f: () => { P(c, p.map((v) => [X + v[0], Y + v[1]]), LG(c, X + p[0][0], Y + p[0][1], X + p[2][0], Y + p[2][1], M('#9a5f14', '#fff2c4', l), M('#7c4a0e', '#ffd877', l)), '#fff3cf', 2.5); }}); }
  SH.forEach((s, i) => { const d = s.d, mxx = Math.max(Math.abs(d[0]), Math.abs(d[1]), Math.abs(d[2])), rad = mx(mx(205, 205 / mxx, 0.55) , 330 + s.p * 260, sm(o * 1.5 - s.p * 0.5)), ps = X3([d[0] * rad, d[1] * rad, d[2] * rad], TAU * t, 0.3), sp = o * (s.p - 0.5) * 5, sz = s.s * mx(1.42, 0.72, o); items.push({z: ps[2] + (o < 0.05 ? 90 : 60), f: () => { const nn = X3(d, TAU * t, 0.3), l = cl(0.35 + 0.65 * (nn[0] * LT[0] + nn[1] * LT[1] + nn[2] * LT[2]) + 0.1 * Math.sin(i)); const pp = s.v.map((v) => { const w = X3([v[0] * sz * 1.25, v[1] * sz * 1.25, v[2] * sz], sp + i, sp); return [X + ps[0] + w[0], Y + ps[1] + w[1]]; }); P(c, pp, M('#8f8a85', '#ffffff', l), M('#7b756f', '#ffffff', l * 0.8), 2); L(c, [pp[0], [(pp[1][0] + pp[2][0]) / 2, (pp[1][1] + pp[2][1]) / 2], pp[3]], '#8d878166', 2); }}); });
  items.sort((a, b) => a.z - b.z).forEach((q) => q.f());
  for (let i = 0; i < 60; i++) { const u = fr(t * 2 + i * 0.618), a = i * 2.4; C(c, X + Math.cos(a) * (150 + u * 260), Y + Math.sin(a) * 200 + u * u * 300, 3.5 * Math.sin(u * Math.PI) * o, '#ffffff'); } GR(c, 0.05);
};

export const Z0020MarbleEmerge: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
