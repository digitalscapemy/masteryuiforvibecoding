import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gelung cecair beredar sendiri: cecair panas naik, sejuk turun. Teknik: infografik paip. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const DP = (p: number[][], u: number) => { const d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let s = Math.min(1, Math.max(0, u)) * d.reduce((a, b) => a + b, 0); for (let i = 0; i < d.length; i++) { if (s <= d[i] || i === d.length - 1) { const k = d[i] ? Math.min(1, s / d[i]) : 0; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k, Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0])]; } s -= d[i]; } return [p[0][0], p[0][1], 0]; };

const draw = (c: Ctx, t: number) => {
  BG(c, '#f9f1de', '#f2e5c8'); const K = '#33404f'; for (let i = 0; i < 24; i++) for (let j = 0; j < 14; j++) C(c, i * 84 + 20, j * 84 + 20, 3, '#d8c8a466'); const lp = [[760, 830], [1010, 830], [1060, 780], [1060, 310], [1010, 260], [330, 260], [280, 310], [280, 780], [330, 830], [760, 830]]; const kc = (u: number) => u < 0.34 ? M('#f08a3a', '#e8483a', cl(u / 0.16)) : u < 0.58 ? M('#e8483a', '#3f8fe0', sm((u - 0.34) / 0.24)) : u < 0.86 ? '#3f8fe0' : M('#3f8fe0', '#f08a3a', sm((u - 0.86) / 0.14)); L(c, lp, K, 74); L(c, lp, '#ffffff', 60); for (let i = 0; i < 90; i++) { const a = DP(lp, i / 90), b = DP(lp, Math.min(0.9999, (i + 1.15) / 90)); L(c, [a, b], kc(i / 90), 46); } L(c, lp.map(([x, y]) => [x, y]), '#ffffff00', 1); for (let i = 0; i < 26; i++) { const u = fr(i / 26 + t * 2 / 1), m = DP(lp, u); T(c, m[0], m[1], m[2], 1, () => L(c, [[-10, -11], [6, 0], [-10, 11]], '#ffffffdd', 7)); } for (let i = 0; i < 30; i++) { const u = fr(i * 0.618 + t * 3), m = DP(lp, u); if (u < 0.5) C(c, m[0] - Math.sin(m[2]) * (((i * 7) % 24) - 12), m[1] + Math.cos(m[2]) * (((i * 7) % 24) - 12), (3 + (i % 3) * 1.6) * Math.sin(u * TAU), undefined, '#ffffff', 2.5); } for (let i = 0; i < 9; i++) { const x = 420 + i * 62; R(c, x, 168, 34, 184, 8, '#ffffff', K, 6); const g = Math.pow(os(t, 2, i / 9), 2); R(c, x + 9, 180, 16, 160, 4, M('#f0a090', '#9fd0f4', i / 8)); void g; } R(c, 400, 148, 570, 26, 8, '#8fa4b8', K, 6); R(c, 400, 346, 570, 26, 8, '#8fa4b8', K, 6); for (let i = 0; i < 9; i++) { const u = fr(t * 2 + i * 0.37), x = 436 + i * 62; L(c, A(9, (q) => [x + 7 * Math.sin(q * 0.9 + u * 6), 128 - u * 62 - q * 6]), `rgba(232,110,80,${0.8 * Math.sin(u * Math.PI)})`, 7); } R(c, 430, 600 + 120, 460, 220, 20, '#ffffff', K, 8); R(c, 450, 740, 420, 180, 12, '#3f5068'); for (let j = 0; j < 3; j++) { R(c, 466, 754 + j * 54, 388, 44, 6, '#56698a', K, 4); for (let i = 0; i < 9; i++) R(c, 480 + i * 26, 766 + j * 54, 15, 20, 3, '#3f5068'); for (let i = 0; i < 4; i++) C(c, 740 + i * 28, 776 + j * 54, 8, M('#33404f', ['#7affa0', '#ffd24a'][i % 2], Math.pow(os(t, 3, fr(i * 0.3 + j * 0.41)), 2))); } const ht = 0.5 + 0.5 * wave(t, 2); G(c, 660, 830, 330, '#ff8a4a', 0.2 + 0.16 * ht); for (const [x, y, k, u] of [[1170, 540, '#e8483a', 1], [170, 540, '#3f8fe0', -1]] as const) { T(c, x, y + 9 * u * -wave(t, 2), u > 0 ? -Math.PI / 2 : Math.PI / 2, 1, () => P(c, [[-70, -20], [14, -20], [14, -46], [76, 0], [14, 46], [14, 20], [-70, 20]], k, K, 7)); } for (const [x, y, hot] of [[1060, 540, 1], [280, 540, 0]]) { C(c, x, y, 50, '#ffffff', K, 7); R(c, x - 8, y - 30, 16, 42, 8, '#eef1f4', K, 4); const h = hot ? 30 + 3 * wave(t, 3) : 12 + 2 * wave(t, 3); R(c, x - 3, y + 14 - h, 6, h, 3, hot ? '#e8483a' : '#3f8fe0'); C(c, x, y + 20, 13, hot ? '#e8483a' : '#3f8fe0', K, 4); } GR(c, 0.06);
};

export const Z0188ThermosiphonLoop: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
