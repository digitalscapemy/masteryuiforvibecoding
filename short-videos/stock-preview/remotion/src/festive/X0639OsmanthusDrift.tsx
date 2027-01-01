import React from 'react';
import {AbsoluteFill} from 'remotion';
import {wave} from '../lib';
import {Cv, fr, Grain, ring, rnd, TAU, Vig} from './k13';
const r = rnd(71);
const PT = ring(2600).map((i) => { const arm = i % 3, q = r() ** 0.7; return {arm, q, off: (r() + r() - 1) * (0.28 + 0.4 * q), y: (r() + r() - 1), s: r(3.2, 8) * (0.6 + 0.7 * q), p: r(), k: r() > 0.3 ? 1 : 2, a: r(TAU), c: Math.floor(r(4))}; });
const COL = ['#ffd75a', '#ffb52e', '#fff0b0', '#f59a1c'];
const ST: HTMLCanvasElement[] = [];
const stamp = () => { if (ST.length) return ST; for (const col of COL) { const e = document.createElement('canvas'); e.width = e.height = 64; const c = e.getContext('2d')!; c.translate(32, 32); for (let i = 0; i < 4; i++) { c.rotate(TAU / 4); const g = c.createLinearGradient(0, 0, 0, -30); g.addColorStop(0, '#c46a10'); g.addColorStop(0.5, col); g.addColorStop(1, '#fff6cf'); c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-15, -6, -15, -29, 0, -29); c.bezierCurveTo(15, -29, 15, -6, 0, 0); c.fill(); } c.fillStyle = '#a8500c'; c.beginPath(); c.arc(0, 0, 4, 0, TAU); c.fill(); ST.push(e); } return ST; };
export const X0639OsmanthusDrift: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(150deg,#0f2f2a,#17463a 45%,#081a1c)'}}><AbsoluteFill style={{background: 'radial-gradient(ellipse at 66% 50%,rgba(255,190,70,.42),rgba(255,190,70,0) 44%)'}} />
    <Cv draw={(c, t) => { const S = stamp(), cx = 1270, cy = 540, tl = 0.5;
      const L = PT.map((p) => { const q = fr(p.q + t * p.k * 0 + 0), R = 70 + q ** 0.9 * 1120 * (1 + 0.03 * wave(t, 1, p.p)), a = p.arm * TAU / 3 + 5.6 * q ** 0.6 + p.off + TAU * t + 0.05 * wave(t, 2, p.p); const h = (p.y * (60 + 170 * q) + 46 * Math.sin(a * 2 + q * 5)) * 0.9; const x = Math.cos(a) * R, z = Math.sin(a) * R; return {x: cx + x, y: cy + z * tl + h * 0.86 - x * 0.12, z: z / 1000, p}; }).sort((a, b) => a.z - b.z);
      for (const o of L) { const s = o.p.s * (1.5 + o.z * 1.25); if (o.x < -40 || o.x > 1960 || o.y < -40 || o.y > 1120 || s < 1) continue; const a = o.p.a + TAU * t * (o.p.p > 0.5 ? 1 : -1) * o.p.k, f = 0.35 + 0.65 * Math.abs(Math.cos(a * 1 + o.p.p * 6)); c.globalAlpha = Math.min(1, 0.45 + 0.5 * (o.z + 0.7)) * Math.min(1, o.p.q * 14); c.save(); c.translate(o.x, o.y); c.rotate(a); c.scale(1, f); c.drawImage(S[o.p.c], -s * 1.5, -s * 1.5, s * 3, s * 3); c.restore(); }
    }} /><Grain o={0.05} /><Vig o={0.5} c="2,12,12" /></AbsoluteFill>
);
