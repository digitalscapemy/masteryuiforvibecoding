import React from 'react';
import {H, mulberry32, TAU, W} from '../lib';
import {Cv, edge, el, fillAll, grain, mix, mod, put, rg, sh, X} from './C0001TissueSquares';

/** Bulu pelepah cat air berayun turun. */
const C = ['#ff7f8e', '#ffb257', '#f7d94c', '#7fcf9a', '#62b6ea', '#8f8be8', '#d98ad6'];
const fe = (k: X, col: string, sd: number) => {
  const q = mulberry32(sd); k.translate(130, 300);
  const wd = (v: number) => 88 * Math.sin(Math.PI * Math.min(1, v * 1.02) ** 0.72) * (1 - v * 0.18);
  for (let pass = 0; pass < 3; pass++) for (const s of [-1, 1]) for (let i = 0; i < 150; i++) {
    const v = i / 150, y = 230 - v * 490, w = wd(v) * (0.86 + q() * 0.16) * (Math.sin(v * 21 + s) > 0.93 ? 0.55 : 1), bx = 16 * Math.sin(v * 2.4);
    k.strokeStyle = mix(col, q() < 0.3 ? C[(sd + 1) % 7] : '#ffffff', q() * 0.5, 0.2 + q() * 0.2); k.lineWidth = 3 + q() * 4; k.beginPath(); k.moveTo(bx, y); k.quadraticCurveTo(bx + s * w * 0.6, y - 18, bx + s * w, y - 62 * (0.5 + v * 0.5)); k.stroke();
  }
  k.strokeStyle = sh(col, -0.35, 0.75); k.lineWidth = 4; k.beginPath(); k.moveTo(-10, 292); for (let i = 0; i <= 20; i++) k.lineTo(16 * Math.sin((i / 20) * 2.4), 230 - i * 24); k.stroke();
  for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1, y = 236 - q() * 46; k.strokeStyle = sh(col, 0.35, 0.5); k.lineWidth = 1.5; k.beginPath(); k.moveTo(0, y); k.quadraticCurveTo(s * 26, y + 14, s * (34 + q() * 20), y + 26 + q() * 14); k.stroke(); }
};
const r = mulberry32(101), A = Array.from({length: 24}, (_, i) => { const z = (i % 12) / 11; return {z, c: i % 7, x: edge(((i * 0.618) % 1) * 0.94 + 0.03, 0.48), y: r(), s: 0.42 + z * 0.55, k: 2 + (i % 2), p: r(), am: 70 + r() * 70}; }).sort((a, b) => a.z - b.z);
export const C0010RainbowFeathers: React.FC = () => <Cv d={(c, t) => {
  put(c, 'bg10', (k) => { fillAll(k, '#eef7fc'); const q = mulberry32(3); for (let i = 0; i < 60; i++) { const x = q() * W, y = q() * H, R = 160 + q() * 320; el(k, x, y, R, R, rg(k, x, y, R, mix(['#bfe3f5', '#d9ecf9', '#cfe0f6', '#ffffff'][i % 4], '#ffffff', 0, 0.35), 'rgba(255,255,255,0)')); } grain(k, 0.06); });
  for (const o of A) {
    const q = mod(o.y + t), sw = Math.sin(TAU * (o.k * t + o.p)), x = o.x * W + o.am * sw, y = q * (H + 560) - 280 - 30 * Math.cos(TAU * 2 * (o.k * t + o.p)), rot = Math.PI / 2 + 0.55 * sw + (o.c % 2 ? 0.35 : -0.35);
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(o.s, o.s * (0.82 + 0.18 * Math.cos(TAU * (o.k * t + o.p)))); put(c, 'fe10' + o.c, (k) => fe(k, C[o.c], o.c), -130, -300, 260, 600); c.restore();
  }
}} />;
