import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Cv, edge, el, fillAll, flip, grain, heart, lg, mod, put, rg, sh, X} from './C0001TissueSquares';

/** Kepingan venir kayu sebenar: ira kayu, tepi tebal, berguling jatuh. */
const C = ['#7a4a2b', '#c99a62', '#a65a35', '#e2c08c'], r = mulberry32(401);
const tex = (k: X, col: string, sd: number) => { const q = mulberry32(sd); k.fillStyle = col; k.fillRect(0, 0, 240, 240); for (let i = 0; i < 64; i++) { const y = i * 4 + q() * 4, a = 8 + q() * 10; k.strokeStyle = sh(col, q() < 0.6 ? -0.28 : 0.2, 0.2 + q() * 0.4); k.lineWidth = 0.8 + q() * 2; k.beginPath(); for (let x = 0; x <= 240; x += 12) k.lineTo(x, y + a * Math.sin(x / 62 + sd) * Math.exp(-(((y - 120) / 90) ** 2)) + q() * 0.8); k.stroke(); } for (let i = 0; i < 5; i++) { k.strokeStyle = sh(col, -0.35, 0.45); k.lineWidth = 1.5; k.beginPath(); k.ellipse(130, 120, 14 + i * 13, 4 + i * 5, 0.05, 0, TAU); k.stroke(); } for (let i = 0; i < 420; i++) { k.fillStyle = sh(col, -0.45, 0.3); k.fillRect(q() * 240, q() * 240, 3 + q() * 9, 0.8); } };
const A = Array.from({length: 44}, (_, i) => { const z = i / 44; return {z, x: edge(((i * 0.618) % 1), 0.42), y: r(), s: 0.3 + z * z * 0.62, k: i % 4, v: 1 + (z > 0.7 ? 1 : 0), f: 1 + Math.floor(r() * 2), h: i % 3, a: r() * TAU, q: r()}; });
export const C0040WoodVeneerChips: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, rg(k, W / 2, 380, 1400, '#fffdf9', '#f8f1e7', '#e9dccb')); grain(k, 0.03); });
  for (const o of A) { const x = o.x * W + 40 * wave(t, 1, o.q), y = mod(o.y + o.v * t) * (H + 320) - 160, a = TAU * (o.f * t + o.q), cs = Math.cos(a), pth = () => { if (o.h === 1) heart(c, 92); else { c.beginPath(); c.arc(0, 0, 96, 0, TAU); if (o.h === 2) c.arc(0, -62, 11, 0, TAU, true); } };
    el(c, x + 60, y + 90, 110 * o.s, 110 * o.s, rg(c, x + 60, y + 90, 110 * o.s, 'rgba(120,80,40,.13)', 'rgba(120,80,40,0)'));
    for (const d of [5, 3, 1]) flip(c, x + d * o.s * 1.2 * Math.sin(o.a) * Math.sign(cs) , y + d * 1.6 * o.s * Math.sin(a), o.a, a, 0.4, o.s, () => { pth(); c.fillStyle = sh(C[o.k], -0.42); c.fill(); });
    flip(c, x, y, o.a, a, 0.4, o.s, () => { pth(); c.save(); c.clip(); put(c, 'wd' + o.k, (k) => tex(k, C[o.k], o.k + 3), -120, -120, 240, 240); c.restore(); pth(); const l = Math.abs(cs); c.fillStyle = l > 0.6 ? `rgba(255,245,225,${(l - 0.6) * 0.45})` : `rgba(50,20,0,${(0.6 - l) * 0.45})`; c.fill(); c.lineWidth = 2; c.strokeStyle = lg(c, -90, -90, 90, 90, 'rgba(255,240,215,.7)', 'rgba(60,30,10,.35)'); c.stroke(); }); }
}} />;
