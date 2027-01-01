import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Gelang pemecut zarah di bawah ladang: denyut berkeliling gelang. Teknik: landskap udara. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const S = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { const n = p.length, m = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.beginPath(); c.moveTo(m(0)[0], m(0)[1]); for (let i = 1; i <= n; i++) { const q = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], q[0], q[1]); } c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#3a3560', '#e08a5a', '#f4b878'); G(c, 1400, 320, 620, '#ffd8a0', 0.6); S(c, [[-300, 330], [200, 270], [600, 312], [1000, 262], [1500, 306], [2200, 262], [2200, 700], [-300, 700]], '#7a6a80'); S(c, [[-300, 372], [300, 330], [900, 362], [1400, 322], [2200, 360], [2200, 700], [-300, 700]], '#5f6a68'); c.fillStyle = LG(c, 0, 350, 0, H, '#6a8060', '#3f6048', '#234434'); c.fillRect(0, 372, W, 800); const g3 = (x: number, z: number) => [960 + (x * 900) / z, 330 + 620 / z]; for (let j = 0; j < 9; j++) for (let i = -9; i < 9; i++) { const z0 = 0.8 * Math.pow(1.34, j), z1 = z0 * 1.34, x0 = i * 0.55 + (j % 2) * 0.2, k = ['#5c8a52', '#7a9a54', '#4a7a50', '#9a9a5a', '#3f6e4a', '#86824e'][(i * 5 + j * 7 + 70) % 6]; const p = [g3(x0, z0), g3(x0 + 0.53, z0), g3(x0 + 0.53, z1 * 0.985), g3(x0, z1 * 0.985)]; if (p[2][0] < -50 || p[3][0] > W + 50) continue; P(c, p, M(k, '#7a7468', cl(j / 11)) + 'cc'); for (let m = 1; m < 5; m++) L(c, [g3(x0 + m * 0.106, z0), g3(x0 + m * 0.106, z1)], '#2a443422', 3); } const X = 960, Y = 690, rx = 720, ry = 232, pt = (a: number, s = 1) => [X + Math.cos(a) * rx * s, Y + Math.sin(a) * ry * s + (Math.sin(a) > 0 ? 0 : 0)]; for (const [w, a] of [[90, 0.07], [56, 0.12], [30, 0.25]]) E(c, X, Y, rx, ry, 0, undefined, `rgba(150,220,255,${a})`, w); E(c, X, Y, rx, ry, 0, undefined, '#1f3a44', 17); E(c, X, Y, rx, ry, 0, undefined, '#a8e4ff', 6); for (const d of [-1, 1]) for (let k = 0; k < 3; k++) for (let j = 0; j < 26; j++) { const a = d * (TAU * t * 3 + (k * TAU) / 3) - d * j * 0.013 + (d > 0 ? 0 : 0.6), q = pt(a), e = 1 - j / 26; C(c, q[0], q[1], 9 * e + 1, `rgba(${d > 0 ? '255,255,255' : '255,200,120'},${e * 0.85})`); if (j === 0) G(c, q[0], q[1], 80, d > 0 ? '#c8f0ff' : '#ffc87a', 0.9); } const hs = (a: number, s: number, ph: number) => { const [x, y] = pt(a), g = Math.pow(os(t, 3, ph), 3); G(c, x, y, 150 * s, '#c8f0ff', 0.25 + 0.5 * g); R(c, x - 42 * s, y - 42 * s, 84 * s, 44 * s, 4, '#e6e9ec', '#3a4a50', 3); P(c, [[x - 50 * s, y - 40 * s], [x + 50 * s, y - 40 * s], [x + 30 * s, y - 66 * s], [x - 30 * s, y - 66 * s]], '#8fa4b0', '#3a4a50', 3); for (let i = 0; i < 3; i++) R(c, x - 30 * s + i * 22 * s, y - 28 * s, 14 * s, 16 * s, 2, M('#5a7a8a', '#ffe9a8', 0.5 + 0.5 * g)); }; for (const [a, s, p] of [[-2.5, 0.7, 0.1], [-0.7, 0.7, 0.4], [0.35, 1, 0.7], [2.1, 1.15, 0.2]]) hs(a, s, p); for (const [x, y, s] of [[300, 480, 0.6], [360, 496, 0.7], [1560, 470, 0.6], [1640, 486, 0.66], [820, 640, 0.9], [900, 664, 1], [1000, 648, 0.9], [1130, 700, 1]]) { R(c, x - 20 * s, y - 24 * s, 40 * s, 26 * s, 1, '#e9dcc4'); P(c, [[x - 26 * s, y - 22 * s], [x + 26 * s, y - 22 * s], [x, y - 44 * s]], '#a8503a'); R(c, x - 6 * s, y - 16 * s, 11 * s, 11 * s, 1, M('#c8a860', '#fff0b0', os(t, 1, fr(x * 0.01)))); } for (let i = 0; i < 26; i++) { const x = (i * 311) % W, z = fr(i * 0.37), y = 440 + z * 600, s = 0.4 + z * 1.1, rr = ((x - X) / rx) ** 2 + ((y - Y) / ry) ** 2; if (Math.abs(rr - 1) < 0.25) continue; C(c, x, y - 20 * s, 22 * s, '#2f5440'); C(c, x - 6 * s, y - 26 * s, 13 * s, '#4a7454'); } GR(c, 0.09);
};

export const Z0193AcceleratorRing: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
