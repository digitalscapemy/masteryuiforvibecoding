import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Cv, edge, el, fillAll, flip, lg, mod, poly, put, rg} from './C0001TissueSquares';

/** Filem holografik heksagon: warna ikut sudut pandang. */
const r = mulberry32(92), A = Array.from({length: 78}, () => { const z = r() ** 1.5; return {z, x: edge(r(), 0.55), y: r(), s: 20 + z * 105, rz: r() * TAU, p: r(), q: r(), k: 1 + Math.floor(r() * 2), h: r() * 90}; }).sort((a, b) => a.z - b.z);
const HX = Array.from({length: 6}, (_, i) => [Math.cos((i * TAU) / 6), Math.sin((i * TAU) / 6)]);
const ir = (h: number, l: number, a: number) => `hsla(${mod(h, 360)},${78}%,${l}%,${a})`;
export const C0009HoloHexagons: React.FC = () => <Cv d={(c, t) => {
  put(c, 'bg9', (k) => { fillAll(k, lg(k, 0, 0, W, H, '#eef1f8', '#d5d9ea', '#eceaf6', '#c9d3e4')); });
  for (let i = 0; i < 4; i++) { const x = W * (0.15 + i * 0.25) + 120 * wave(t, 1, i * 0.3), y = H * (0.3 + 0.4 * (i % 2)) + 90 * wave(t, 1, i * 0.21 + 0.3); el(c, x, y, 620, 620, rg(c, x, y, 620, ir([190, 285, 320, 230][i], 82, 0.5), ir([190, 285, 320, 230][i], 86, 0))); }
  for (const o of A) {
    const y = mod(o.y + (o.z > 0.5 ? 2 : 1) * t) * (H + 320) - 160, x = o.x * W + 46 * wave(t, 1, o.p), a = TAU * (o.k * t + o.p), L = Math.cos(a), hue = 185 + 170 * (0.5 + 0.5 * Math.sin(a + o.h)) + 60 * L, al = o.z > 0.8 ? 0.72 : 0.9;
    flip(c, x, y, o.rz + 0.5 * wave(t, 1, o.q), a, 0, o.s, () => {
      poly(c, HX, lg(c, -1, -0.8, 1, 0.8, ir(hue, 80, al), ir(hue + 70, 72, al), ir(hue + 140, 84, al), ir(hue + 210, 70, al)));
      c.save(); c.clip(); const g = mod(t * 2 + o.q) * 4 - 2; c.fillStyle = lg(c, g - 0.5, -0.4, g + 0.5, 0.4, 'rgba(255,255,255,0)', 'rgba(255,255,255,.85)', 'rgba(255,255,255,0)'); c.fillRect(-1, -1, 2, 2); c.restore();
      c.lineWidth = 0.028; c.strokeStyle = 'rgba(255,255,255,.95)'; poly(c, HX); c.stroke(); c.lineWidth = 0.012; c.strokeStyle = ir(hue + 40, 45, 0.5); poly(c, HX.map(([u, v]) => [u * 0.94, v * 0.94])); c.stroke();
    });
  }
}} />;
