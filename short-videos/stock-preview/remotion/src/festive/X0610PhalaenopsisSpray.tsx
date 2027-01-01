import React from 'react';
import {AbsoluteFill} from 'remotion';
import {wave} from '../lib';
import {bez, Cv, Fibre, Grain, ink, pol, ring, rnd, ss, TAU, wash} from './k13';
const r = rnd(17), ST: [number, number][][] = [bez([1360, 1100], [1330, 640], [1420, 120], [760, 250], 70), bez([1430, 1100], [1480, 760], [1620, 380], [1840, 420], 50)];
const FL = [...[0.5, 0.6, 0.7, 0.79, 0.87].map((q, i) => ({k: 0, q, s: 1.18 - i * 0.1, side: i % 2})), ...[0.62, 0.76, 0.9].map((q, i) => ({k: 1, q, s: 0.92 - i * 0.1, side: i % 2}))].map((f, i) => ({...f, sd: 100 + i * 20, p: i * 0.11, c: i % 3 === 1 ? '226,110,176' : '178,84,190'}));
const LV = [[1380, 1060, -0.95, 330], [1400, 1070, 0.95, 380], [1390, 1085, -0.35, 250], [1405, 1085, 0.42, 280]];
const SPL = ring(22).map(() => ({x: r(1920), y: r(1080), s: r(3, 16), c: r() > 0.5 ? '190,110,200' : '120,170,140'}));
export const X0610PhalaenopsisSpray: React.FC = () => (
  <AbsoluteFill style={{background: '#fdfaf4'}}><Fibre o={0.08} c="#8a8f9a" />
    <Cv draw={(c, t) => {
      for (const [x, y, a, b, col, k] of [[1260, 420, 560, 320, '196,214,236', 1], [1560, 760, 420, 260, '206,232,214', 2], [840, 300, 330, 210, '240,206,228', 3]] as [number, number, number, number, string, number][]) wash(c, x, y, a * (1 + 0.04 * wave(t, 1, k / 3)), b * (1 + 0.05 * wave(t, 1, k / 3)), 0.2, col, k, 0.07, 9, 0.1);
      for (const s of SPL) wash(c, s.x, s.y, s.s, s.s, 0, s.c, 3, 0.07, 4, 0.16);
      for (const [x, y, a, l] of LV) { const b = a + 0.03 * wave(t, 1, l / 100); wash(c, x + Math.sin(b) * l * 0.55, y - Math.cos(b) * l * 0.38, 62, l * 0.56, b, '62,128,84', l, 0.17, 7, 0.4); wash(c, x + Math.sin(b) * l * 0.5, y - Math.cos(b) * l * 0.34, 12, l * 0.5, b, '30,90,62', l + 1, 0.12, 4, 0.1); }
      const sw = (p: [number, number], k: number): [number, number] => { const q = (1100 - p[1]) / 900; return [p[0] + 22 * q * wave(t, 1, k * 0.3), p[1] + (k ? 1 : 1) * 16 * Math.max(0, (1360 - p[0]) / 600) * wave(t, 2, 0.1) + 4 * wave(t, 1, 0.3)]; };
      ST.forEach((s, k) => ink(c, s.map((p) => sw(p, k)), (q) => 13 - 8 * q, 5 + k, '84,120,70', 0.2));
      for (const q of [0.93, 0.965, 0.99]) { const [x, y] = sw(ST[0][Math.round(q * 70)], 0); wash(c, x - 4, y + 24, 20 * (1.9 - q), 30 * (1.9 - q), 0.3, '150,170,90', 7, 0.2, 6, 0.4); }
      for (const f of [...FL].reverse()) {
        const p = sw(ST[f.k][Math.round(f.q * (ST[f.k].length - 1))], f.k), nod = 0.13 * wave(t, 1, f.p) + 0.05 * wave(t, 3, f.p), S = 88 * f.s * (0.94 + 0.06 * wave(t, 1, f.p + 0.4)), dir = f.k ? 1 : -1, x = p[0] + dir * (f.side ? 14 : -26), y = p[1] + 92 * f.s; c.strokeStyle = 'rgba(96,130,74,.75)'; c.lineWidth = 5; c.beginPath(); c.moveTo(p[0], p[1]); c.quadraticCurveTo(p[0] + dir * 6, y - 60, x, y - 10); c.stroke();
        const P = (a: number, d: number, rx: number, ry: number, k: number, o = 0.15, col = f.c) => { const [dx, dy] = pol(d * S, a + nod); wash(c, x + dx, y + dy, rx * S, ry * S, a + nod, col, f.sd + k, o, 7, 0.38); };
        P(-Math.PI / 2, 0.72, 0.62, 0.36, 1, 0.11); P(0.86, 0.72, 0.62, 0.34, 2, 0.11); P(Math.PI - 0.86, 0.72, 0.62, 0.34, 3, 0.11); P(-0.16, 0.74, 0.7, 0.62, 4, 0.13); P(Math.PI + 0.16, 0.74, 0.7, 0.62, 5, 0.13);
        c.save(); c.translate(x, y); c.rotate(nod); for (const s of [-1, 1]) for (let i = 0; i < 7; i++) { c.strokeStyle = `rgba(130,40,140,${0.24})`; c.lineWidth = 1.6; c.beginPath(); c.moveTo(s * 12, 0); c.quadraticCurveTo(s * S * 0.6, (i - 3) * S * 0.12, s * S * (1.2 - 0.05 * Math.abs(i - 3)), (i - 3) * S * 0.16 - S * 0.1); c.stroke(); } c.restore();
        P(Math.PI / 2, 0.3, 0.34, 0.2, 6, 0.24, '196,30,110'); P(Math.PI / 2 - 0.7, 0.24, 0.24, 0.12, 7, 0.24, '196,30,110'); P(Math.PI / 2 + 0.7, 0.24, 0.24, 0.12, 8, 0.24, '196,30,110'); P(Math.PI / 2, 0.06, 0.13, 0.12, 9, 0.3, '246,190,50'); P(-Math.PI / 2, 0.1, 0.1, 0.09, 10, 0.25, '255,250,255');
      }
      void ss; void TAU;
    }} /><Grain o={0.05} dark />
  </AbsoluteFill>
);
