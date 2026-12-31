import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {css, Ctx, Cv, Grain, P2, P3, rgb, smooth, starPts, trace} from './M201CompassConstruct';

/** Empat kepingan akrilik warna bertebuk bintang: lapisan terangkat dan bercantum, bayang warna bercampur di meja. */
const CX = 715, CY = 690, U = 56, HS = 5.6, COL = ['#2cc0ea', '#ff74b0', '#ffd034', '#a98cff'].map(rgb);
const iso = (x: number, y: number, z: number): P2 => [CX + (x - y) * U * 0.866, CY + (x + y) * U * 0.46 - z];
const LAY = [0, 1, 2, 3].map((k) => { const h: P2[][] = []; if (k === 0) for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) h.push(starPts(8, 1.42, 1, 0, i * 3.4, j * 3.4)); if (k === 1) { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) h.push(starPts(8, 1.72, 1.24, TAU / 16, (i - 0.5) * 4.7, (j - 0.5) * 4.7)); h.push(starPts(4, 0.95, 0.62, 0, 0, 0)); } if (k === 2) { h.push(starPts(8, 3.3, 2.4, 0, 0, 0)); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) h.push(starPts(8, 0.95, 0.67, 0, a * 4.2, b * 4.2)); } if (k === 3) for (let i = 0; i < 16; i++) { const a = (i * TAU) / 16, r = i % 2 ? 4.35 : 2.5; h.push(starPts(4, i % 2 ? 0.8 : 0.72, i % 2 ? 0.42 : 0.4, a, r * Math.cos(a), r * Math.sin(a))); } return h; });
const draw = (g: Ctx, t: number) => {
  const b = g.createLinearGradient(0, 0, 1920, 1080); b.addColorStop(0, '#ffffff'); b.addColorStop(1, '#e9ecf4'); g.fillStyle = b; g.fillRect(0, 0, 1920, 1080);
  const zs = [0, 1, 2, 3].map((k) => 22 + k * (22 + 92 * smooth(0.5 + 0.62 * wave(t - k * 0.035, 1, 0.24))));
  const sheet = (k: number, z: number, ox: number, oy: number, gr = 1) => { const r = ((k & 1 ? -1 : 1) * TAU * t) / 4, R = ([x, y]: P2): P2 => [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)], P = (v: P2): P2 => { const q = R(v), p = iso(q[0] * gr, q[1] * gr, z); return [p[0] + ox, p[1] + oy]; }; const s = HS, c = 0.7, out: P2[] = []; for (const [a, d] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) for (let q = 0; q <= 5; q++) { const e = Math.atan2(d, a) - TAU / 8 + (q / 5) * (TAU / 4); out.push(P([a * (s - c) + c * Math.cos(e), d * (s - c) + c * Math.sin(e)])); } return {out, hs: LAY[k].map((h) => h.map(P))}; };
  g.globalCompositeOperation = 'multiply';
  // bayang warna pada meja: teralih ikut ketinggian, tepi lembut berlapis
  for (let k = 0; k < 4; k++) for (const e of [0.985, 1, 1.015]) { const {out, hs} = sheet(k, 0, zs[k] * 0.62 + 10, zs[k] * 0.2 + 8, e); g.beginPath(); trace(g, out); hs.forEach((h) => trace(g, h)); g.fillStyle = css(COL[k], 0.16); g.fill('evenodd'); }
  for (let k = 0; k < 4; k++) {
    const c = COL[k], lo = sheet(k, zs[k] - 11, 0, 0), hi = sheet(k, zs[k], 0, 0);
    g.beginPath(); trace(g, lo.out); lo.hs.forEach((h) => trace(g, h)); g.fillStyle = css(c, 0.2); g.fill('evenodd');
    g.beginPath(); trace(g, hi.out); hi.hs.forEach((h) => trace(g, h)); const xs = hi.out.map((p) => p[0]), a = Math.min(...xs), d = Math.max(...xs), l = g.createLinearGradient(a, 0, d, 0), q = 0.35 + 0.25 * wave(t, 1, k * 0.1); l.addColorStop(0, css(c, 0.5)); l.addColorStop(Math.max(0.02, q - 0.12), css(c, 0.46)); l.addColorStop(q, css(c, 0.26)); l.addColorStop(q + 0.12, css(c, 0.46)); l.addColorStop(1, css(c, 0.56)); g.fillStyle = l; g.fill('evenodd');
    g.globalCompositeOperation = 'source-over'; g.lineJoin = 'round'; const w: P3 = [255, 255, 255]; g.beginPath(); trace(g, lo.out); lo.hs.forEach((h) => trace(g, h)); g.strokeStyle = css(c, 0.85); g.lineWidth = 2.2; g.stroke(); g.beginPath(); trace(g, hi.out); hi.hs.forEach((h) => trace(g, h)); g.strokeStyle = css(w, 0.92); g.lineWidth = 3; g.stroke(); g.globalCompositeOperation = 'multiply';
  }
  g.globalCompositeOperation = 'source-over';
};
export const M250AcrylicLayers: React.FC = () => <AbsoluteFill><Cv draw={draw} /><Grain o={0.05} /></AbsoluteFill>;
