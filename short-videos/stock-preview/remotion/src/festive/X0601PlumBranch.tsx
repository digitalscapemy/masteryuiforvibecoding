import React from 'react';
import {AbsoluteFill} from 'remotion';
import {wave} from '../lib';
import {bez, Cv, fr, Fibre, Grain, ink, pol, ring, rnd, ss, TAU, Vig, wash} from './k13';
const B = [bez([1990, 930], [1600, 860], [1500, 560], [1010, 430], 40), bez([1480, 660], [1330, 560], [1260, 330], [1040, 190], 26), bez([1240, 510], [1120, 560], [960, 640], [800, 600], 24), bez([1690, 830], [1600, 620], [1660, 380], [1500, 170], 28), bez([1620, 560], [1700, 470], [1760, 380], [1830, 210], 20)];
const WD = [(s: number) => 62 * (1 - s) ** 0.7 + 7, (s: number) => 26 * (1 - s) + 4, (s: number) => 18 * (1 - s) + 4, (s: number) => 26 * (1 - s) + 4, (s: number) => 14 * (1 - s) + 3];
const r = rnd(8);
const FL = ring(40).map((i) => { const b = B[i % 5], k = Math.floor((0.28 + r(0.72)) * (b.length - 1)), p = b[k]; return {x: p[0] + r(-34, 34), y: p[1] + r(-34, 34), s: r(30, 50), a: r(TAU), p: r(), q: r(0.55, 1), sd: i * 7 + 3, hue: r() > 0.25 ? '196,26,48' : '226,96,110'}; });
const DR = ring(26).map(() => ({x: r(300, 1900), p: r(), s: r(9, 17), w: r(40, 120), k: 1 + Math.floor(r(2))}));
export const X0601PlumBranch: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 30% 35%, #fbf3e2, #ead9ba)'}}>
    <Fibre o={0.16} />
    <Cv draw={(c, t) => {
      for (const [x, y, a, b, k] of [[1500, 980, 700, 120, 0.05], [1760, 300, 420, 190, 0.035], [420, 1010, 620, 70, 0.04]]) wash(c, x + 24 * wave(t, 1, x / 999), y, a, b, -0.06, '70,76,90', x, k, 8, 0.03);
      wash(c, 330, 250, 92, 92, 0, '206,52,40', 4, 0.17, 8, 0.1);
      const sw = (p: [number, number][]) => p.map(([x, y]) => [x + wave(t, 1, y / 2600) * (1990 - x) * 0.007, y + wave(t, 2, x / 2400) * (1990 - x) * 0.005] as [number, number]);
      B.forEach((b, i) => ink(c, sw(b), WD[i], 11 + i, i % 2 ? '44,36,38' : '26,22,26', 0.75));
      for (const f of FL) {
        const q = fr(t + f.p), g = ss(0, 0.16, q), fall = ss(0.86, 0.98, q), [X, Y] = sw([[f.x, f.y]])[0]; if (g < 0.01) continue;
        for (let k = 0; k < 5; k++) { const ph = ss(0.86 + k * 0.022, 0.9 + k * 0.022, q), a = f.a + (k * TAU) / 5 + wave(t, 1, f.p) * 0.05, op = (0.35 + 0.65 * g) * f.s, [dx, dy] = pol(op * 0.58, a); if (ph > 0.98) continue; wash(c, X + dx, Y + dy * f.q, op * 0.52 * (1 - ph), op * 0.46 * (1 - ph), a, f.hue, f.sd + k, 0.17, 6, 0.45); }
        c.strokeStyle = `rgba(60,10,18,${0.8 * g * (1 - fall)})`; c.lineWidth = 1.7; for (let k = 0; k < 11; k++) { const a = f.a + k * 0.571, l = f.s * (0.3 + 0.16 * (k % 3)) * g; c.beginPath(); c.moveTo(X, Y); c.lineTo(X + Math.cos(a) * l, Y + Math.sin(a) * l * f.q); c.stroke(); c.fillStyle = `rgba(226,170,40,${g * (1 - fall)})`; c.beginPath(); c.arc(X + Math.cos(a) * l, Y + Math.sin(a) * l * f.q, 3.1, 0, TAU); c.fill(); }
      }
      for (const d of DR) { const q = fr(t * d.k + d.p), a = Math.min(1, 8 * q, 8 * (1 - q)); wash(c, d.x - q * 420 + Math.sin(q * 9 + d.p * 6) * d.w, 180 + q * 940, d.s, d.s * (0.35 + 0.5 * Math.abs(Math.sin(q * 14 + d.p * 9))), q * 9, '202,40,62', 90, 0.16 * a, 5, 0.3 * a); }
    }} />
    <Grain o={0.07} /><Vig o={0.28} c="110,70,30" r={50} />
  </AbsoluteFill>
);
