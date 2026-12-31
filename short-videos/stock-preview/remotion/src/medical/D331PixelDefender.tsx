import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pixel art 240×135: dalam salur darah, sel imun besar di kiri dengan perisai lengkung; virus hanyut dari kanan, terkena perisai dan berkecai. */
const PW = 240, PH = 135, r = mulberry32(3310), CX = 50, CY = 76, RS = 45;
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const KIND = [['#8fe05a', '#4f9a2f', '#d9ffb0'], ['#b06bff', '#6a35b0', '#e6cfff'], ['#ffb23e', '#b86a12', '#ffe6a6']];
const V = Array.from({length: 11}, (_, i) => ({p: i / 11 + r() * 0.03, a: [-0.62, 0.33, -0.2, 0.6, 0.05, -0.45, 0.5, -0.05, -0.55, 0.2, 0.42][i], k: i % 3, R: 5 + (i % 2), s: i % 2 ? 1 : -1, w: r()}));
const HIT = 0.62;
const RBC = Array.from({length: 13}, () => ({x: r(), y: 22 + r() * 90, k: 1 + Math.floor(r() * 2), s: r() < 0.5 ? 0 : 1, p: r()}));
const PL = Array.from({length: 46}, () => ({x: r(), y: 17 + r() * 100, k: 1 + Math.floor(r() * 3)}));
const GR = Array.from({length: 16}, () => ({a: r() * TAU, d: 8 + r() * 17, s: r() < 0.5 ? 1 : -1, p: r()}));
const AB = Array.from({length: 5}, (_, i) => ({x: 118 + i * 25, y: [34, 112, 28, 116, 38][i], p: r()}));
const YS = ['g...g', '.g.g.', '..y..', '..y..', '..y..'];

export const D331PixelDefender: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(16, 0, 0, 16, 0, 0);
    const px = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
    const S = (k: number, p = 0) => Math.sin(TAU * (t * k + p));
    ['#5b1026', '#6d142d', '#7d1935', '#87203b', '#7d1935', '#6d142d', '#5b1026'].forEach((c, i) => px(0, i * 19.3, PW, 20, c));
    PL.forEach((q) => px(mod(q.x - t * q.k) * 250 - 5, q.y, q.k > 2 ? 3 : 2, 1, q.k > 2 ? '#c9516b' : '#9c3049'));
    // sel darah merah di latar
    RBC.forEach((q) => { const x = Math.round(mod(q.x - t * q.k) * 280 - 20), y = Math.round(q.y + 3 * S(1, q.p)), R = q.s ? 9 : 7; for (let j = -R; j <= R; j++) { const h = R * 0.72, v = j / h; if (Math.abs(v) > 1) continue; const w = Math.round(R * Math.sqrt(1 - v * v)); px(x - w, y + j, w * 2 + 1, 1, j < -h * 0.4 ? '#c23a50' : '#a92a42'); } px(x - Math.round(R * 0.45), y - 1, Math.round(R * 0.9) + 1, 3, '#8b2038'); });
    // dinding salur: sel endotelium berjubin, bergerak 2 petak setiap loop
    const sh = Math.round(t * 48);
    for (let i = -1; i < 13; i++) { const X = i * 24 - (sh % 24); for (const top of [1, 0]) { const b = (y: number, w: number, h: number, dx: number, c: string) => px(X + dx, top ? y : PH - y - h, w, h, c); b(0, 24, 9, 0, '#e2667a'); b(9, 22, 2, 1, '#e2667a'); b(11, 16, 2, 4, '#d4566c'); b(0, 1, 10, 0, '#a83850'); b(7, 14, 2, 4, '#f58d9b'); b(3, 6, 3, 9, '#9b3a6a'); b(4, 2, 1, 10, '#c96a9a'); b(0, 24, 2, 0, '#b8455c'); } }
    // antibodi kecil
    AB.forEach((q, i) => { const x = Math.round(q.x + 4 * S(1, q.p)), y = Math.round(q.y + 3 * S(2, q.p)); YS.forEach((l, j) => [...l].forEach((c, k) => { if (c !== '.') px(x + k, y + (i % 2 ? 4 - j : j), 1, 1, c === 'g' ? '#fff0a8' : '#f2c14e'); })); });
    // sel imun
    const cy = CY + Math.round(2 * S(1)), wob = (a: number) => 30 + 1.6 * Math.sin(5 * a + TAU * t * 2) + 1.3 * Math.sin(3 * a - TAU * t);
    for (let y = -35; y <= 35; y++) for (let x = -35; x <= 35; x++) { const d = Math.hypot(x, y), R = wob(Math.atan2(y, x)); if (d > R) continue; const l = Math.hypot(x + 9, y + 11); px(CX + x, cy + y, 1, 1, d > R - 1.5 ? '#3f9c94' : d > R - 4 ? '#79d6c6' : l < 9 ? '#f4fffb' : l < 21 ? '#c9f5e8' : '#a5e8d8'); }
    GR.forEach((q) => { const a = q.a + q.s * TAU * t; px(CX + Math.cos(a) * q.d, cy + Math.sin(a) * q.d, 2, 2, q.p < 0.5 ? '#58bfae' : '#e88fb0'); });
    ([[-8, -4, 9], [5, -8, 7], [7, 5, 8]] as const).forEach(([a, b, R], i) => { const X = CX + a + Math.round(S(1, i / 3)), Y = cy + b + Math.round(S(1, i / 3 + 0.25)); for (let j = -R; j <= R; j++) { const w = Math.round(Math.sqrt(R * R - j * j)); px(X - w, Y + j, w * 2 + 1, 1, j < -R * 0.3 ? '#8f6fd6' : '#7453bd'); } px(X - 3, Y - R + 3, 3, 2, '#c3aef2'); });
    // perisai: jubin lengkung, menyala di tempat kena
    const st = V.map((q) => ({q, u: mod(t * 2 + q.p)}));
    for (let y = -48; y <= 48; y++) for (let x = 14; x <= RS + 6; x++) { const d = Math.hypot(x, y) - RS, a = Math.atan2(y, x); if (d < -0.5 || d > 5 || Math.abs(a) > 1.12) continue;
      const i = Math.round(a / 0.16), seam = Math.abs(a / 0.16 - i) > 0.42; let gl = 0; st.forEach(({q, u}) => { const e = u - HIT; if (e > 0 && e < 0.16) gl = Math.max(gl, (1 - e / 0.16) * Math.max(0, 1 - Math.abs(i * 0.16 - q.a) / (0.2 + e * 3))); });
      px(CX + x, CY + y, 1, 1, d < 0.6 ? '#1b6fae' : seam ? '#2388c4' : gl > 0.55 ? '#ffffff' : gl > 0.2 ? '#b9f6ff' : d > 4 ? '#c9f6ff' : 0.5 + 0.5 * Math.sin(TAU * (t * 3 - i / 7)) > 0.8 ? '#7fe4ff' : '#38b6ee'); }
    // virus
    st.forEach(({q, u}) => {
      const hx = CX + Math.cos(q.a) * (RS + 7 + q.R), hy = CY + Math.sin(q.a) * (RS + 7 + q.R), [c, dk, hi] = KIND[q.k];
      const draw = (x: number, y: number, R: number, rot: number) => { for (let k = 0; k < 8; k++) { const a = rot + (k / 8) * TAU; for (let d = 0; d < 3; d++) px(x + Math.cos(a) * (R + 1 + d) - (d > 1 ? 0.5 : 0), y + Math.sin(a) * (R + 1 + d) - (d > 1 ? 0.5 : 0), d > 1 ? 2 : 1, d > 1 ? 2 : 1, d > 1 ? hi : dk); } for (let j = -R; j <= R; j++) { const w = Math.round(Math.sqrt(R * R + 1 - j * j)); px(x - w, y + j, w * 2 + 1, 1, dk); if (w > 1) px(x - w + 1, y + j, w * 2 - 1, 1, c); } px(x - 3, y - 3, 2, 2, hi); px(x + 1, y + 1, 2, 2, dk); px(x - 2, y + 2, 1, 1, dk); };
      if (u < HIT) { const e = u / HIT, x = 256 + (hx - 256) * e, y0 = 30 + q.w * 74; draw(x, y0 + (hy - y0) * e * e + 4 * Math.sin(TAU * (e * 2 + q.w)) * (1 - e), q.R, q.s * e * 5); }
      else if (u < HIT + 0.22) { const e = (u - HIT) / 0.22, bx = hx + 26 * e, by = hy + Math.sin(q.a) * 14 * e; if (e < 0.35) draw(bx, by, Math.max(2, Math.round(q.R * (1 - e))), q.s * (5 - e * 6)); for (let k = 0; k < 14; k++) { const a = (k / 14) * TAU + q.w, d = 3 + e * (9 + (k % 4) * 4), z = e < 0.5 ? 2 : 1; if (e > 0.82 && k % 2) continue; px(bx + Math.cos(a) * d, by + Math.sin(a) * d, z, z, k % 3 ? c : hi); } }
    });
    g.fillStyle = 'rgba(40,0,15,.1)'; for (let y = 0; y < PH; y++) g.fillRect(0, y + 0.75, PW, 0.25);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
