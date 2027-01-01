import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dunia voxel dalam balang kaca: blok tanah, pokok dan air naik turun. Teknik: voxel. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const I = (x: number, y: number, z = 0) => [OX + (x - y) * 0.866, OY + (x + y) * 0.5 - z];
const B = (c: Ctx, x: number, y: number, z: number, w: number, d: number, h: number, k: Paint[]) => { P(c, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[1]); P(c, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], k[2]); P(c, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[0]); };
const OX = 700, OY = 620, GZ = 13, UN = 36, hgt = A(GZ, (x) => A(GZ, (y) => { const d = Math.hypot(x - 6, y - 6); if (d > 6.3) return -1; const h = 2.2 + 2.2 * Math.sin(x * 0.7 + 0.6) * Math.cos(y * 0.55) + (x < 5 && y < 6 ? 2.3 : 0); return Math.max(0, Math.round(h)); }));
const TREE = [[3, 9], [9, 3], [10, 8], [7, 10], [2, 5]];

const draw = (c: Ctx, t: number) => {
  BG(c, '#f6e3c8', '#ecc9a4'); R(c, 0, 880, W, 220, 0, LG(c, 0, 880, 0, H, '#b87a4b', '#8d5733')); for (let i = 0; i < 4; i++) L(c, [[0, 920 + i * 46], [W, 920 + i * 46]], '#7a482a55', 4); G(c, 400, 200, 900, '#fff8e6', 0.8);
  E(c, 700, 950, 440, 72, 0, '#5d341c77'); const jar = 'M430 190C400 230 300 290 300 420V800C300 900 380 950 700 950C1020 950 1100 900 1100 800V420C1100 290 1000 230 970 190Z'; Q(c, jar, '#ffffff33'); E(c, 700, 860, 372, 76, 0, '#5b4634'); E(c, 700, 842, 372, 76, 0, '#7b6048');
  const g = (x: number, y: number) => sm(os(t, 1) * 2.3 - (Math.hypot(x - 6, y - 6) / 6.3) * 0.9 - 0.12), P0 = (x: number, y: number) => [(x - 6.5) * UN, (y - 6.5) * UN];
  c.save(); c.translate(0, 110);
  for (let s = 0; s < GZ * 2; s++) for (let x = 0; x < GZ; x++) { const y = s - x; if (y < 0 || y >= GZ || hgt[x][y] < 0) continue; const u = g(x, y), h = hgt[x][y], [a, b] = P0(x, y), water = h === 0 || (x === 4 && y > 3), top = Math.max(0.35, (water && h > 0 ? h - 0.35 : h === 0 ? 0.6 : h + 0.5)) * UN * 0.72 * u + 6; const wv = water ? 4 * wave(t, 2, (x + y) / 9) : 0, k = water ? ['#7fd6f2', '#3fa3d8', '#2b82bd'] : h > 4 ? ['#f4f6f0', '#c9cdc4', '#a7aca4'] : h > 2 ? ['#9ecf6a', '#8a6a48', '#6f5338'] : ['#7fbf5a', '#9b7650', '#7d5d3e']; B(c, a, b, 0, UN, UN, top + wv, k);
    if (!water) { B(c, a, b, top - 9 * u, UN, UN, 9 * u, h > 4 ? k : ['#8fd066', '#6aae49', '#4f8f3a']); } else if (h > 0) for (let q = 0; q < 3; q++) { const z = fr(q / 3 - t * 3) * top, m = I(a + 8 + q * 9, b + UN, z); L(c, [m, [m[0], m[1] + 16]], '#e9fbffcc', 4); }
    const tr = TREE.findIndex((w) => w[0] === x && w[1] === y); if (tr >= 0 && !water) { const q = sm(u * 2 - 1); if (q > 0.02) { const z = top; B(c, a + 12, b + 12, z, 12, 12, 40 * q, ['#8a5a36', '#744728', '#5d381f']); for (let m = 0; m < 3; m++) { const w = (54 - m * 15) * q; B(c, a + 18 - w / 2, b + 18 - w / 2, z + (34 + m * 24) * q, w, w, 25 * q, tr % 2 ? ['#ff9f7a', '#e2735a', '#c25545'] : ['#5fb56a', '#3d9152', '#2c7242']); } } } }
  for (let i = 0; i < 3; i++) { const a = TAU * (t + i / 3), m = I(Math.cos(a) * 150, Math.sin(a) * 150, 330 + i * 24); for (const [dx, w] of [[0, 90], [30, 54], [-34, 50]] as const) R(c, m[0] + dx - w / 2, m[1] - (dx ? 0 : 16), w, 26, 4, '#ffffffdd'); }
  c.restore(); Q(c, jar, LG(c, 300, 0, 1100, 0, '#ffffff66', '#ffffff08', '#ffffff00', '#ffffff3a'), '#ffffffcc', 7); Q(c, 'M345 440C345 360 400 310 440 280', undefined, '#ffffffdd', 16); Q(c, 'M340 500V720', undefined, '#ffffffaa', 16); R(c, 410, 120, 580, 82, 22, LG(c, 410, 0, 990, 0, '#c98d5a', '#e9b986', '#a86d3f'), '#7d4d2b', 4); for (let i = 0; i < 18; i++) C(c, 440 + (i * 97) % 520, 138 + (i * 31) % 48, 5, '#9a623888'); GR(c, 0.05);
};

export const Z0034TerrariumBuild: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
