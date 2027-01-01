import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {bit, Cv, el, fillAll, mk, mod, poly, put, rr, sh, sm, X} from './C0001TissueSquares';

/** Jam kukuk pop art: pintu terbuka, burung kayu menyembur cebisan; bandul dan pemberat bergerak. */
const INK = '#15141a', CX = 960, K = ['#ffd400', '#ff2f5b', '#ffffff', '#00c2d1', '#ff8b2b'], A = mk(190, 731, (r, i) => ({b: i % 2, d: r() * 0.12, an: (r() - 0.5) * 2.3, v: 0.5 + r() * 0.7, c: K[Math.floor(r() * 5)], a: r() * TAU, f: 2 + Math.floor(r() * 4), k: Math.floor(r() * 4), s: 15 + r() * 12}));
const ink = (c: X, f: string, w = 9) => { c.fillStyle = f; c.fill(); c.lineWidth = w; c.strokeStyle = INK; c.stroke(); };
const leaf = (c: X, x: number, y: number, a: number, s: number, f: string) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); c.beginPath(); c.moveTo(0, 0); for (const [u, v] of [[34, -44], [58, -30], [84, -48], [104, -22], [150, 0], [104, 22], [84, 48], [58, 30], [34, 44]]) c.lineTo(u, v); c.closePath(); ink(c, f, 9 / s); c.beginPath(); c.moveTo(10, 0); c.lineTo(126, 0); c.lineWidth = 5 / s; c.stroke(); c.restore(); };
export const C0073CuckooClock: React.FC = () => <Cv d={(c, tt) => {
  const t = mod(tt + 0.19);
  put(c, 'b', (k) => { fillAll(k, '#00c2d1'); for (let j = 0; j < 10; j++) for (let i = 0; i < 18; i++) { const x = i * 120 + (j % 2) * 60, y = j * 120; k.save(); k.translate(x, y); for (let m = 0; m < 4; m++) { k.rotate(TAU / 4); el(k, 0, -22, 11, 20, '#00abba'); } el(k, 0, 0, 9, 9, '#ffd400'); k.restore(); } });
  const sw = 0.3 * wave(t, 8);
  // pemberat + rantai
  for (const s of [-1, 1]) { const y = 860 + s * 70 * (1 - 2 * Math.abs(mod(t) - 0.5)) - s * 35; c.setLineDash([2, 15]); c.lineWidth = 11; c.strokeStyle = INK; c.beginPath(); c.moveTo(CX + s * 92, 720); c.lineTo(CX + s * 92, y); c.stroke(); c.setLineDash([]); c.beginPath(); c.ellipse(CX + s * 92, y + 62, 27, 66, 0, 0, TAU); ink(c, '#ff8b2b', 8); for (let i = -2; i < 3; i++) { c.beginPath(); c.moveTo(CX + s * 92 - 20, y + 62 + i * 20 - 6); c.lineTo(CX + s * 92 + 20, y + 62 + i * 20 + 6); c.lineWidth = 4; c.stroke(); } }
  c.save(); c.translate(CX, 690); c.rotate(sw); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 250); c.lineWidth = 12; c.strokeStyle = INK; c.stroke(); el(c, 0, 262, 50, 50); ink(c, '#ffd400'); el(c, -14, 248, 14, 14, '#fff6b8'); c.restore();
  // badan rumah
  c.beginPath(); c.rect(CX - 210, 300, 420, 430); ink(c, '#a8572a', 11); for (let i = 1; i < 7; i++) { c.beginPath(); c.moveTo(CX - 210 + i * 60, 306); c.lineTo(CX - 210 + i * 60, 724); c.lineWidth = 5; c.strokeStyle = '#7e3c18'; c.stroke(); }
  const q0 = mod(t * 2), op = sm(0.1, 0.18, q0) * (1 - sm(0.62, 0.72, q0)), bo = sm(0.16, 0.26, q0) * (1 - sm(0.54, 0.64, q0)), pk = bo * Math.max(0, Math.sin((q0 - 0.26) * 55)) * (q0 > 0.24 && q0 < 0.55 ? 1 : 0);
  rr(c, CX - 66, 292, 132, 140, [66, 66, 4, 4]); ink(c, '#2a1420', 9);
  // muka jam tanpa angka
  el(c, CX, 560, 128, 128); ink(c, '#fff3d0', 11); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; el(c, CX + 102 * Math.cos(a), 560 + 102 * Math.sin(a), i % 3 ? 6 : 11, i % 3 ? 6 : 11, i % 3 ? INK : '#ff2f5b'); } for (const [L, k, w] of [[86, 12, 11], [58, 1, 15]]) { const a = TAU * t * k - Math.PI / 2; c.beginPath(); c.moveTo(CX - 18 * Math.cos(a), 560 - 18 * Math.sin(a)); c.lineTo(CX + L * Math.cos(a), 560 + L * Math.sin(a)); c.lineWidth = w; c.strokeStyle = INK; c.stroke(); } el(c, CX, 560, 13, 13, '#ff2f5b');
  // bumbung + daun
  poly(c, [[CX - 300, 360], [CX, 110], [CX + 300, 360], [CX + 262, 404], [CX, 186], [CX - 262, 404]]); ink(c, '#ff2f5b', 11); for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) leaf(c, CX + s * (40 + i * 66), 150 + i * 56, s > 0 ? 0.3 + i * 0.1 : Math.PI - 0.3 - i * 0.1, 0.62, i % 2 ? '#2fae57' : '#58c978'); leaf(c, CX + s * 190, 742, s > 0 ? 0.5 : Math.PI - 0.5, 0.8, '#2fae57'); leaf(c, CX + s * 205, 690, s > 0 ? -0.2 : Math.PI + 0.2, 0.62, '#58c978'); } el(c, CX, 128, 34, 34); ink(c, '#ffd400');
  for (const s of [-1, 1]) { const w = 62 * (1 - op * 1.75); c.save(); c.translate(CX + s * 64, 0); c.scale(-s, 1); c.beginPath(); if (w > 0) { c.moveTo(0, 432); c.lineTo(0, 356); c.quadraticCurveTo(w * 0.1, 300, w, 292); c.lineTo(w, 432); } else { c.moveTo(0, 432); c.lineTo(0, 356); c.lineTo(w, 330); c.lineTo(w, 450); } c.closePath(); ink(c, '#ffd400', 8); c.restore(); }
  const by = 372 + 40 * bo, bs = 0.55 + 0.75 * bo;
  for (const o of A) { const q = mod(t * 2) - 0.27 - o.d, u = q / 0.62; const v = q < 0 ? (q + 1) / 0.62 : u; if (v < 0 || v > 1) continue; const e = 1 - (1 - v) ** 2.2, x = CX + Math.sin(o.an) * 900 * e * o.v, y = by - 10 - Math.cos(o.an) * 330 * e * o.v + 560 * v * v, a = TAU * o.f * v; const z = sm(0, 0.1, v) * (1 - sm(0.9, 1, v)); if (z < 0.05) continue; bit(c, x, y, o.a + v * 5, a, o.s * 1.36 * z, INK, o.k); bit(c, x, y, o.a + v * 5, a, o.s * z, o.c, o.k); }
  if (bo > 0.02) { c.save(); c.translate(CX, by); c.scale(bs, bs); el(c, 0, 8, 54, 46); ink(c, '#58a7ff', 8); for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 44, -8); c.quadraticCurveTo(s * (96 + 12 * wave(t, 20)), -34, s * 84, 24); c.quadraticCurveTo(s * 64, 34, s * 42, 26); c.closePath(); ink(c, '#2f7fe0', 7); } el(c, 0, -34, 36, 34); ink(c, '#58a7ff', 8); for (const s of [-1, 1]) { el(c, s * 14, -40, 8, 9, '#fff'); el(c, s * 13, -38, 4.5, 5.5, INK); } poly(c, [[-15, -28], [15, -28], [0, -18 - pk * 8]]); ink(c, '#ff8b2b', 5); if (pk > 0.05) { poly(c, [[-12, -20], [12, -20], [0, -4 + pk * 8]]); ink(c, '#ff8b2b', 5); } c.restore(); }
  void sh; void H; void W;
}} />;
