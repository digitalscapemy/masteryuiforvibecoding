import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Cv, el, fillAll, grain, mod, put, X} from './C0001TissueSquares';

/** Dua lapisan risograf: merah neon dan biru bergelongsor bertentangan. */
const RD = '#ff4b4b', BL = '#2f5bd0';
const plus = (k: X, x: number, y: number, s: number, a: number) => { k.save(); k.translate(x, y); k.rotate(a); k.fillRect(-s, -s * 0.32, s * 2, s * 0.64); k.fillRect(-s * 0.32, -s, s * 0.64, s * 2); k.restore(); };
const P = 1320, r = mulberry32(231), G = (seed: number) => { const q = mulberry32(seed), L: number[][] = []; for (let tries = 0; tries < 900 && L.length < 26; tries++) { const s = 34 + q() * 92, o = [60 + q() * 1050, q() * P, s, Math.floor(q() * 4), q() * TAU]; if (L.every((p) => { const dy = Math.abs(p[1] - o[1]); return Math.hypot(p[0] - o[0], Math.min(dy, P - dy)) > p[2] + o[2] + 12; })) L.push(o); } return L; };
const A = G(5), B = G(29);
const tone = (k: X, col: string) => { k.fillStyle = col; for (let j = 0; j < 20; j++) for (let i = 0; i < 20; i++) { k.beginPath(); k.arc(i * 12 + (j % 2) * 6, j * 12, 3.9, 0, TAU); k.fill(); } };
const lay = (c: X, L: number[][], col: string, dy: number, t: number, sg: number) => { const pt = c.createPattern(tl(col), 'repeat')!; pt.setTransform(new DOMMatrix().scale(0.5)); for (const [x, y0, s, k, a] of L) for (const o of [-P, 0]) { const y = mod(y0 + dy, P) + o + 60; if (y < -150 || y > H + 150) continue; const rt = a + sg * TAU * t * (k === 1 ? 0.25 * 1 : 1); c.fillStyle = k % 2 ? col : pt; if (k < 2) { c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); if (k === 0) { c.fillStyle = col; c.beginPath(); c.arc(x, y, s * 0.45, 0, TAU); c.fill(); } } else if (col === RD) { c.save(); c.translate(x, y); c.rotate(rt); c.beginPath(); for (let i = 0; i < 3; i++) { const q = (i * TAU) / 3; c.lineTo(s * Math.cos(q), s * Math.sin(q)); } c.closePath(); c.fill(); c.restore(); } else plus(c, x, y, s, rt); } };
const cv = new Map<string, HTMLCanvasElement>(); const tl = (col: string) => { let v = cv.get(col); if (!v) { v = document.createElement('canvas'); v.width = v.height = 48; const k = v.getContext('2d')!; k.fillStyle = col; for (const [x, y] of [[0, 0], [24, 24], [48, 0], [0, 48], [48, 48], [24, -24], [24, 72]]) { k.beginPath(); k.arc(x, y, 11, 0, TAU); k.fill(); } cv.set(col, v); } return v; };
export const C0023RisoShapes: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, '#e9e6df'); grain(k, 0.08); });
  c.globalCompositeOperation = 'multiply';
  lay(c, A, RD, P * t, t, 1); c.save(); c.translate(7 + 5 * wave(t, 1), -5); lay(c, B, BL, -P * t, t, -1); c.restore();
  c.globalCompositeOperation = 'source-over';
  put(c, 'sp', (k) => { const q = mulberry32(3); for (let i = 0; i < 5200; i++) { const s = 1 + q() * 2.4; el(k, q() * 1300, q() * H, s, s, `rgba(233,230,223,${0.35 + q() * 0.5})`); } });
  void r; void tone;
}} />;
