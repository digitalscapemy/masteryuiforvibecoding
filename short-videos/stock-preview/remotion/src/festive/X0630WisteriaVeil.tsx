import React from 'react';
import {AbsoluteFill} from 'remotion';
import {wave} from '../lib';
import {C2, Cv, Grain, ring, rnd, TAU, Vig} from './k13';
const r = rnd(29);
/** satu kuntum satin stitch: benang selari */
const RC = ring(17).map((i) => ({x: 20 + i * 118 + r(-26, 26), y: 84 + r(50), l: 420 + 330 * Math.sin(i * 1.9) ** 2 * (i % 2 ? 1 : 0.6) + r(60), p: i * 0.07, k: Math.floor(r(3)), sd: i})).sort((a, b) => a.l - b.l);
const COL = [['#4b2a86', '#7a52c0', '#b394ea', '#ece0ff'], ['#3a2a90', '#6a62cc', '#a4a8f0', '#e6eaff'], ['#6a2a80', '#a052b8', '#d494de', '#fae0fa']];
const stitch = (c: C2, x: number, y: number, a: number, w: number, h: number, col: string[], s: number) => { c.save(); c.translate(x, y); c.rotate(a); c.lineCap = 'round'; const n = 7; for (let i = 0; i < n; i++) { const q = (i + 0.5) / n * 2 - 1, L = Math.sqrt(1 - q * q); c.strokeStyle = col[Math.min(3, Math.floor((i / n) * 3 + s))]; c.lineWidth = (2 * w) / n * 1.06; c.beginPath(); c.moveTo(q * w, -L * h); c.lineTo(q * w + 1.5, L * h); c.stroke(); } c.restore(); };
const LV = ring(64).map(() => ({x: r(-30, 1950), y: r(-20, 175), a: r(-2.4, 2.4), l: r(60, 108), p: r(), c: Math.floor(r(3))})), GR = ['#5b7a3c', '#7e9a4c', '#456436'];
export const X0630WisteriaVeil: React.FC = () => (
  <AbsoluteFill style={{background: '#dfe3d2'}}><AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(0deg,rgba(90,100,80,.16) 0 1.5px,transparent 1.5px 6px),repeating-linear-gradient(90deg,rgba(90,100,80,.16) 0 1.5px,transparent 1.5px 6px)'}} />
    <Cv draw={(c, t) => {
      for (const k of RC) { const n = Math.floor(k.l / 19), P = (q: number) => { const b = (34 * wave(t, 1, k.p - q * 0.35) + 9 * wave(t, 2, k.p * 2 - q * 0.5)) * q ** 1.4; return [k.x + b, k.y + q * k.l]; };
        c.strokeStyle = '#6a7a40'; c.lineWidth = 5; c.beginPath(); for (let i = 0; i <= n; i++) { const [x, y] = P(i / n); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
        c.shadowColor = 'rgba(40,30,70,.0)'; for (let i = 0; i < n; i++) { const q = (i + 1) / n, [x, y] = P(q), W0 = 50 * Math.sin(Math.min(1, 0.18 + (1 - q) * 1.05) * 1.57) + 6, m = i % 2 ? 3 : 4; for (let j = 0; j < m; j++) { const u = (j - (m - 1) / 2) / 1.6, X = x + u * W0 * 0.78, Y = y + Math.abs(u) * 8 + ((i * 7 + j * 5) % 7), s = 0.55 + 0.5 * (1 - q); c.fillStyle = 'rgba(50,40,80,.2)'; c.beginPath(); c.ellipse(X + 4, Y + 6, 15 * s, 13 * s, 0, 0, TAU); c.fill(); stitch(c, X, Y, u * 0.7 + 0.05 * wave(t, 2, k.p + q), 15 * s, 13 * s, COL[k.k], q * 0.6); stitch(c, X + u * 3, Y + 7 * s, 1.57 + u * 0.5, 7.5 * s, 8.5 * s, [COL[k.k][0], COL[k.k][1], COL[k.k][2], '#ffe9a0'], 0); } } }
      c.lineCap = 'round'; for (const [d, w] of [[0, 30], [16, 19]] as [number, number][]) for (let j = 0; j < 9; j++) { c.strokeStyle = ['#6b4a34', '#8a6446', '#573a28', '#a07c58'][j % 4]; c.lineWidth = w / 7; c.beginPath(); for (let x = -20; x <= 1940; x += 20) { const y = 66 + d * 3.2 + 22 * Math.sin(x / 150 + d * 0.16) + (j - 4) * w / 9 + Math.sin(x / 24 + j) * 2; x > -20 ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
      for (const l of LV) { c.save(); c.translate(l.x, l.y); c.rotate(l.a + 0.09 * wave(t, 1, l.p)); for (const s of [-1, 1]) for (let i = 0; i < 12; i++) { const q = i / 12, w = Math.sin(Math.min(1, q + 0.1) * Math.PI) ** 0.7 * l.l * 0.24; c.strokeStyle = s < 0 ? GR[l.c] : GR[(l.c + 1) % 3]; c.lineWidth = l.l / 12 * 0.95; c.beginPath(); c.moveTo(0, q * l.l); c.lineTo(s * w, q * l.l + w * 0.75); c.stroke(); } c.strokeStyle = '#d6dc9a'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, l.l); c.stroke(); c.restore(); }
    }} /><Grain o={0.06} dark /><Vig o={0.3} c="70,60,80" /></AbsoluteFill>
);
