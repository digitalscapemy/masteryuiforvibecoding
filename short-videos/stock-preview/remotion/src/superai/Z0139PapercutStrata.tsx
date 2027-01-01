import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lapisan logam cip sebagai lurah kertas: cahaya turun melalui via. Teknik: papercut. */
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
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const LYR = A(7, (k) => { const r = mulberry32(k * 17 + 5), o: number[][][] = []; for (const s of [-1, 1]) { const p: number[][] = []; let y = -60; const b = 940 - k * 118; let x = b; while (y < H + 80) { const l = 50 + r() * 120; p.push([x, y], [x, y + l]); y += l; const nx = Math.max(b - 92, Math.min(b + 78, x + (r() < 0.5 ? -1 : 1) * (38 + r() * 64))), d = Math.abs(nx - x); p.push([nx, y + d]); y += d; x = nx; } o.push(p.map((q) => [960 + s * q[0], q[1]])); } return o; });

const draw = (c: Ctx, t: number) => {
  const K = ['#f7e6ee', '#e3cdec', '#c3a9e0', '#8f9fdc', '#5fb0b8', '#3f8a94', '#2c5f74']; BG(c, '#fff1c8', '#ffd9a0'); const pr = (k: number) => 16 * wave(t, 1, k * 0.06) * (1 - k / 9); G(c, 960, 540 + 40 * wave(t, 1), 520, '#ffffff', 0.9); for (let i = 0; i < 26; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618); C(c, 800 + (i * 97) % 320 + 20 * Math.sin(u * 7 + i), 1120 - u * 1160, (4 + (i % 4) * 3) * Math.sin(u * Math.PI), i % 2 ? '#ffffff' : '#ff9a7a'); }
  for (let k = 6; k >= 0; k--) { const L1 = LYR[k]; L1.forEach((p, s) => { const d = s ? 1 : -1, ox = pr(k) * d, q = p.map((z) => [z[0] + ox, z[1]]), ed = [...q, [d > 0 ? W + 80 : -80, H + 80], [d > 0 ? W + 80 : -80, -80]]; for (let m = 3; m > 0; m--) P(c, ed.map((z) => [z[0] - d * m * 7, z[1] + m * 7]), '#1f1a4016'); P(c, ed, K[k]); L(c, q, M(K[k], '#ffffff', 0.55), 4); c.save(); c.beginPath(); ed.forEach((z) => c.lineTo(z[0], z[1])); c.closePath(); c.clip(); const r = mulberry32(k * 31 + s); for (let i = 0; i < 7; i++) { const x = 960 + d * (980 - k * 118 + 30 + r() * 90) + ox, y = (i + r() * 0.6) * 160, g = Math.pow(os(t, 2, k * 0.1 + i * 0.14), 3); R(c, x - 17, y - 17, 34, 34, 6, M(K[Math.min(6, k + 1)], '#1f1a40', 0.25)); R(c, x - 13, y - 10, 30, 27, 5, M(K[Math.min(6, k + 1)], '#fff3c0', g)); if (g > 0.3) G(c, x, y, 70, '#fff3c0', 0.6 * g); } c.restore(); }); } for (let i = 0; i < 3; i++) { c.fillStyle = LG(c, 0, 0, 0, H, '#ffffff33', '#ffffff00'); c.beginPath(); const a = 840 + i * 80 + 26 * wave(t, 1, i * 0.2); c.moveTo(a, -10); c.lineTo(a + 46, -10); c.lineTo(a + 90 - i * 30, H); c.lineTo(a - 50 - i * 30, H); c.fill(); } GR(c, 0.1);
};

export const Z0139PapercutStrata: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
