import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, wave} from '../lib';
import {C2, Cv, Grain, ring, rnd, TAU} from './k13';
/** sapuan cat minyak tebal dengan kilau */
const st = (c: C2, x: number, y: number, l: number, w: number, a: number, r0: number, g0: number, b0: number, v: number) => { const k = (v - 0.5) * 46, co = Math.cos(a), si = Math.sin(a); c.lineCap = 'round'; c.strokeStyle = `rgb(${r0 + k | 0},${g0 + k | 0},${b0 + k | 0})`; c.lineWidth = w; c.beginPath(); c.moveTo(x - co * l / 2, y - si * l / 2); c.quadraticCurveTo(x - si * w * 0.3, y + co * w * 0.3, x + co * l / 2, y + si * l / 2); c.stroke(); c.strokeStyle = `rgba(255,250,225,${0.16 + 0.2 * v})`; c.lineWidth = w * 0.18; c.beginPath(); c.moveTo(x - co * l * 0.45 - si * -w * 0.28, y - si * l * 0.45 - co * w * 0.28); c.lineTo(x + co * l * 0.4 + si * w * 0.28, y + si * l * 0.4 - co * w * 0.28); c.stroke(); };
const r = rnd(53);
const WT = ring(900).map(() => ({x: r(-60, 1980), y: 330 + r() ** 0.85 * 780, v: r(), k: r(), p: r()})).sort((a, b) => a.y - b.y), SK = ring(330).map(() => ({x: r(-40, 1960), y: r(-20, 250), v: r(), a: r(-0.3, 0.2)})), BK = ring(300).map(() => ({x: r(-40, 1960), y: 205 + r(130), v: r(), a: r(-2, -1), k: r()}));
const FL = ring(17).flatMap((i) => { const row = i % 3, x = -480 + Math.floor(i / 3) * 178 + row * 42, y = -46 - (2 - row) * 46 + Math.abs(x) * 0.02; return [{x, y, row, sd: i * 31 + 5, s: 1 + row * 0.12, p: r(), red: i % 5 === 2}]; }).sort((a, b) => a.row - b.row);
const HULL = (x: number) => 64 - 0.00034 * x * x;
export const X0641FloatingFlowerBoat: React.FC = () => (
  <AbsoluteFill style={{background: '#4f8f86'}}><Cv draw={(c, t) => {
    for (const s of SK) { const q = s.y / 250; st(c, s.x + 10 * wave(t, 1, s.y / 400), s.y, 96, 24, s.a, 250 - 20 * q, 190 + 36 * q, 120 + 60 * q, s.v); }
    for (const s of BK) { const q = (s.y - 205) / 130; st(c, s.x, s.y + (s.k > 0.8 ? -40 * s.v : 0), 44, 17, s.a + 0.1 * wave(t, 1, s.k), 70 + 50 * s.k, 128 + 36 * s.k - 30 * q, 74 + 20 * s.k, s.v); }
    for (const [x, s] of [[180, 1], [420, 0.8], [1500, 0.9], [1760, 1.15], [1100, 0.7]]) { for (let i = 0; i < 9; i++) st(c, x + i * 3 * s, 300 - i * 20 * s, 26, 9, -1.4, 110, 82, 56, (i % 3) / 2); for (let i = 0; i < 11; i++) { const a = i * 0.57 + 0.1 * wave(t, 1, i * 0.1 + x / 999); for (let k = 1; k < 4; k++) st(c, x + 26 * s + Math.cos(a) * 24 * k * s, 118 - (s - 1) * 190 + Math.sin(a) * 15 * k * s + k * k * 2, 32 * s, 9, a + k * 0.16, 60 + 20 * k, 118 + 14 * k, 60, ((i + k) % 4) / 3); } }
    const bx = 860 + 16 * wave(t, 1), by = 690 + 9 * wave(t, 1, 0.2), ro = 0.012 * wave(t, 1, 0.1);
    for (const w of WT) { const q = (w.y - 330) / 780, x = w.x + (26 + 30 * q) * wave(t, 1, w.p), y = w.y + 5 * wave(t, 2, w.p); const dx = Math.abs(x - bx), dep = y - by - 70, rf = dx < 620 - dep * 0.6 && dep > -60 && dep < 330, sun = Math.abs(x - 1480) < 130 + 190 * q; let [R, G, B] = [64 + 34 * (1 - q), 138 + 26 * (1 - q), 132 - 24 * q]; if (w.k > 0.72) { R += 50; G += 40; B += 14; } if (sun && w.k > 0.38) { R = 250; G = 206; B = 128; } if (rf && w.k > 0.22) { if (dep < 90) { R = 92; G = 62; B = 44; } else { R = 226; G = 168; B = 46; if (w.v > 0.72) { R = 70; G = 112; B = 62; } } } st(c, x, y, 46 + 74 * q, 9 + 17 * q, 0.06 * wave(t, 1, w.p), R, G, B, w.v); }
    c.save(); c.translate(bx, by); c.rotate(ro);
    const h = mulberry32(8); c.fillStyle = '#3c2417'; c.beginPath(); c.moveTo(-660, -62); c.quadraticCurveTo(0, 76, 660, -72); c.quadraticCurveTo(560, 92, 380, 100); c.lineTo(-380, 104); c.quadraticCurveTo(-570, 90, -660, -62); c.fill();
    for (let j = 0; j < 5; j++) for (let i = 0; i < 24; i++) { const x = -590 + i * 51 + h() * 12; const top = 4 - 0.00018 * x * x + 34 * 0; const y = top - 0.00002 * x * x + 12 + j * 19 - Math.abs(x) * 0.018 * j; if (Math.abs(x) > 590 - j * 38) continue; st(c, x, y, 66, 18, -0.00032 * x, [150, 128, 176, 110, 92][j], [92, 72, 62, 64, 50][j], [56, 44, 40, 40, 34][j], h()); }
    for (const p of FL) { const g = mulberry32(p.sd), sw = 0.03 * wave(t, 1, p.p), x0 = p.x, y0 = p.y; c.save(); c.translate(x0, y0); c.scale(p.s, p.s); for (let i = 0; i < 6; i++) st(c, -18 + i * 7, 16, 34, 9, 1.57, p.red ? 64 : 178, p.red ? 104 : 86, p.red ? 128 : 50, i / 6); c.rotate(sw); for (let i = 0; i < 20; i++) { const a = g() * TAU, q = Math.sqrt(g()); st(c, Math.cos(a) * 52 * q, -44 + Math.sin(a) * 40 * q, 22, 9, a, 62, 122, 58, g()); } for (let i = 0; i < 40; i++) { const a = g() * TAU, q = Math.sqrt(g()), y = -56 + Math.sin(a) * 42 * q, l = g(); st(c, Math.cos(a) * 58 * q, y, 13, 12, g() * 3, p.red ? 222 : 250, p.red ? 54 : 190 - (y + 100) * 0.35, p.red ? 52 : 34, l); } c.restore(); }
    for (let i = 0; i < 25; i++) { const x = -610 + i * 51; st(c, x, 6 - 0.00021 * x * x + 2, 62, 14, -0.0004 * x, 196, 132, 78, h()); }
    for (let i = 0; i < 6; i++) st(c, -640 + i * 4, -60 + i * 6, 30, 16, 0.6, 196, 48, 44, h()); for (let i = 0; i < 6; i++) st(c, 640 - i * 4, -66 + i * 6, 30, 16, -0.6, 196, 48, 44, h());
    st(c, 560, -120, 330, 9, -1.12, 120, 88, 52, 0.7); c.restore(); void HULL;
  }} /><Grain o={0.06} /></AbsoluteFill>
);
