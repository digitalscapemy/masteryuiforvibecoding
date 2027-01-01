import React from 'react';
import {TAU, useT} from '../lib';
import {cam, clamp, Cv, fr, lerp, seq} from './P0601StartCorral';

/** Stadium wireframe hijau bernafas dan berputar dalam ruang hitam. */
export const P0796WireStadiumMorph: React.FC = () => <Cv draw={(c, t) => {
  c.fillStyle = '#020604'; c.fillRect(0, 0, 1920, 1080); const gl = c.createRadialGradient(960, 660, 20, 960, 660, 900); gl.addColorStop(0, 'rgba(30,255,140,.17)'); gl.addColorStop(1, 'rgba(30,255,140,0)'); c.fillStyle = gl; c.fillRect(0, 0, 1920, 1080);
  const P = cam({x: 0, y: 4.9, z: -10.4, pitch: 0.37, f: 1480, cx: 960, cy: 590}), NA = 96, NR = 11, rt = (TAU * t) / 2, br = 0.5 + 0.5 * Math.sin(TAU * t);
  // simetri separuh pusingan: bentuk stadium (bujur) sama selepas 180 darjah
  const V = (a: number, k: number, y?: number) => { const f = k / (NR - 1), q = 2.15 + f * (1.75 + 0.5 * br), wv = 1 + 0.13 * Math.sin(a * 4 - TAU * 2 * t) * f, h = y ?? f * f * (1.55 + 0.85 * br) * wv + 0.16 * f * Math.sin(a * 12 + TAU * 3 * t), ex = 1.45; const x = Math.cos(a) * q * ex, z = Math.sin(a) * q; return P(x * Math.cos(rt) - z * Math.sin(rt), h, x * Math.sin(rt) + z * Math.cos(rt)); };
  const ln = (p: number[][], al: number, w: number) => { const z = p.reduce((s, q) => s + q[3], 0) / p.length, fog = clamp(1.5 - (z - 6) / 11, 0.14, 1); c.strokeStyle = `rgba(${Math.round(lerp(20, 190, al * fog))},255,${Math.round(lerp(110, 205, al * fog))},${al * fog})`; c.lineWidth = w; c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.stroke(); };
  // grid lantai
  for (let i = -12; i <= 12; i++) { const R2 = (x: number, z: number) => P(x * Math.cos(rt) - z * Math.sin(rt), -0.05, x * Math.sin(rt) + z * Math.cos(rt)); for (const q of [0, 1]) for (let j = -6; j < 6; j++) { const a = q ? R2(i * 0.9, j * 1.8) : R2(j * 1.8, i * 0.9), b = q ? R2(i * 0.9, (j + 1) * 1.8) : R2((j + 1) * 1.8, i * 0.9), d = Math.hypot(i * 0.9, (j + 0.5) * 1.8); if (a[3] < 1 || b[3] < 1) continue; ln([a, b], 0.2 * clamp(1.1 - d / 12), 1.2); } }
  const pulse = (a: number, k: number) => Math.pow(0.5 + 0.5 * Math.sin(a * 2 - TAU * 2 * t + k * 0.35), 7);
  for (let k = 0; k < NR; k++) for (let i = 0; i < NA; i++) { const a = (i / NA) * TAU, b = ((i + 1) / NA) * TAU, e = pulse(a, k); ln([V(a, k), V(b, k)], clamp((k === NR - 1 || k === 0 ? 0.8 : 0.34) + e * 0.6), k === NR - 1 || k === 0 ? 3.4 : 1.6 + e * 1.6); }
  for (let i = 0; i < NA; i += 1) { const a = (i / NA) * TAU, mj = i % 6 === 0; for (let k = 0; k < NR - 1; k++) { if (!mj && k % 2 && k > 0 && i % 2) continue; const e = pulse(a, k); ln([V(a, k), V(a, k + 1)], clamp((mj ? 0.6 : 0.22) + e * 0.5), mj ? 2.6 : 1.3); } if (mj) { const tp = V(a, NR - 1); ln([tp, V(a, NR - 1, 0)], 0.3, 1.8); // bumbung
      const f = 1, q = 2.15 + 1.75 + 0.5 * br; void f; const IN = (s: number, h: number) => { const x = Math.cos(a) * (q - s) * 1.45, z = Math.sin(a) * (q - s); return P(x * Math.cos(rt) - z * Math.sin(rt), h, x * Math.sin(rt) + z * Math.cos(rt)); }, hT = (1.55 + 0.85 * br) * (1 + 0.13 * Math.sin(a * 4 - TAU * 2 * t)) + 0.16 * Math.sin(a * 12 + TAU * 3 * t); ln([tp, IN(0.1, hT + 0.5), IN(1.25, hT + 0.66 + 0.25 * br)], 0.7, 2.4); } }
  // trek dalam: lorong & titik berlari
  for (let l = 0; l < 5; l++) { const q = 1.5 + l * 0.13; for (let i = 0; i < 72; i++) { const A = (s: number) => { const a = (s / 72) * TAU, x = Math.cos(a) * q * 1.45, z = Math.sin(a) * q; return P(x * Math.cos(rt) - z * Math.sin(rt), 0.02, x * Math.sin(rt) + z * Math.cos(rt)); }; ln([A(i), A(i + 1)], 0.55, 1.9); } const tail = 15; for (let j = 0; j < tail; j++) for (const h2 of [0, Math.PI]) { const a = TAU * (t * 2) + l * 0.9 - j * 0.032 + h2, x = Math.cos(a) * (q + 0.065) * 1.45, z = Math.sin(a) * (q + 0.065), p = P(x * Math.cos(rt) - z * Math.sin(rt), 0.05, x * Math.sin(rt) + z * Math.cos(rt)); c.fillStyle = `rgba(225,255,235,${(1 - j / tail) ** 2})`; c.beginPath(); c.arc(p[0], p[1], (1 - j / tail) * 5.4 + 0.6, 0, TAU); c.fill(); } }
  // zarah naik
  seq(70, (i) => { const u = fr(t + i * 0.618), a = (i % 35) * 2.399 + (i >= 35 ? Math.PI : 0), q = 1 + ((i * 0.377) % 1) * 3, x = Math.cos(a) * q * 1.4, z = Math.sin(a) * q, p = P(x, u * 4.6, z); c.fillStyle = `rgba(120,255,185,${0.75 * Math.sin(Math.PI * u)})`; c.beginPath(); c.arc(p[0], p[1], 1.4 + (i % 3), 0, TAU); c.fill(); return 0; });
}} />;
