import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sel piramid korteks gaya lukisan sains lama: denyut dakwat menuruni akson. Teknik: dakwat. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const DP = (p: number[][], u: number) => { const d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let s = Math.min(1, Math.max(0, u)) * d.reduce((a, b) => a + b, 0); for (let i = 0; i < d.length; i++) { if (s <= d[i] || i === d.length - 1) { const k = d[i] ? Math.min(1, s / d[i]) : 0; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k, Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0])]; } s -= d[i]; } return [p[0][0], p[0][1], 0]; };
type Dn = {p: number[][]; w: number; d: number}; const DN: Dn[] = (() => { const r = mulberry32(41), o: Dn[] = []; const go = (x: number, y: number, a: number, l: number, w: number, d: number, n: number, sp: number) => { const p = [[x, y]]; for (let i = 0; i < 8; i++) { a += (r() - 0.5) * 0.22; x += (Math.cos(a) * l) / 8; y += (Math.sin(a) * l) / 8; p.push([x, y]); } o.push({p, w, d}); if (n) { const k = r() < 0.2 ? 3 : 2; for (let i = 0; i < k; i++) go(x, y, a + (i - (k - 1) / 2) * sp * (0.8 + r() * 0.5), l * (0.68 + r() * 0.3), w * 0.64, d + l, n - 1, sp); } }; go(1180, 560, -1.57, 165, 19, 0, 5, 0.62); for (const [y, a] of [[500, -0.35], [470, -2.8], [420, -0.5], [400, -2.55]]) go(1180, y, a, 116, 6, 150, 3, 0.6); for (const a of [0.15, 0.6, 2.5, 3, 1.1, 2.05]) go(1180 + Math.cos(a) * 60, 655 + Math.sin(a) * 34, a, 104, 10, 0, 3, 0.66); return o; })();
const AX = A(40, (i) => [1180 + Math.sin(i * 0.3) * 13 - i * 1.2, 700 + i * 9.6]);

const draw = (c: Ctx, t: number) => {
  BG(c, '#ead8b3', '#dcc598'); G(c, 800, 420, 1100, '#f8ecd0', 0.9); for (let i = 0; i < 26; i++) G(c, (i * 733) % W, (i * 419) % H, 60 + (i * 47) % 160, '#a97c3c', 0.07); for (let i = 0; i < 6; i++) L(c, [[0, 120 + i * 180], [W, 126 + i * 180]], '#b8965a1e', 3);
  const K = '#2a1a10'; DN.forEach((d, i) => { const sw = d.p.map((q) => [q[0] + 3 * wave(t, 1, q[1] / 500) * (d.d / 400), q[1] + 2 * wave(t, 1, q[0] / 500 + 0.3) * (d.d / 400)]); L(c, sw.map((q) => [q[0] + 1.5, q[1] + 1]), '#6a4a2a55', d.w + 3); L(c, sw, K, Math.max(1.5, d.w)); if (d.w < 11) for (let j = 1; j < 8; j++) for (const s of [-1, 1]) { const a = sw[j], b = sw[j + 1] ?? a, h = Math.atan2(b[1] - a[1], b[0] - a[0]) + s * 1.4, l = 7 + ((i + j) % 3) * 2; L(c, [a, [a[0] + Math.cos(h) * l, a[1] + Math.sin(h) * l]], K, 1.6); C(c, a[0] + Math.cos(h) * l, a[1] + Math.sin(h) * l, 2, K); } });
  L(c, AX, K, 6); for (const [i, d] of [[14, 1], [22, -1], [29, 1]]) { const a = AX[i]; L(c, A(12, (j) => [a[0] + d * j * 17, a[1] + j * 9 + Math.sin(j * 0.8) * 7]), K, 3); } Q(c, 'M1180 500C1196 560 1236 620 1262 668C1236 690 1206 690 1190 712L1172 712C1156 690 1124 690 1098 668C1124 620 1164 560 1180 500Z', K); C(c, 1180, 642, 24, '#ead8b3'); C(c, 1180, 642, 10, K);
  const pu = os(t, 2); C(c, 1180, 642, 24 + 26 * pu, undefined, `rgba(160,50,30,${0.7 * (1 - pu)})`, 4); for (let k = 0; k < 4; k++) { const u = fr(t * 2 + k / 4), m = DP(AX, u); C(c, m[0], m[1], 11 * Math.sin(u * Math.PI), '#a8321e'); C(c, m[0], m[1], 22 * Math.sin(u * Math.PI), undefined, '#a8321e88', 3); } DN.forEach((d, i) => { if (i % 2) return; const u = fr(t * 2 + 0.9 - d.d / 700), v = u * 3; if (v < 1) { const m = DP(d.p, 1 - v); C(c, m[0], m[1], (2.5 + d.w * 0.5) * Math.sin(v * Math.PI), '#a8321e'); } });
  for (let i = 0; i < 110; i++) L(c, [[1240 + (i % 22) * 9, 700 + Math.floor(i / 22) * 16 + (i % 22) * 2], [1246 + (i % 22) * 9, 709 + Math.floor(i / 22) * 16 + (i % 22) * 2]], '#2a1a1022', 2); R(c, 46, 46, W - 92, H - 92, 0, undefined, '#2a1a1077', 3); GR(c, 0.14);
};

export const Z0056PyramidInk: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
