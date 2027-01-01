import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Turus korteks heksagon naik turun: gelombang piston menyapu. Teknik: prisma heksagon. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#3a0f24'); const R0 = 62, sq = 0.56, hx = (x: number, y: number, r: number) => A(6, (i) => { const a = (i * TAU) / 6 + Math.PI / 6; return [x + Math.cos(a) * r, y + Math.sin(a) * r * sq]; });
  for (let j = -2; j < 24; j++) for (let i = -1; i < 20; i++) { const x = i * R0 * 1.732 + (j % 2 ? R0 * 0.866 : 0), y = j * R0 * 1.5 * sq + 90, d = Math.hypot(x - 1250, (y - 420) * 1.7), u = 0.5 + 0.5 * Math.sin(d * 0.0085 - TAU * t * 2), w = 0.5 + 0.5 * Math.sin(x * 0.006 + y * 0.004 + TAU * t), h = Math.pow(u, 1.6) * 150 * (0.45 + 0.55 * w) + 12, b = hx(x, y, R0 * 0.95), q = b.map((p) => [p[0], p[1] - h]), v = h / 162, bd = 190; const s = (m: number, n: number, k: Paint) => P(c, [q[m], q[n], [b[n][0], b[n][1] + bd], [b[m][0], b[m][1] + bd]], k); s(2, 1, LG(c, 0, y - h, 0, y + 90, M('#8f2b4a', '#e8785a', v), '#3a0f24')); s(1, 0, LG(c, 0, y - h, 0, y + 90, M('#b4405a', '#f6a07a', v), '#4a1530')); s(3, 2, LG(c, 0, y - h, 0, y + 90, M('#6d1f3c', '#c85a4e', v), '#2c0a1b')); P(c, q, LG(c, x - R0, y - h, x + R0, y - h, M('#d06a6a', '#ffe6cf', v), M('#b8506a', '#ffc9a0', v)), '#ffe9d655', 2); if (v > 0.35) P(c, hx(x, y - h, R0 * 0.52), M('#c8606a', '#fff6e4', (v - 0.35) * 1.5), undefined); }
  c.fillStyle = LG(c, 0, 0, 0, H, '#3a0f2466', '#3a0f2400', '#3a0f2400', '#2a081a88'); c.fillRect(0, 0, W, H);
};

export const Z0058CortexPistons: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
