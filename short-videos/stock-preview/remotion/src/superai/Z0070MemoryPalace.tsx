import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Istana kecil berbilik kenangan: bilik menyala bergilir, tangga bergerak. Teknik: isometrik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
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
const I = (x: number, y: number, z = 0) => [OX + (x - y) * 0.866, OY + (x + y) * 0.5 - z];
const B = (c: Ctx, x: number, y: number, z: number, w: number, d: number, h: number, k: Paint[]) => { P(c, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[1]); P(c, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], k[2]); P(c, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[0]); };
const OX = 1240, OY = 560;

const draw = (c: Ctx, t: number) => {
  BG(c, '#aecbe0', '#dbe6ea', '#fbe3d2'); for (let i = 0; i < 7; i++) { const x = fr(i / 7 + t) * 2500 - 290, y = 150 + (i * 149) % 800; E(c, x, y, 190, 22, 0, '#ffffff88'); E(c, x + 60, y - 18, 110, 20, 0, '#ffffff88'); } c.save(); c.translate(250, 205 + 16 * wave(t, 1)); c.scale(0.8, 0.8); const W1 = ['#fdf3e6', '#d7c7c9', '#b3a5b8'], FL = ['#e9c98f', '#c89f62', '#a67f4b'];
  for (let k = 0; k < 6; k++) { const s = 330 - k * 54; B(c, -s + 20 * k * 0.3, -s, -70 - k * 46, s * 2, s * 2, 48, k ? ['#8c7a8c', '#6f6078', '#574a63'] : ['#9fc28a', '#8c7a8c', '#6f6078']); }
  const room = (x: number, y: number, z: number, n: number, obj: (g: number, a: number, b: number, h: number) => void) => { const g = Math.pow(os(t, 1, n / 7), 2.4), s = 150, h = 136; B(c, x, y, z, s, s, 12, FL); P(c, [I(x, y, z + 12), I(x + s, y, z + 12), I(x + s, y, z + h), I(x, y, z + h)], M('#9d97b0', '#ffe2a0', g)); P(c, [I(x, y, z + 12), I(x, y + s, z + 12), I(x, y + s, z + h), I(x, y, z + h)], M('#837d9c', '#ffcf7a', g)); const m = I(x + s * 0.3, y, z + h * 0.5), am = A(13, (i) => { const a = Math.PI - (i / 12) * Math.PI; return I(x + 75 + Math.cos(a) * 30, y + 1, z + 66 + Math.sin(a) * 34); }); void m; P(c, [I(x + 45, y + 1, z + 24), ...am, I(x + 105, y + 1, z + 24)], M('#6f8fb8', '#fff6d8', g)); obj(g, x, y, z + 12); const e = I(x + 75, y + 75, z + 60); G(c, e[0], e[1], 170, '#ffe08a', 0.75 * g); B(c, x + s - 12, y + s - 12, z, 12, 12, h, W1); B(c, x + s - 12, y, z, 12, 12, h, W1); B(c, x, y + s - 12, z, 12, 12, h, W1); B(c, x - 5, y - 5, z + h, s + 10, s + 10, 14, W1); };
  const O = [(g: number, a: number, b: number, h: number) => { for (let i = 0; i < 5; i++) B(c, a + 22 + i * 19, b + 22, h, 15, 32, 46 + (i % 3) * 12, [['#f08a6a', '#c9604a', '#a84a3a'], ['#6fb6c8', '#4a8fa8', '#37748c'], ['#f2c14e', '#d09a2e', '#a87a1e']][i % 3]); void g; }, (g: number, a: number, b: number, h: number) => { const m = I(a + 70, b + 70, h + 40 + 8 * g); C(c, m[0], m[1], 32, RG(c, m[0] - 8, m[1] - 10, 44, '#ffffff', '#8fd0e8', '#3a7fa8')); E(c, m[0], m[1], 48, 13, 0.3, undefined, '#f2c14e', 6); }, (g: number, a: number, b: number, h: number) => { B(c, a + 50, b + 50, h, 42, 42, 20, ['#f08a6a', '#c9604a', '#a84a3a']); const m = I(a + 71, b + 71, h + 20); L(c, [m, [m[0], m[1] - 40]], '#4a8f5a', 6); for (let i = 0; i < 5; i++) E(c, m[0] + Math.cos(i * 1.26 + 0.1 * g) * 21, m[1] - 50 + Math.sin(i * 1.26) * 16, 16, 11, i, '#6fbf7a'); }, (g: number, a: number, b: number, h: number) => { for (let i = 0; i < 3; i++) B(c, a + 40 + i * 6, b + 40 + i * 6, h + i * 20 + 5 * g * i, 60 - i * 12, 60 - i * 12, 18, [['#f2c14e', '#d09a2e', '#a87a1e'], ['#f6a8b0', '#d97a88', '#b8606e'], ['#8fd0e8', '#5fa8c8', '#4488a8']][i]); }];
  room(-250, -250, -22, 0, O[0]); room(-60, -250, -22, 1, O[1]); room(-250, -60, -22, 2, O[2]); room(-250, -250, 130, 3, O[1]); room(130, -250, -22, 4, O[3]); room(-60, -60, -22, 5, O[3]);
  const sh = 16 * (0.5 + 0.5 * wave(t, 1)); for (let i = 0; i < 9; i++) B(c, 110 + sh, -60 + i * 27, -22, 74, 27, (9 - i) * 17, i % 2 ? W1 : ['#ffe9c8', '#dcb98f', '#b8946a']); room(-250, 130, -22, 6, O[0]); for (let i = 0; i < 6; i++) B(c, -60 + i * 26, 150, -22, 26, 70, (6 - i) * 17, i % 2 ? W1 : ['#ffe9c8', '#dcb98f', '#b8946a']);
  B(c, -236, -236, 280, 122, 122, 92, W1); { const a = [I(-246, -246, 372), I(-104, -246, 372), I(-104, -104, 372), I(-246, -104, 372)], p = I(-175, -175, 500); P(c, [a[3], a[2], p], '#d8735a'); P(c, [a[1], a[2], p], '#b8553f'); L(c, [p, [p[0], p[1] - 62]], '#6f6078', 5); P(c, [[p[0], p[1] - 62], [p[0] + 54 + 8 * wave(t, 3), p[1] - 48 + 6 * wave(t, 3, 0.2)], [p[0], p[1] - 32]], '#f2c14e'); } c.restore(); for (let i = 0; i < 18; i++) { const u = fr(t + i * 0.618), q = I(-250 + (i * 83) % 500, -250 + (i * 131) % 500, 60 + u * 420); C(c, q[0], q[1], 5 * Math.sin(u * Math.PI), '#fff3c0'); }
};

export const Z0070MemoryPalace: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
