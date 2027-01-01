// @ts-nocheck
import React from 'react';
import {W, H, TAU, pulse, wave, mulberry32} from '../lib';
import {Scene, sin, cos, floor, fr, lp, mix, sh, al, pal, LG, RG, pt, C, E, R, N, fill} from './G0801CaneRollers';

/* teres bulatan Inca 3D: cahaya menuruni gelang demi gelang */
const CX = 960, CY = 560, NR = 11, KY = 0.5;
const BG = (c) => { fill(c, LG(c, 0, 0, W, H, '#c9a46a', '#b08550', '#8a6238')); const r = mulberry32(5); N(4200, () => { const x = r() * W, y = r() * H; E(c, x, y, 2 + r() * 10, 1 + r() * 3, al(r() > 0.5 ? '#e0c48a' : '#7a5430', 0.28)); }); N(300, () => { const x = r() * W, y = r() * H, d = ((x - CX) / 900) ** 2 + ((y - CY) / 470) ** 2; if (d > 1) { E(c, x + 5, y + 5, 16, 8, al('#5a3a1c', 0.4)); C(c, x, y, 9 + r() * 7, ['#7f8f3a', '#9aa84a', '#6b7a30'][floor(r() * 3)]); } }); };
const DRAW = (c, t) => {
  const sA = TAU * t, lx = cos(sA), ly = sin(sA); for (let i = 0; i < NR; i++) { const R0 = 860 - i * 76, dz = i * 17, y = CY + dz - 90, lit = pulse(t * 2, i / NR, 0.1), wall = 30; // dinding batu: gelang gelap bawah tepi
    const ring = (rr, yy, k) => E(c, CX, yy, rr, rr * KY, k); const g = c.createLinearGradient(CX - R0, y, CX + R0, y); g.addColorStop(0, pal(['#5a3c22', '#c99a62'], 0.5 - 0.5 * lx)); g.addColorStop(1, pal(['#5a3c22', '#c99a62'], 0.5 + 0.5 * lx)); ring(R0, y, g);
    c.save(); c.beginPath(); c.ellipse(CX, y, R0, R0 * KY, 0, 0, TAU); c.clip(); N(3, (q) => { c.setLineDash([22 + q * 5, 5]); c.lineDashOffset = q * 11 + i * 7; c.beginPath(); c.ellipse(CX, y + 7 + q * 9, R0 - 2, R0 * KY - 2, 0, 0, TAU); pt(c, null, al('#3a2412', 0.5), 2.5); c.setLineDash([]); }); const gr = mix(mix(['#8fb04a', '#a8c45a', '#7a9c3e'][i % 3], '#fff0a0', lit * 0.6), '#5f8a34', 0.1); E(c, CX, y + wall, R0 - 5, R0 * KY - 4, LG(c, CX - R0 * lx, y - R0 * KY * ly, CX + R0 * lx, y + R0 * KY * ly, sh(gr, -0.24), gr, sh(gr, 0.2))); c.restore();
    c.beginPath(); c.ellipse(CX, y + wall, R0 - 30, (R0 - 30) * KY, 0, 0, TAU); pt(c, null, al('#ffffff', 0.08 + 0.4 * lit), 14); const n = floor(R0 / 6); c.lineWidth = 2.4; for (let q = 0; q < n; q++) { const a = (q / n) * TAU, rr = R0 - 16 - ((q * 37) % 42), x = CX + cos(a) * rr, yy = y + wall + sin(a) * rr * KY, sw = 5 * wave(t, 3, q / n * 4 + i * 0.1); c.beginPath(); c.moveTo(x, yy); c.quadraticCurveTo(x + sw * 0.4, yy - 7, x + sw, yy - 13); c.strokeStyle = q % 3 ? al('#dff08a', 0.65) : al('#4a6b24', 0.7); c.stroke(); } }
  // tangga batu terapung
  N(4, (k) => { const a = 0.6 + k * 1.57; for (let i = 0; i < NR - 1; i++) { const R0 = 860 - i * 76, y = CY + i * 17 - 90; N(3, (q) => { const rr = R0 - 2 - q * 5, x = CX + cos(a) * rr, yy = y + 6 + q * 9 + sin(a) * rr * KY; R(c, x - 13, yy - 3, 26, 7, '#e6cfa4', 2, '#6b4a2a', 1.5); }); } });
  N(5, (i) => { const u = fr(t + i / 5), x = lp(-500, W + 500, u), y = 200 + i * 180; c.save(); c.translate(x, y); c.scale(1, 0.34); C(c, 0, 0, 330, RG(c, 0, 0, 330, al('#2c1c0c', 0.3), al('#2c1c0c', 0))); c.restore(); });
};
const FG = (c) => fill(c, LG(c, 0, 0, W, H, al('#fff0c8', 0.2), al('#fff0c8', 0), al('#3a200c', 0.3)));
export const G0907MorayRings = () => <Scene bg={BG} d={DRAW} fg={FG} />;
