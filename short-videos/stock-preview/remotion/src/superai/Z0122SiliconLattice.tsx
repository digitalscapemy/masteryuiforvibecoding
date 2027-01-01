import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Kekisi hablur silikon bola dan batang: kekisi berputar. Teknik: model molekul. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const X3 = (p: number[], a: number, b = 0) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };
const AT = (() => { const o: number[][] = [], B0 = [[0, 0, 0], [0, 0.5, 0.5], [0.5, 0, 0.5], [0.5, 0.5, 0], [0.25, 0.25, 0.25], [0.25, 0.75, 0.75], [0.75, 0.25, 0.75], [0.75, 0.75, 0.25]]; for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) for (let z = 0; z < 3; z++) B0.forEach((b, i) => { const p = [x + b[0], y + b[1], z + b[2]]; if (p.every((q) => q <= 2.001)) o.push([p[0] - 1, p[1] - 1, p[2] - 1, i < 4 ? 0 : 1]); }); return o; })(), BD = (() => { const o: number[][] = []; for (let i = 0; i < AT.length; i++) for (let j = i + 1; j < AT.length; j++) if (Math.abs(Math.hypot(AT[i][0] - AT[j][0], AT[i][1] - AT[j][1], AT[i][2] - AT[j][2]) - 0.433) < 0.01) o.push([i, j]); return o; })();

const draw = (c: Ctx, t: number) => {
  BG(c, '#f5f8fc', '#e2eaf4', '#cfdae8'); G(c, 500, 200, 1000, '#ffffff', 0.9); const X = 1230, Y = 530; E(c, X, 985, 360, 36, 0, RG(c, X, 985, 360, '#8fa3bf66', '#8fa3bf00')); const ry = TAU * t, rx = 0.36 + 0.06 * wave(t, 1), P3 = AT.map((a) => { const q = X3([a[0] * 318, a[1] * 318, a[2] * 318], ry, rx), k = 1900 / (1900 - q[2]); return [X + q[0] * k, Y + q[1] * k, q[2], k, a[3], a[0] + a[1] + a[2]]; }); const it: {z: number; f: () => void}[] = [], hasB = new Set(BD.flat()); for (const [i, j] of BD) { const a = P3[i], b = P3[j], d = cl((a[2] + b[2]) / 1100 + 0.5), g = Math.pow(0.5 + 0.5 * Math.cos(TAU * (t * 2 - Math.hypot(...AT[i].slice(0, 3)) / 1.6)), 8); it.push({z: (a[2] + b[2]) / 2 - 20, f: () => { L(c, [a, b], M('#b9c8dc', '#5a7396', d), 15 * a[3]); L(c, [[a[0] - 2, a[1] - 3], [b[0] - 2, b[1] - 3]], M(M('#dfe8f2', '#c9dcf4', d), '#3fb0ff', g), 6 * a[3]); }}); } for (const p of P3.filter((_, i) => hasB.has(i))) { const d = cl(p[2] / 1000 + 0.5), r = (p[4] ? 33 : 38) * p[3]; it.push({z: p[2], f: () => C(c, p[0], p[1], r, RG(c, p[0] - r * 0.35, p[1] - r * 0.4, r * 1.5, '#ffffff', M(M('#c9d8ea', p[4] ? '#f4f8fc' : '#4f8fe0', p[4] ? 1 : d), '#ffffff', 0.05), M(p[4] ? '#b8c8dc' : '#9fbce0', p[4] ? '#8fa6c4' : '#1f4f9a', d)))}); } it.sort((a, b) => a.z - b.z).forEach((q) => q.f());
};

export const Z0122SiliconLattice: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
