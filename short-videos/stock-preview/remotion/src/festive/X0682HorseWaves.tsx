import React from 'react';
import {AbsoluteFill} from 'remotion';
import {wave} from '../lib';
import {C2, Cv, fr, Grain, ring, rnd, spline, TAU, Vig} from './k13';
type P = [number, number];
const r = rnd(92);
/** titik dalam siluet kuda: disampel dari poligon badan; kaki dikira berasingan */
const BODY: P[] = [[-150, -10], [-165, -60], [-120, -92], [-40, -84], [40, -92], [90, -110], [130, -170], [160, -214], [176, -240], [188, -218], [214, -196], [256, -150], [262, -134], [244, -122], [206, -140], [180, -140], [160, -90], [150, -30], [110, 6], [40, -4], [-60, 4], [-110, 22]];
const inside = (x: number, y: number) => { let k = false; for (let i = 0, j = BODY.length - 1; i < BODY.length; j = i++) { const [a, b] = BODY[i], [c, d] = BODY[j]; if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) k = !k; } return k; };
const BP = (() => { const o: {x: number; y: number; s: number; p: number}[] = []; while (o.length < 560) { const x = r(-170, 265), y = r(-242, 24); if (inside(x, y)) o.push({x, y, s: r(2.2, 6), p: r()}); } return o; })();
const LP = ring(4).flatMap((l) => ring(62).map(() => ({l, q: r(), o: r(-1, 1), s: r(2, 5), p: r()}))), MN = ring(130).map(() => ({q: r(), v: r(), s: r(1.8, 4.5), p: r(), k: r() > 0.45 ? 0 : 1}));
const HS = [{x: 1150, y: 690, s: 1.5, p: 0, d: 0}, {x: 640, y: 640, s: 1.12, p: 0.37, d: 1}, {x: 1560, y: 610, s: 0.98, p: 0.62, d: 2}, {x: 270, y: 600, s: 0.8, p: 0.15, d: 3}].reverse();
const COL = ['255,236,190', '250,196,120', '226,142,72', '176,98,54'];
const DU = ring(1500).map(() => ({x: r(), y: r() ** 1.6, p: r(), s: r(1.5, 7), k: 2 + Math.floor(r(3)), c: Math.floor(r(4))}));
const legPt = (l: number, q: number, g: number): P => { const b = l > 1, h: P = b ? [-128 + (l - 2) * 18, 0] : [112 + l * 20, -14], ph = g * TAU + (b ? 2.6 : 0) + (l % 2) * 0.7, a = (b ? -0.1 : 0.12) + 0.78 * Math.sin(ph), k = a - (b ? 0.35 : -0.05) - 0.85 * Math.max(0, Math.cos(ph)), L1 = 74, L2 = 92; if (q < 0.45) { const z = q / 0.45; return [h[0] + Math.sin(a) * L1 * z, h[1] + Math.cos(a) * L1 * z]; } const z = (q - 0.45) / 0.55; return [h[0] + Math.sin(a) * L1 + Math.sin(k) * L2 * z, h[1] + Math.cos(a) * L1 + Math.cos(k) * L2 * z]; };
const dot = (c: C2, x: number, y: number, s: number) => { c.moveTo(x + s, y); c.arc(x, y, s, 0, TAU); };
export const X0682HorseWaves: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg,#3a2130 0%,#8a4636 34%,#d98a4a 62%,#8c5230 76%,#3c2218 100%)'}}><Cv draw={(c, t) => {
    const sg = c.createRadialGradient(1330, 520, 10, 1330, 520, 760); sg.addColorStop(0, 'rgba(255,232,170,.95)'); sg.addColorStop(0.13, 'rgba(255,214,140,.6)'); sg.addColorStop(1, 'rgba(255,190,110,0)'); c.fillStyle = sg; c.fillRect(0, 0, 1920, 1080);
    for (let k = 0; k < 3; k++) { const P1: P[] = ring(15).map((i) => [i * 150 - 90, 700 + k * 40 - [70, 48, 26][k] * Math.abs(Math.sin(i * 0.7 + k * 1.3))]); c.fillStyle = ['rgba(120,62,50,.6)', 'rgba(92,46,36,.7)', 'rgba(66,34,24,.85)'][k]; c.fill(new Path2D(spline(P1) + 'V1100H-90Z')); }
    for (let col = 0; col < 4; col++) { c.fillStyle = `rgba(${COL[col]},.34)`; c.beginPath(); for (const d of DU) if (d.c === col) { const q = fr(d.x - t * d.k * 0.5 * (d.k % 2 ? 2 : 1)); const x = q * 2300 - 190, y = 905 - d.y * 300 * (0.5 + 0.5 * Math.sin(q * 9 + d.p * 6)) + 30 * Math.sin(q * 14 + d.p * 9); dot(c, x, y, d.s * (1 + d.y)); } c.fill(); }
    for (const h of HS) { const g = t * 6 + h.p, bob = -20 * Math.sin(g * TAU) - 6, ti = 0.06 * Math.cos(g * TAU), C = Math.cos(ti), S = Math.sin(ti), X = h.x + 40 * wave(t, 1, h.p), al = [1, 0.8, 0.72, 0.55][h.d]; const put = (x: number, y: number): P => [X + (x * C - y * S) * h.s, h.y + bob * h.s + (x * S + y * C) * h.s];
      // siluet lembut supaya bentuk jelas
      c.fillStyle = `rgba(70,30,20,${0.62 * al})`; c.beginPath(); BODY.forEach((p, i) => { const q = put(...p); i ? c.lineTo(...q) : c.moveTo(...q); }); c.fill(); c.strokeStyle = `rgba(70,30,20,${0.62 * al})`; c.lineCap = 'round'; c.lineJoin = 'round'; for (let l = 0; l < 4; l++) { c.beginPath(); c.lineWidth = 24 * h.s; c.moveTo(...put(...legPt(l, 0, g))); c.lineTo(...put(...legPt(l, 0.45, g))); c.stroke(); c.lineWidth = 13 * h.s; c.beginPath(); c.moveTo(...put(...legPt(l, 0.45, g))); c.lineTo(...put(...legPt(l, 1, g))); c.stroke(); }
      const B: [number, number, number][][] = [[], [], [], []]; for (const p of BP) { const [x, y] = put(p.x + 5 * wave(t, 3, p.p), p.y + 4 * wave(t, 4, p.p + 0.2)); B[Math.min(3, Math.max(0, Math.floor((p.y + 240) / 72 + p.p * 1.2)))].push([x, y, p.s * h.s * 0.78]); } for (const p of LP) { const [x, y] = legPt(p.l, p.q, g), w = (1 - p.q) * 11 + 4, [a, b] = put(x + p.o * w, y + p.o * 3); B[p.p > 0.5 ? 2 : 3].push([a, b, p.s * h.s * 0.72]); }
      for (const p of MN) { const u = fr(p.v + t * 4 * (p.k ? 1 : 1)); let x, y; if (p.k === 0) { const bx = 168 - 92 * p.q, by = -214 + 116 * p.q; x = bx - u * 120; y = by - 10 - 20 * Math.sin(u * 3) + 14 * Math.sin(u * 8 + p.p * 6 + g * TAU); } else { x = -160 - u * 190; y = -62 - 26 * Math.sin(u * 3) + (p.q - 0.5) * 40 * u * 1.4 + 14 * Math.sin(u * 7 + g * TAU); } const [a, b] = put(x, y); B[p.p > 0.6 ? 0 : 1].push([a, b, p.s * h.s * (1 - u) + 0.6]); }
      B.forEach((q, i) => { c.fillStyle = `rgba(${COL[i]},${0.92 * al})`; c.beginPath(); q.forEach((z) => dot(c, ...z)); c.fill(); }); const e = put(206, -176); c.fillStyle = '#2a120c'; c.beginPath(); dot(c, e[0], e[1], 5 * h.s); c.fill(); }
    for (let col = 0; col < 2; col++) { c.fillStyle = `rgba(${COL[col]},.2)`; c.beginPath(); for (let i = 0; i < 260; i++) { const d = DU[i * 3 + col], q = fr(d.p - t * (2 + (i % 2))); dot(c, q * 2300 - 190, 960 - d.y * 130 + 26 * Math.sin(q * 11 + i), d.s * 2.3); } c.fill(); }
  }} /><Grain o={0.08} /><Vig o={0.45} c="30,10,10" /></AbsoluteFill>
);
