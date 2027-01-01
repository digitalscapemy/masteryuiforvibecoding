import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Jarum kuar menyentuh pad die: jarum turun serentak, pad menyala. Teknik: makro realistik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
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
  BG(c, '#3b2f5e', '#55427f', '#2a2147'); const X = 960, Y = 540, dn0 = os(t, 2, 0.15), pr = sm((dn0 - 0.5) * 3); for (let i = -2; i < 3; i++) for (let j = -2; j < 3; j++) { const x = X + i * 470, y = Y + j * 430; R(c, x - 222, y - 202, 444, 404, 6, LG(c, x - 222, y - 202, x + 222, y + 202, '#7a66b8', '#4a3a86', '#8a74c8')); for (let k = 0; k < 7; k++) { R(c, x - 150 + (k % 3) * 104, y - 130 + Math.floor(k / 3) * 92, 84 - (k % 2) * 20, 72, 3, ['#9a86d8', '#5a4a9c', '#b8a0ec', '#6a5ab0'][k % 4]); for (let m = 0; m < 5; m++) L(c, [[x - 144 + (k % 3) * 104, y - 118 + Math.floor(k / 3) * 92 + m * 13], [x - 84 + (k % 3) * 104, y - 118 + Math.floor(k / 3) * 92 + m * 13]], '#ffffff22', 3); } }
  const pads: number[][] = []; for (let i = 0; i < 9; i++) { pads.push([X - 192 + i * 48, Y - 178, -1.57], [X - 192 + i * 48, Y + 178, 1.57]); } for (let i = 1; i < 7; i++) { pads.push([X - 200, Y - 178 + i * 51, Math.PI], [X + 200, Y - 178 + i * 51, 0]); } G(c, X, Y, 420, '#ffcf8a', 0.3 * pr); pads.forEach((p, i) => { const g = pr * (0.5 + 0.5 * Math.pow(os(t, 6, i * 0.037), 2)); R(c, p[0] - 15, p[1] - 15, 30, 30, 3, M('#d8a24a', '#fff6c8', g), '#4a3210', 2); G(c, p[0], p[1], 62, '#ffe08a', g); });
  const v = c.createRadialGradient(X, Y, 300, X, Y, 1050); v.addColorStop(0, '#00000000'); v.addColorStop(1, '#120c24dd'); c.fillStyle = v; c.fillRect(0, 0, W, H); const lf = (1 - sm(dn0 * 1.4)) * 44; pads.forEach((p, i) => { const dA = Math.atan2((p[1] - Y) * 1.1, p[0] - X) - p[2], a = p[2] + 0.72 * Math.atan2(Math.sin(dA), Math.cos(dA)), R0 = 620 + (i % 3) * 40, o = [X + Math.cos(a) * R0 * 1.25, Y + Math.sin(a) * R0], tp = [p[0] + Math.cos(a) * lf, p[1] + Math.sin(a) * lf], kn = [tp[0] + Math.cos(a) * 64, tp[1] + Math.sin(a) * 64 - 20]; const q = [[tp[0], tp[1] - lf * 0.5], [kn[0], kn[1] - lf * 0.6], o]; L(c, q.map((z, m) => [z[0] + 14 + lf * 0.5 * (m < 2 ? 1 : 0), z[1] + 24 + lf * 0.6 * (m < 2 ? 1 : 0)]), '#0c081a66', 9); L(c, q, '#6d3d1c', 12); L(c, q, '#e09a5a', 8); L(c, q.map((z) => [z[0] - 1.5, z[1] - 2]), '#ffe3c0', 2.6); C(c, q[0][0], q[0][1], 4.5, '#fff3dc'); });
  c.beginPath(); c.ellipse(X, Y, 790, 630, 0, 0, TAU); c.rect(W + 20, -20, -W - 40, H + 40); c.fillStyle = '#1d5a4a'; c.fill('evenodd'); E(c, X, Y, 790, 630, 0, undefined, '#8fd0b8', 6); for (let i = 0; i < 44; i++) { const a = (i / 44) * TAU, q = [X + Math.cos(a) * 850, Y + Math.sin(a) * 690], e = [X + Math.cos(a) * 1180, Y + Math.sin(a) * 960]; L(c, [q, e], '#2f7d68', 7); C(c, q[0], q[1], 11, '#e0b060', '#0f3a2f', 3); } GR(c, 0.05);
};

export const Z0112ProbeNeedles: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
