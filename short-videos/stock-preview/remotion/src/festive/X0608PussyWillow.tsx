import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, wave} from '../lib';
import {bez, Cv, fr, Grain, ring, rnd, ss, TAU, Vig} from './k13';
type P = [number, number];
const BR: {p: P[]; w: number; z: number}[] = [
  {p: bez([300, 1160], [420, 800], [560, 420], [860, -60], 60), w: 24, z: 1}, {p: bez([360, 1160], [300, 760], [240, 420], [330, -60], 60), w: 20, z: 1}, {p: bez([330, 1160], [560, 900], [900, 690], [1190, 420], 60), w: 17, z: 1}, {p: bez([240, 1160], [120, 800], [90, 500], [-40, 200], 50), w: 16, z: 0.6}, {p: bez([420, 1160], [620, 700], [720, 420], [1080, 120], 50), w: 11, z: 0.45}];
const r = rnd(31);
const BUD = BR.flatMap((b, k) => ring(k > 2 ? 7 : 8).map((i) => { const q = Math.floor((0.24 + (i / 8) * 0.72 + r(0.03)) * (b.p.length - 2)), A = b.p[q], B = b.p[q + 1], side = i % 2 ? 1 : -1; return {k, i: q, a: Math.atan2(B[1] - A[1], B[0] - A[0]) + side * r(0.34, 0.55), side, l: (150 - i * 5) * r(0.85, 1.1) * (k > 2 ? 0.7 : 1), p: r(), sd: Math.floor(r(9999)), z: b.z}; })).sort((a, b) => a.z - b.z);
const DUST = ring(46).map(() => ({x: r(1920), p: r(), y: r(1080), s: r(1.2, 3.6)}));
export const X0608PussyWillow: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(115deg,#8b2b28 0%,#a9463c 34%,#c98d78 70%,#dcb9a6 100%)'}}>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 78% 24%,rgba(255,236,214,.7),rgba(255,236,214,0) 50%)'}} />
    <Cv draw={(c, t) => {
      const sway = (p: P): P => { const k = (1160 - p[1]) / 1160; return [p[0] + 26 * k * k * wave(t, 1, 0.1 + p[0] / 6000), p[1] + 7 * k * wave(t, 2, p[0] / 3000)]; };
      for (const b of [...BR].sort((a, q) => a.z - q.z)) { const p = b.p.map(sway); for (const [o, w, col] of [[0, 1, b.z < 1 ? '#6b3f35' : '#4a2018'], [-0.2, 0.5, b.z < 1 ? '#875548' : '#7c3a28'], [-0.3, 0.14, '#c98468']] as [number, number, string][]) { c.strokeStyle = col; c.lineCap = 'round'; for (let i = 0; i < p.length - 1; i++) { const w0 = b.w * (1 - 0.72 * (i / p.length)); c.lineWidth = w0 * w; c.beginPath(); c.moveTo(p[i][0] + o * w0, p[i][1] + o * w0); c.lineTo(p[i + 1][0] + o * w0, p[i + 1][1] + o * w0); c.stroke(); } }
        for (const d of BUD) if (BR[d.k] === b) {
          const [x, y] = p[d.i], q = fr(t + d.p), g = 0.34 + 0.66 * (ss(0, 0.45, q) * (1 - ss(0.72, 1, q))), L = d.l * g, a = d.a + 0.05 * wave(t, 1, d.p), R = mulberry32(d.sd); c.save(); c.translate(x, y); c.rotate(a + Math.PI / 2);
          const wd = L * 0.27, gr = c.createRadialGradient(-wd * 0.3, -L * 0.62, 2, 0, -L * 0.45, L * 0.62); gr.addColorStop(0, '#fbfaf6'); gr.addColorStop(0.55, '#c9c8c8'); gr.addColorStop(1, '#86808a'); c.fillStyle = gr; c.beginPath(); c.ellipse(0, -L * 0.48, wd * 0.86, L * 0.48, 0, 0, TAU); c.fill();
          const n = b.z < 1 ? 150 : 330; for (let i = 0; i < n; i++) { const v = i / n, u = R() * 2 - 1, e = Math.sin(Math.min(1, v * 0.97 + 0.04) * Math.PI) ** 0.62, hx = u * wd * e, hy = -L * v * 0.97, h = L * (0.13 + 0.08 * R()), lx = u * h * 0.62 + 2.2 * wave(t, 3, d.p + v), li = Math.floor(165 + 90 * (0.5 - 0.5 * u) * (0.6 + 0.4 * R())); c.strokeStyle = `rgba(${li},${li},${li + 6},${0.55 + 0.35 * R()})`; c.lineWidth = L * 0.008 + 0.5; c.beginPath(); c.moveTo(hx, hy); c.quadraticCurveTo(hx + lx * 0.3, hy - h * 0.6, hx + lx, hy - h); c.stroke(); }
          const o = ss(0.3, 0.8, g); for (const k of [-1, 1]) { c.save(); c.scale(k, 1); c.rotate(-(0.06 + 0.5 * o) ); const g2 = c.createLinearGradient(-wd, 0, 0, 0); g2.addColorStop(0, '#571b12'); g2.addColorStop(1, '#a84a30'); c.fillStyle = g2; c.beginPath(); c.moveTo(2, 4); c.bezierCurveTo(-d.l * 0.17, -4, -d.l * 0.2, -d.l * 0.26, -d.l * 0.05, -d.l * 0.36); c.bezierCurveTo(-d.l * 0.04, -d.l * 0.2, 0, -d.l * 0.1, 2, 4); c.fill(); c.strokeStyle = 'rgba(255,200,170,.45)'; c.lineWidth = 1.5; c.stroke(); c.restore(); }
          c.restore();
        } }
      for (const d of DUST) { const q = fr(t + d.p); c.fillStyle = `rgba(255,248,236,${0.55 * Math.sin(q * Math.PI)})`; c.beginPath(); c.arc(d.x + q * 160 + 20 * Math.sin(q * 12), d.y - q * 190, d.s, 0, TAU); c.fill(); }
    }} /><Grain o={0.05} /><Vig o={0.35} c="60,10,10" />
  </AbsoluteFill>
);
