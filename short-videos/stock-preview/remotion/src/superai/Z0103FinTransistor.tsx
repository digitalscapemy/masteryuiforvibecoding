import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Transistor bersirip skala nano: elektron mengalir melalui sirip. Teknik: 3D faset. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const I = (x: number, y: number, z = 0) => [OX + (x - y) * 0.866, OY + (x + y) * 0.5 - z];
const B = (c: Ctx, x: number, y: number, z: number, w: number, d: number, h: number, k: Paint[]) => { P(c, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[1]); P(c, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], k[2]); P(c, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[0]); };
const OX = 960, OY = 560;

const draw = (c: Ctx, t: number) => {
  BG(c, '#0c3b45', '#0f4a54', '#082a33'); G(c, 960, 200, 1000, '#2fa8a8', 0.35); for (let i = -30; i < 31; i++) for (let j = -14; j < 15; j++) { const q = I(i * 64 + (j % 2) * 32, j * 64, -170); if (q[0] > -20 && q[0] < W + 20 && q[1] > 0 && q[1] < H) C(c, q[0], q[1], 3.4, '#5fd0d033'); } B(c, -900, -420, -150, 1800, 840, 60, ['#1f6a72', '#14505a', '#0e3d46']); const g = Math.pow(os(t, 1), 0.7), F = [-240, 0, 240]; for (const y of [-120, 120]) B(c, -900, y - 62, -90, 1800, 124, 44, ['#e6f4f2', '#a8ccc8', '#84b0ac']); B(c, -900, -420, -90, 1800, 116, 44, ['#e6f4f2', '#a8ccc8', '#84b0ac']); B(c, -900, 304, -90, 1800, 116, 44, ['#e6f4f2', '#a8ccc8', '#84b0ac']);
  const el = (y: number, a: number, b: number) => { for (let k = 0; k < 26; k++) { const u = fr(k / 26 + t * 2 + y * 0.0013), x = -880 + u * 1760; if (x < a || x > b) continue; const gate = x < -90 ? 1 : 0.12 + 0.88 * g, p = I(x, y + 10 * Math.sin(k * 2.4), 112 + 9 * Math.sin(k * 1.7)); if (x > 90 && gate < 0.3) continue; G(c, p[0], p[1], 34, '#ffe27a', 0.8 * gate); C(c, p[0], p[1], 8.5 * (0.5 + 0.5 * gate), RG(c, p[0] - 3, p[1] - 3, 10, '#ffffff', '#ffe066', '#e8a82e')); } };
  for (const y of F) { B(c, -900, y - 27, -90, 810, 54, 196, [M('#6fe0d4', '#eafff8', 0.15), '#2f9a94', '#23807c']); el(y, -880, -92); } B(c, -90, -360, -46, 180, 720, 236, ['#f2a06a', '#c9703a', '#a8562a']); { const gl = `rgba(255,236,170,${0.15 + 0.6 * g})`; P(c, [I(-90, -360, 190), I(90, -360, 190), I(90, 360, 190), I(-90, 360, 190)], undefined, gl, 9); P(c, [I(-46, -300, 191), I(46, -300, 191), I(46, 300, 191), I(-46, 300, 191)], `rgba(255,224,150,${0.55 * g})`); for (let i = 0; i < 6; i++) { const q = I(0, -250 + i * 100, 196); G(c, q[0], q[1], 90, '#fff0b0', 0.5 * g); } } for (const y of F) { B(c, 90, y - 27, -90, 810, 54, 196, [M('#6fe0d4', '#eafff8', 0.15 + 0.3 * g), '#2f9a94', '#23807c']); } for (const y of F) el(y, 92, 880);
  c.fillStyle = LG(c, 0, 0, 0, H, '#082a3366', '#082a3300', '#082a3300', '#061f2699'); c.fillRect(0, 0, W, H);
};

export const Z0103FinTransistor: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
