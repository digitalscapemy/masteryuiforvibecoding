import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Sirip penyejuk aluminium ditiup angin: garis udara sejuk ke panas lalu sirip. Teknik: render produk. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const I = (x: number, y: number, z = 0) => [OX + (x - y) * 0.866, OY + (x + y) * 0.5 - z];
const B = (c: Ctx, x: number, y: number, z: number, w: number, d: number, h: number, k: Paint[]) => { P(c, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[1]); P(c, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], k[2]); P(c, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[0]); };
const OX = 860, OY = 560;

const draw = (c: Ctx, t: number) => {
  BG(c, '#eef2f6', '#dbe2ea', '#c6d0db'); G(c, 500, 200, 1000, '#ffffff', 0.9); P(c, [I(-250, -210, -120), I(330, -210, -120), I(420, 360, -120), I(-250, 360, -120)].map((p) => [p[0] + 30, p[1] + 30]), '#8f9db033'); B(c, -250, -250, -160, 500, 500, 24, ['#2f7d5a', '#1f5a40', '#184a34']); for (let i = 0; i < 9; i++) { const q = I(-230, -210 + i * 52, -135); C(c, q[0], q[1], 5, '#ffd98a'); } B(c, -130, -130, -136, 260, 260, 20, ['#c9d2de', '#8f9bb0', '#77839a']); const ht = os(t, 1); B(c, -200, -200, -116, 400, 400, 46, [M('#dfe6ee', '#ffb89a', ht * 0.5), M('#a8b4c4', '#e87a5a', 0.35 + 0.4 * ht), M('#8f9cb0', '#c95a44', 0.35 + 0.4 * ht)]); G(c, I(0, 0, -70)[0], I(0, 0, -70)[1], 300, '#ff7a4a', 0.3 + 0.2 * ht);
  const fl = (k: number, back: boolean) => { const y0 = -230 + k * 41, z = 20 + 130 * (((k * 5) % 7) / 7), p = A(44, (i) => { const u = i / 43, x = -820 + u * 1640, e = Math.exp(-((x / 330) ** 2)); return I(x, y0 + 14 * Math.sin(u * 8 - TAU * t * 2 + k), z + 34 * e * Math.sin(u * 5 + k) + Math.max(0, x / 820) * 90 * ((k % 3) - 0.4)); }); for (let i = 0; i < 43; i++) { const u = i / 43, d = Math.pow(0.5 + 0.5 * Math.cos(TAU * (u * 2 - t * 3 + k * 0.17)), 2), a = Math.sin(u * Math.PI) * (0.12 + 0.75 * d) * (back ? 0.8 : 1); L(c, [p[i], p[i + 1]], M('#3aa0f0', '#ff5a3c', sm((u - 0.38) / 0.3)) + Math.round(a * 255).toString(16).padStart(2, '0'), 9 + 5 * d); } };
  for (let k = 0; k < 13; k++) { const y = -200 + k * 32; if (k % 1 === 0 && k < 12) fl(k, true); B(c, -200, y, -70, 400, 15, 300, [M('#f6f9fc', '#ffd8c8', 0.4 * ht), LG(c, 0, I(0, 0, 230)[1], 0, I(0, 200, -70)[1], '#e2e9f1', M('#aab6c6', '#f0907a', 0.5 + 0.3 * ht)), '#8f9cb0']); } for (let i = 0; i < 22; i++) { const u = fr(t * 2 + i * 0.618), q = I(220 + u * 560, -190 + (i * 53) % 380, 60 + (i * 37) % 170 + u * 130); C(c, q[0], q[1], 7 * Math.sin(u * Math.PI), '#ff8a6a99'); } for (let i = 0; i < 22; i++) { const u = fr(t * 2 + i * 0.618), q = I(-820 + u * 580, -190 + (i * 53) % 380, 20 + (i * 37) % 190); C(c, q[0], q[1], 7 * Math.sin(u * Math.PI), '#5fb4ff99'); }
};

export const Z0113HeatSinkBreeze: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
