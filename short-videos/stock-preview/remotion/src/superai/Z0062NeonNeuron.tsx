import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Papan neon satu sel saraf: tiub dendrit ke akson menyala. Teknik: neon. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const CX = 1180, CY = 470, rm = mulberry32(12), DEN: number[][][] = []; const gow = (x: number, y: number, a: number, l: number, n: number, d: number) => { const p = [[x, y, d]]; for (let i = 1; i < 5; i++) { a += (rm() - 0.5) * 0.3; x += Math.cos(a) * l / 4; y += Math.sin(a) * l / 4; p.push([x, y, d + (l * i) / 4]); } DEN.push(p); if (n) for (const s of [-1, 1]) gow(x, y, a + s * (0.45 + rm() * 0.2), l * 0.68, n - 1, d + l); }; for (const a of [-2.3, -1.45, -0.55, 0.35, 1.25]) gow(CX + Math.cos(a) * 82, CY + Math.sin(a) * 76, a, 140, 2, 0);
const AXN = A(50, (i) => { const u = i / 49; return [CX - 80 - u * 560, CY + 30 + 210 * Math.pow(u, 1.4) + 26 * Math.sin(u * 8)]; }), EA = AXN[49], TR = [[-0.9, 130], [0, 150], [0.9, 130]].map(([a, l]) => A(12, (i) => { const u = i / 11, h = Math.PI + a * u; return [EA[0] + Math.cos(Math.PI + a * 0.6) * l * u, EA[1] + Math.sin(Math.PI + a * 0.6) * l * u * -1 + 0 * h]; }));

const draw = (c: Ctx, t: number) => {
  BG(c, '#1a0f1c'); const u = fr(t * 2), fl = (d: number) => 0.34 + 0.66 * Math.exp(-(((fr(u - d + 0.5) - 0.5) / 0.1) ** 2));
  for (let y = 0; y < 19; y++) for (let x = -1; x < 15; x++) { const X = x * 140 + (y % 2) * 70, Y = y * 58, d = Math.hypot(X + 70 - CX, (Y + 29 - CY) * 1.1), g = Math.exp(-d / 330) * fl(0.32), e = Math.exp(-Math.hypot(X + 70 - 640, Y + 29 - 690) / 260) * fl(0.62), v = ((x * 5 + y * 11) % 7) / 7; R(c, X + 3, Y + 3, 134, 52, 4, M(M(M('#3b2030', '#54303c', v), '#b04be0', g * 0.7), '#2fc6d8', e * 0.55)); L(c, [[X + 8, Y + 7], [X + 130, Y + 7]], '#ffffff0f', 3); }
  const v0 = c.createRadialGradient(1000, 540, 350, 960, 540, 1250); v0.addColorStop(0, '#00000000'); v0.addColorStop(1, '#08040bcc'); c.fillStyle = v0; c.fillRect(0, 0, W, H);
  const tube = (p: number[][], k: string, b: number, w = 12) => { c.save(); c.translate(10, 16); L(c, p, '#05020877', w); c.restore(); for (const [q, a] of [[92, 0.045], [58, 0.08], [34, 0.17], [22, 0.3]]) { c.globalAlpha = a * b; L(c, p, k, q); } c.globalAlpha = 1; L(c, p, M('#3a3048', k, 0.25 + 0.75 * b), w); c.globalAlpha = b; L(c, p, '#ffffff', w * 0.42); c.globalAlpha = 1; };
  for (const p of DEN) tube(p, '#c45cff', fl(0.3 - p[2][2] / 1300), 10); const som = A(37, (i) => { const a = (i / 36) * TAU; return [CX + Math.cos(a) * (84 + 7 * Math.sin(a * 5)), CY + Math.sin(a) * (78 + 7 * Math.sin(a * 5))]; }); tube(som, '#ff6ad0', fl(0.34), 13); tube(A(25, (i) => [CX + Math.cos((i / 24) * TAU) * 27, CY + Math.sin((i / 24) * TAU) * 27]), '#ffe27a', fl(0.36), 9);
  for (let i = 0; i < 5; i++) tube(AXN.slice(i * 10, i * 10 + 8), '#3fe0f0', fl(0.42 + i * 0.05), 15); TR.forEach((p) => { tube(p, '#3fe0f0', fl(0.7), 10); const e = p[11]; tube(A(17, (i) => [e[0] - 16 + Math.cos((i / 16) * TAU) * 17, e[1] + Math.sin((i / 16) * TAU) * 17]), '#ffe27a', fl(0.76), 8); }); for (const q of [AXN[9], AXN[29], DEN[0][4], DEN[14][4]]) R(c, q[0] - 8, q[1] - 8, 16, 16, 4, '#0d0810', '#6a5a78', 2);
};

export const Z0062NeonNeuron: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
