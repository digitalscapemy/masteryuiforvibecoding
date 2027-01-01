import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pasir pantai mengalir jadi kiub silikon: butir jatuh membina bongkah. Teknik: canvas zarah. */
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
const rH = mulberry32(25), GRN = A(2100, () => ({x: rH() * 1700 - 200, p: rH(), f: Math.floor(rH() * 3), u: rH() * 2 - 1, v: rH() * 2 - 1, s: 1.4 + rH() * 2.6, k: rH(), c: rH()})), dn1 = (x: number) => 800 - 110 * Math.exp(-(((x - 560) / 420) ** 2)) + 24 * Math.sin(x * 0.006);

const draw = (c: Ctx, t: number) => {
  BG(c, '#3f7fc0', '#8fc0e0', '#f6e6cc', '#f0c890'); C(c, 1560, 300, 70, '#fffbe8'); G(c, 1560, 300, 320, '#fff3c8', 0.6); const du = (y: number, a: number, f: number, s: number, k: string, k2: string) => { const p = A(60, (i) => [i * 34 - 20, y - a * Math.pow(0.5 + 0.5 * Math.sin(i * f + s), 1.6)]); P(c, [[-20, H + 20], ...p, [W + 80, H + 20]], LG(c, 0, y - a, 0, H, k, k2)); L(c, p, '#fff3d8aa', 3); }; du(800, 130, 0.13, 2, '#f2cf96', '#d8a866'); du(870, 120, 0.1, 4.2, '#eabf7c', '#c98f4e'); const fp = A(60, (i) => [i * 34 - 20, dn1(i * 34 - 20) + 90]); P(c, [[-20, H + 20], ...fp, [W + 80, H + 20]], LG(c, 0, 760, 0, H, '#f0c482', '#b87c40')); for (let j = 0; j < 9; j++) L(c, fp.map((p) => [p[0], p[1] + 22 + j * 26 + 7 * Math.sin(p[0] * 0.02 + j)]), '#a86c3433', 4);
  const X = 620, Y = 400, by = 12 * wave(t, 1), ry = TAU * t + 0.6, rx = 0.5, S0 = 138; E(c, X + 60, 880, 260, 26, 0, '#7a4a1c55'); const V = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]].map((v) => X3(v.map((q) => q * S0), ry, rx)), FC = [[0, 1, 2, 3, 0, 0, -1], [5, 4, 7, 6, 0, 0, 1], [4, 0, 3, 7, -1, 0, 0], [1, 5, 6, 2, 1, 0, 0], [4, 5, 1, 0, 0, -1, 0], [3, 2, 6, 7, 0, 1, 0]];
  const pts1 = GRN.map((g) => { const u = fr(t * (g.f ? 1 : 2) + g.p), sx = g.x, sy = dn1(sx) + 96, q = X3([[g.u, g.v, 1], [g.u, 1, g.v], [1, g.u, g.v], [-1, g.u, g.v], [g.u, -1, g.v], [g.u, g.v, -1]][Math.floor(g.k * 6)].map((z) => z * S0 * 1.02), ry, rx), e = sm(u * 1.15), sw = Math.sin(e * Math.PI), x = mx(sx, X + q[0], Math.pow(e, 1.7)) + sw * 90 * Math.sin(u * 9 + g.p * TAU), y = mx(sy, Y + by + q[1], e) + sw * 30 * Math.cos(u * 8 + g.c * 9); return {x, y, z: q[2], e, a: Math.min(1, u * 10) * Math.min(1, (1 - u) * 12), s: g.s, c: g.c}; }); for (const g of pts1) if (!(g.e > 0.93 && g.z > 0)) { c.fillStyle = M(M('#e0a860', '#fff0cc', g.c), '#dfeaf6', g.e * 1.1 - 0.3); const s = g.s * g.a; c.fillRect(g.x - s, g.y - s, s * 2, s * 2); }
  FC.map((f) => ({f, n: X3([f[4], f[5], f[6]], ry, rx)})).filter((q) => q.n[2] > 0).forEach(({f, n}) => { const p = f.slice(0, 4).map((i) => [X + V[i][0], Y + by + V[i][1]]), l = cl(0.25 - 0.5 * n[1] + 0.35 * n[0] + 0.3 * n[2]); P(c, p, LG(c, p[0][0], p[0][1], p[2][0], p[2][1], M('#3f5a7c', '#ffffff', l), M('#22344e', '#b8cfe6', l)), '#f4faff', 4); const at = (a: number, b: number) => [0, 1].map((m) => mx(mx(p[0][m], p[1][m], a), mx(p[3][m], p[2][m], a), b)); for (let i = 1; i < 6; i++) { const g = Math.pow(os(t, 4, i * 0.13 + f[0] * 0.1), 3); L(c, [at(i / 6, 0.08), at(i / 6, 0.3 + (i % 3) * 0.16), at((i + 1) / 7, 0.5 + (i % 2) * 0.2), at((i + 1) / 7, 0.92)], M('#5a84b0', '#8ff0ff', g), 3.5); } }); for (const g of pts1) if (g.e > 0.93 && g.z > 0) { c.fillStyle = '#eef6ff'; const s = g.s * g.a; c.fillRect(g.x - s, g.y - s, s * 2, s * 2); } GR(c, 0.06);
};

export const Z0107SandToSilicon: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
