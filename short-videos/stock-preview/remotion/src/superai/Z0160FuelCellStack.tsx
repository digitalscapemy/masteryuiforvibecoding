import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Timbunan sel bahan api terurai: plat renggang rapat, titisan air keluar. Teknik: exploded view. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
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
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const I = (x: number, y: number, z = 0) => [OX + (x - y) * 0.866, OY + (x + y) * 0.5 - z];
const B = (c: Ctx, x: number, y: number, z: number, w: number, d: number, h: number, k: Paint[]) => { P(c, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[1]); P(c, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], k[2]); P(c, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[0]); };
const OX = 800, OY = 600;

const draw = (c: Ctx, t: number) => {
  BG(c, '#eaf5ee', '#d2e8da', '#bddcc8'); G(c, 500, 200, 1000, '#ffffff', 0.8); const o = sm(os(t) * 1.25 - 0.1), N = 13, gp = mx(21, 65, o), x0 = (-gp * (N - 1)) / 2; P(c, [I(x0 - 130, -170, -210), I(-x0 + 130, -170, -210), I(-x0 + 130, 230, -210), I(x0 - 130, 230, -210)].map((p) => [p[0] + 30, p[1] + 20]), '#6fa08455'); for (const [y, z] of [[-130, -130], [-130, 170], [150, 170]]) { L(c, [I(x0 - 110, y, z), I(-x0 + 110, y, z)], '#8a98a2', 15); L(c, [I(x0 - 110, y, z + 4), I(-x0 + 110, y, z + 4)], '#eef3f6', 5); } const end = (x: number) => { B(c, x - 22, -170, -170, 44, 360, 380, ['#f4f7f9', '#b8c4cc', '#d3dce2']); for (const [y, z] of [[-130, -130], [-130, 170], [150, -130], [150, 170]]) { const p = I(x + 23, y, z); C(c, p[0], p[1], 15, '#6a7880', '#e6edf0', 4); } }; end(x0 - 62); for (let i = 0; i < N; i++) { const x = x0 + i * gp + 3 * wave(t, 2, i * 0.07) * o, ty = i % 3, K = ty === 0 ? ['#c9d3da', '#9aa8b2', '#b4c0c9'] : ty === 1 ? ['#6fe0a0', '#3fae72', '#54c888'] : ['#5f6c76', '#3f4a54', '#4f5b66'], th = ty === 1 ? 7 : 14; B(c, x - th / 2, -150, -150, th, 320, 340, K); const fx = x + th / 2, q = (y: number, z: number) => I(fx, y, z), vis = o; if (ty !== 1) { for (let j = 0; j < 9; j++) P(c, [q(-100, -96 + j * 26), q(120, -96 + j * 26), q(120, -84 + j * 26), q(-100, -84 + j * 26)], ty === 0 ? '#7f909c' : '#2c363f'); for (const [y, z] of [[-125, -125], [145, -125], [-125, 160], [145, 160]]) { const p = q(y, z); E(c, p[0], p[1], 10, 14, 0, ty === 0 ? '#3aa0e0' : '#2c363f', '#ffffff88', 2); } } else { const g = Math.pow(os(t, 2, -i / N), 2); P(c, [q(-110, -110), q(130, -110), q(130, 140), q(-110, 140)], M('#54c888', '#eafff2', g)); const p = q(10, 15); G(c, p[0], p[1], 190, '#a8ffcc', 0.45 * g * vis + 0.05); } if (i < N - 1 && o > 0.35) for (let k = 0; k < 3; k++) { const u = fr(t * 4 + k / 3 + i * 0.17), y = -80 + k * 90, z = -60 + ((i * 53 + k * 91) % 180), a = I(fx + u * (gp - 16), y, z); C(c, a[0], a[1], 8 * Math.sin(u * Math.PI) * sm((o - 0.35) * 3), ty === 0 ? '#7fd0ff' : '#ffffff'); } } end(-x0 + 62); const pr = (x: number, y: number, z: number, d: number, k: string) => { const a = I(x, y, z), b = I(x + d * 130, y, z); L(c, [a, b], '#5a6870', 42); L(c, [a, b], k, 30); L(c, [[a[0], a[1] - 9], [b[0], b[1] - 9]], '#ffffff99', 6); for (let i = 0; i < 4; i++) { const u = fr(i / 4 + t * 4), m = d < 0 ? [mx(b[0], a[0], u), mx(b[1], a[1], u)] : [mx(a[0], b[0], u), mx(a[1], b[1], u)]; C(c, m[0], m[1], 7, '#ffffff'); } }; pr(-x0 + 84, -90, 120, 1, '#8fd8ff'); pr(-x0 + 84, 110, -90, 1, '#6fc0f0'); const e = I(-x0 + 214, 110, -90); for (let i = 0; i < 4; i++) { const u = fr(t * 3 + i / 4); T(c, e[0] + 20, e[1] + 20 + u * u * 300, 0, Math.min(1, u * 5) * (u > 0.93 ? (1 - u) / 0.07 : 1), () => Q(c, 'M0 -26C8 -10 17 -2 17 9A17 17 0 0 1 -17 9C-17 -2 -8 -10 0 -26Z', '#3aa0e0', '#ffffff', 3)); } for (let k = 0; k < 2; k++) { const u = fr(t * 3 + k / 2); E(c, e[0] + 20, e[1] + 330, u * 90, u * 28, 0, undefined, `rgba(58,160,224,${1 - u})`, 5); } GR(c, 0.05);
};

export const Z0160FuelCellStack: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
