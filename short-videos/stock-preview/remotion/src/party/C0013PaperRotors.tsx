import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {at, Cv, edge, el, fillAll, mod, poly, put, sh} from './C0001TissueSquares';

/** Baling-baling kertas dua bilah berautogiro, poster retro. */
const C = [['#f26b2b', '#c94f17'], ['#1f7f86', '#135a60'], ['#f7ead0', '#d9c6a0'], ['#e9b13b', '#c08a1d']], r = mulberry32(131);
const A = Array.from({length: 24}, (_, i) => { const z = i / 24; return {z, x: edge(((i * 0.618) % 1), 0.75), y: r(), s: 0.5 + z * 0.95, k: 9 + Math.floor(r() * 6), p: r(), c: C[i % 4], v: 1 + (z > 0.65 ? 1 : 0)}; });
export const C0013PaperRotors: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, '#8fc8c2'); ['#a7d5cc', '#bfe1d3', '#d8ecd9'].forEach((f, i) => el(k, 1420, 860, 620 - i * 150, 620 - i * 150, f)); el(k, 1420, 860, 150, 150, '#f6e7c4'); });
  for (let j = 0; j < 3; j++) { const f = ['#f4ead2', '#e7d8b6', '#f26b2b'][j], x0 = -mod(t * (j + 1) * 1 + j * 0.3) * 960; c.fillStyle = f; c.beginPath(); c.moveTo(0, H); for (let i = 0; i < 7; i++) for (let m = 0; m < 4; m++) c.arc(x0 + i * 960 / 1 * 0.5 * 1 + m * 120 + (i % 2) * 0, 950 + j * 62 - [0, 36, 18, 50][m], 92, Math.PI, 0); c.lineTo(W, H); c.closePath(); c.fill(); }
  for (const o of A) {
    const y = mod(o.y + o.v * t) * (H + 360) - 180, x = o.x * W + 40 * wave(t, 1, o.p), a = TAU * (o.k * t + o.p), cs = Math.cos(a), sn = Math.sin(a);
    at(c, x, y, 0.1 * wave(t, 2, o.p), o.s, () => {
      el(c, 0, -26, 92, 17, 'rgba(255,255,255,.22)');
      const bl = (s: number, f: string) => poly(c, [[0, 0], [s * 92 * cs, -40 - s * 10 * sn], [s * 92 * cs + 24 * sn * s, -22 + 8 * s * cs * 0 - s * 12 * sn], [s * 14 * cs + 10 * sn, 4]], f);
      const fr = sn > 0; bl(fr ? -1 : 1, sh(o.c[1], -0.05)); poly(c, [[-13, 0], [13, 0], [8, 78], [0, 86], [-8, 78]], o.c[0]); poly(c, [[0, 0], [13, 0], [8, 78], [0, 86]], o.c[1]); rrc(c, -10, 70, 20, 10, '#3b2a20'); bl(fr ? 1 : -1, o.c[0]);
    });
  }
}} />;
const rrc = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
