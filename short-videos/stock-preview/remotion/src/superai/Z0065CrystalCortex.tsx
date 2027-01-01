import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Otak hablur berfaset bercahaya: cahaya beralih antara faset. Teknik: low-poly. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const X3 = (p: number[], a: number, b = 0) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };
const ro = mulberry32(71), BP: number[][] = []; const inC = (x: number, y: number) => { const a = Math.hypot((x + 10) / 400, (y + 40) / (y > -40 ? 215 : 300)) < 1, b = Math.hypot((x - 235) / 150, (y - 170) / 95) < 1; return a || b; }; for (let i = 0; i < 60; i++) { const a = (i / 60) * TAU; let r = 20; while (inC(Math.cos(a) * r, Math.sin(a) * r)) r += 3; if (i % 2 === 0) BP.push([Math.cos(a) * r, Math.sin(a) * r]); } const NB = BP.length; for (let i = 0; i < 900 && BP.length < 120; i++) { const x = (ro() - 0.5) * 820, y = (ro() - 0.5) * 660; if (inC(x * 1.05, y * 1.05) && BP.every((p) => Math.hypot(p[0] - x, p[1] - y) > 56)) BP.push([x, y]); }
const TRI: number[][] = []; for (let i = 0; i < BP.length; i++) for (let j = i + 1; j < BP.length; j++) for (let k = j + 1; k < BP.length; k++) { const [a, b, d] = [BP[i], BP[j], BP[k]], D = 2 * (a[0] * (b[1] - d[1]) + b[0] * (d[1] - a[1]) + d[0] * (a[1] - b[1])); if (Math.abs(D) < 1) continue; const s = (p: number[]) => p[0] ** 2 + p[1] ** 2, ux = (s(a) * (b[1] - d[1]) + s(b) * (d[1] - a[1]) + s(d) * (a[1] - b[1])) / D, uy = (s(a) * (d[0] - b[0]) + s(b) * (a[0] - d[0]) + s(d) * (b[0] - a[0])) / D, r = Math.hypot(a[0] - ux, a[1] - uy); if (r > 260) continue; if (BP.every((p, m) => m === i || m === j || m === k || Math.hypot(p[0] - ux, p[1] - uy) >= r - 1e-6) && inC((a[0] + b[0] + d[0]) / 3, (a[1] + b[1] + d[1]) / 3)) TRI.push([i, j, k]); } void NB;
const ZP = BP.map((p, i) => 150 * Math.sqrt(Math.max(0, 1 - Math.hypot(p[0] / 430, p[1] / 320) ** 2)) + (ro() - 0.5) * 90 * (i < NB ? 0.2 : 1));

const draw = (c: Ctx, t: number) => {
  BG(c, '#070b22', '#0d1538', '#060a1c'); const X = 1270, Y = 540, rt = 0.26 * wave(t, 1), fy = 12 * wave(t, 1, 0.25); G(c, X, Y, 800, '#3a4fd8', 0.35); G(c, X, 960, 420, '#6a5cff', 0.25); E(c, X, 965, 300, 24, 0, '#8fa8ff22');
  const pj = BP.map((p, i) => { const q = X3([p[0], p[1], ZP[i]], rt); return [X + q[0], Y + fy + q[1], q[2]]; }); for (const tr of TRI) { const [a, b, d] = tr.map((i) => pj[i]), ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2]; let n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]; const l = Math.hypot(n[0], n[1], n[2]) || 1; n = n.map((v) => (v / l) * (n[2] < 0 ? -1 : 1)); const li = cl(-0.5 * n[0] - 0.6 * n[1] + 0.62 * n[2]), mx0 = BP[tr[0]][0] + BP[tr[1]][0] * 0.6, my = BP[tr[0]][1], h = (tr[0] * 7 + tr[1] * 13 + tr[2]) % 10 / 10, w = Math.pow(0.5 + 0.5 * Math.sin(mx0 * 0.007 + my * 0.009 - TAU * t * 2 + h * 1.2), 5); P(c, [a, b, d], M(M(M('#1a1f6a', '#6fb6ff', li), '#8f5cff', h * 0.55), '#f2fbff', w * 0.8), '#dff0ff66', 1.8); }
  for (let i = 0; i < pj.length; i += 3) { const g = Math.pow(os(t, 2, (i * 0.137) % 1), 8); if (g > 0.05) { G(c, pj[i][0], pj[i][1], 70 * g, '#e6f6ff', 0.9); C(c, pj[i][0], pj[i][1], 5 * g, '#ffffff'); } } for (let i = 0; i < 46; i++) { const u = fr(t + i * 0.618), a = i * 2.4, r = 460 + (i * 53) % 240; T(c, X + Math.cos(a) * r, Y + Math.sin(a) * r * 0.7 - 60 * u, u * 6, Math.sin(u * Math.PI) * (0.5 + (i % 4) * 0.25), () => P(c, [[0, -11], [8, 6], [-8, 6]], '#8fc0ffaa')); }
};

export const Z0065CrystalCortex: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
