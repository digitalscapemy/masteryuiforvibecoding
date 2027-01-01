import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W} from '../lib';
import {mod, rgba, pts, shuttleCv, Cv, Grain, vig} from './bm';

export const P0596MarbledPaperFeathers: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    const C = ['#1f7f83', '#f4e8cf', '#7f1f34', '#12474f', '#e7b56a', '#f4e8cf', '#a8344a', '#2fa39c'], N = 8, w = 34; c.fillStyle = C[0]; c.fillRect(0, 0, W, H); const off = mod(t) * N * w, st = 8; const comb = (x: number) => { const P = 150, u = mod(x / P), s = Math.floor(x / P) % 2 === 0 ? 1 : -1, v = Math.abs(u - 0.5) * 2; return s * 150 * (1 - v ** 0.55) - s * 40; }; const bx = (x: number, y: number) => x + 24 * Math.sin(y / 190 + TAU * t) + 12 * Math.sin(y / 77 - TAU * t * 2), fy = (x: number, y: number, i: number) => { const X = bx(x, y); return y + comb(X) + 16 * Math.sin(x / 230 + TAU * t) + 7 * Math.sin(x / 41 + i * 2.1); };
    for (let i = -8; i < 48; i++) { const y = i * w + off - 8 * w, p: number[][] = []; for (let x = -st; x <= W + st; x += st) p.push([x, fy(x, y, mod(i, N))]); p.push([W + 10, H + 400], [-10, H + 400]); const ix = mod(i, N); c.fillStyle = C[ix]; c.fill(new Path2D(pts(p))); c.strokeStyle = 'rgba(20,10,10,.28)'; c.lineWidth = 1.6; c.stroke(new Path2D(pts(p.slice(0, -2), false))); if (ix % 2) { c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 2; c.stroke(new Path2D(pts(p.slice(0, -2).map((v) => [v[0], v[1] + 9]), false))); } }
    const a = TAU * t, x = 1340 + 30 * Math.cos(a), y = 640 + 22 * Math.sin(a); c.save(); c.globalAlpha = 0.28; c.translate(34, 52); shuttleCv(c, x, y, 4.3, 38 + 4 * Math.sin(a), 0.34, 0.2 + 0.2 * Math.sin(a), {v: '#200a10', v2: '#200a10', ln: '#200a10', cork: '#200a10', cork2: '#200a10', band: '#200a10', th: '#200a10'}); c.restore(); shuttleCv(c, x, y, 4.3, 38 + 4 * Math.sin(a), 0.34, 0.2 + 0.2 * Math.sin(a), {band: '#7f1f34', v: '#fffdf6', v2: '#cfc4b0', ln: '#a8987c', th: '#e7b56a'}); vig(c, 0.3, '#1a0a10');
  };
  return <AbsoluteFill><Cv draw={draw} /><Grain a={0.1} fib={500} /></AbsoluteFill>;
};
