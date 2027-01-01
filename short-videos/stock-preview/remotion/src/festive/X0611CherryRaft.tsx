import React from 'react';
import {AbsoluteFill} from 'remotion';
import {wave} from '../lib';
import {Cv, fr, Grain, pol, ring, rnd, spline, TAU, Vig} from './k13';
type ST = [number, number, number, number];
const STN: ST[] = [[430, 330, 150, 2], [760, 760, 190, 5], [1060, 250, 95, 9], [250, 860, 105, 12], [1500, 900, 120, 15]];
const r = rnd(41), shape = (R: number, sd: number) => { const q = rnd(sd); return spline(ring(13).map((i) => { const a = (i / 13) * TAU, k = R * (0.86 + q(0.26)); return [Math.cos(a) * k, Math.sin(a) * k * 0.86] as [number, number]; }), true); };
const SP = STN.map((s) => shape(s[2], s[3])), SI = STN.map((s) => shape(s[2] * 0.72, s[3] + 1)), SL = STN.map((s) => shape(s[2] * 0.4, s[3] + 2));
/** aliran: garis arus melencong keliling batu */
const flow = (x: number, y0: number): number => { let y = y0; for (const [sx, sy, R] of STN) { const dx = x - sx, dy = y0 - sy, e = Math.exp(-(dx * dx) / (R * R * 1.9)), side = dy >= 0 ? 1 : -1, need = R * 1.12 - Math.abs(dy); y += side * e * Math.max(0, need + 46 * Math.exp(-Math.abs(dy) / (R * 1.3))) * (need > -R ? 1 : 0.3); } return y; };
const PT = ring(1150).map(() => { const core = r() < 0.72, y = core ? 540 + (r() + r() + r() - 1.5) * 330 : r(-40, 1120); return {y, p: r(), s: r(11, 21), a: r(TAU), sp: Math.round(r(-2, 2)), c: Math.floor(r(4)), ph: r()}; });
const LN = ring(64).map((i) => ({y: -30 + i * 18 + r(14), p: r(), l: r(0.1, 0.26), w: r(1.2, 4)}));
const COL = ['#ffd9e2', '#fbbccc', '#f59bb3', '#fff0f2'];
const P2 = new Map<number, Path2D>();
export const X0611CherryRaft: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(150deg,#17486b,#0d2f4f 55%,#0a2440)'}}>
    <Cv draw={(c, t) => {
      for (let i = 0; i < 9; i++) { const g = c.createRadialGradient(0, 0, 10, 0, 0, 330); g.addColorStop(0, 'rgba(70,150,170,.2)'); g.addColorStop(1, 'rgba(70,150,170,0)'); c.save(); c.translate(200 + i * 210 + 50 * wave(t, 1, i * 0.3), 250 + ((i * 397) % 640)); c.scale(1.5, 0.6); c.fillStyle = g; c.fillRect(-330, -330, 660, 660); c.restore(); }
      c.lineCap = 'round'; for (const l of LN) for (const k of [0, 0.5]) { const q = fr(t + l.p + k), x0 = -500 + q * 2900, n = 16; c.strokeStyle = `rgba(190,232,240,${0.2 * Math.sin(q * Math.PI)})`; c.lineWidth = l.w; c.beginPath(); for (let i = 0; i <= n; i++) { const x = x0 + (i / n) * l.l * 1900, y = flow(x, l.y) + 5 * Math.sin(x / 90 + l.p * 9); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
      STN.forEach(([x, y, R], i) => { c.save(); c.translate(x, y); c.fillStyle = 'rgba(2,14,28,.42)'; c.translate(18, 26); c.fill(new Path2D(SP[i])); c.translate(-18, -26); c.fillStyle = '#49565c'; c.fill(new Path2D(SP[i])); c.translate(-R * 0.1, -R * 0.1); c.fillStyle = '#67767a'; c.fill(new Path2D(SI[i])); c.translate(-R * 0.1, -R * 0.1); c.fillStyle = '#879793'; c.fill(new Path2D(SL[i])); c.fillStyle = 'rgba(96,140,80,.55)'; for (let k = 0; k < 26; k++) { const [a, b] = pol(R * 0.72 * Math.sqrt(((k * 37) % 26) / 26), k * 2.4); c.beginPath(); c.arc(a, b, 3 + ((k * 7) % 9), 0, TAU); c.fill(); } c.restore(); for (let k = 0; k < 3; k++) { const q = fr(t * 2 + k / 3 + i * 0.2); c.strokeStyle = `rgba(214,240,246,${0.4 * (1 - q) * Math.min(1, q * 6)})`; c.lineWidth = 3.5; c.beginPath(); c.ellipse(x, y, R * (1.04 + q * 0.34), R * (0.92 + q * 0.3), 0, TAU * 0.3, TAU * 0.7); c.stroke(); } });
      for (const p of PT) { const q = fr(t + p.p), x = -120 + q * 2160, y = flow(x, p.y + 8 * wave(t, 2, p.ph)); const a = p.a + p.sp * q * TAU, b = (flow(x + 20, p.y) - flow(x - 20, p.y)) / 40; c.save(); c.translate(x, y); c.rotate(a + b); c.globalAlpha = Math.min(1, q * 14, (1 - q) * 14); c.fillStyle = 'rgba(4,20,40,.34)'; if (!P2.has(0)) P2.set(0, new Path2D('M0 1C-.9 .5 -.95 -.5 -.34 -1Q0 -.72 .34 -1C.95 -.5 .9 .5 0 1Z')); const s = p.s; c.save(); c.scale(s, s); c.translate(0.18, 0.28); c.fill(P2.get(0)!); c.restore(); c.scale(s * (0.84 + 0.16 * wave(t, 3, p.ph)), s); c.fillStyle = COL[p.c]; c.fill(P2.get(0)!); c.strokeStyle = 'rgba(226,90,130,.5)'; c.lineWidth = 0.07; c.beginPath(); c.moveTo(0, 0.9); c.lineTo(0, -0.2); c.moveTo(0, 0.8); c.lineTo(-0.35, -0.1); c.moveTo(0, 0.8); c.lineTo(0.35, -0.1); c.stroke(); c.restore(); }
    }} /><Grain o={0.05} /><Vig o={0.4} c="4,14,30" />
  </AbsoluteFill>
);
