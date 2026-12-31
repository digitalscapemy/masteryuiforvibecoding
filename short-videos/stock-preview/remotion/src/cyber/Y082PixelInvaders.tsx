import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {H, mulberry32, TAU, W} from '../lib';

const GW = 192, GH = 108, N = 120, CX = 96, CY = 60, SY = 1.75, r = mulberry32(182);
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const VIR = Array.from({length: 26}, (_, i) => ({a: (i / 26) * TAU + r() * 0.16, d: 8 + r() * 34, s: r() < 0.4 ? 3 : 2, p: r(), c: i % 3}));
// menara pelayan pulau: x, dasar y, lebar, tinggi, warna atap
const TW = ([[70, 58, 9, 17, 0], [112, 58, 9, 20, 1], [81, 56, 8, 24, 2], [102, 55, 8, 14, 0], [62, 66, 10, 12, 1], [120, 67, 9, 13, 2], [75, 71, 10, 15, 2], [107, 72, 10, 16, 0], [88, 76, 7, 9, 1], [98, 77, 7, 8, 2]] as number[][]).sort((a, b) => a[1] - b[1]);
const ROOF = ['#ffb347', '#ff7f6b', '#5fe0c8'], FOG = ['#3a1f52', '#5c2b70', '#8a3c86', '#b9589a'];
const n01 = (x: number, y: number, t: number) => (Math.sin(x * 0.11 + TAU * t) + Math.sin(y * 0.19 - TAU * t * 2 + 1.3) + Math.sin((x + y * 1.4) * 0.083 + TAU * t + 4) + Math.sin((x * 0.7 - y * 1.6) * 0.17 - TAU * t + 2.2)) / 4;
const ease = (v: number) => { const k = Math.min(1, Math.max(0, v)); return k * k * (3 - 2 * k); };

/** Kota pulau pelayan pixel art: rumah api memancarkan gelombang cahaya yang menolak kabus virus ungu ke tepi, kabus merayap balik. */
export const Y082PixelInvaders: React.FC = () => {
  const q = Math.floor((useCurrentFrame() + 4) / 5) % N, t = q / N, u = (q % 30) / 30;
  const push = ease((u - 0.24) / 0.24) * (1 - ease((u - 0.5) / 0.5)), front = u * 150;
  const g: string[] = new Array(GW * GH);
  const px = (x: number, y: number, c: string) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < GW && y < GH) g[y * GW + x] = c; };
  const box = (x: number, y: number, w: number, h: number, c: string) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) px(x + i, y + j, c); };
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
    const dx = x - CX, dy = (y - CY) * SY, d = Math.hypot(dx, dy), b = BAY[(y % 4) * 4 + (x % 4)] / 16;
    // laut bercahaya dekat pulau
    const l = 1.15 - d / 82 + (b - 0.5) * 0.3; let c = l > 0.62 ? '#2f8fb0' : l > 0.36 ? '#1f6690' : l > 0.12 ? '#174a72' : '#123556';
    if ((x + Math.floor(q / 5) * (y % 2 ? 1 : -1) + y * 7 + 240) % 24 < 3 && y % 5 === 0) c = l > 0.36 ? '#7fd6e0' : '#2b6a94';
    // gelombang cahaya
    const w = front - d; if (d > 40 && w > 0 && w < 9 && u < 0.72) c = w < 2 ? '#fffbe0' : w < 5 ? (b < 0.75 ? '#ffe08a' : c) : b < 0.35 ? '#ffc46a' : c;
    // kabus
    const f = (d - (59 + 30 * push)) / 26 + n01(x, y, t) * 0.75; const k = f + (b - 0.5) * 0.24;
    if (k > 0.05) c = FOG[k > 1.15 ? 0 : k > 0.75 ? 1 : k > 0.3 ? 2 : 3];
    g[y * GW + x] = c;
  }
  // virus bulat berduri dalam kabus
  VIR.forEach((v) => { const R = 66 + v.d + 24 * push, a = v.a + 0.07 * Math.sin(TAU * (t * 2 + v.p)), x = CX + Math.cos(a) * R * 1.05, y = CY + (Math.sin(a) * R) / SY + Math.sin(TAU * (t * 3 + v.p)), c = ['#ff5f8f', '#c8f05a', '#ff9a5a'][v.c], s = v.s;
    for (let j = -s; j <= s; j++) for (let i = -s; i <= s; i++) if (i * i + j * j <= s * s + 0.6) px(x + i, y + j, i + j > s * 0.7 ? '#7a1f58' : c);
    const o = s + 1; ([[o, 0], [-o, 0], [0, o], [0, -o], [s, s], [-s, s], [s, -s], [-s, -s]]).forEach(([i, j]) => px(x + i, y + j, c)); px(x - 1, y - 1, '#fff'); });
  // pulau
  for (let y = 40; y < 96; y++) for (let x = 40; x < 152; x++) { const e = Math.hypot((x - CX) / 44, (y - 65) / 20) + 0.05 * Math.sin(x * 0.5) + 0.04 * Math.sin(x * 0.23 + y), e2 = Math.hypot((x - CX) / 44, (y - 70) / 20) + 0.05 * Math.sin(x * 0.5); if (e < 1) px(x, y, e > 0.9 ? '#ffe2a0' : (x * 3 + y * 5) % 11 === 0 ? '#8fdc7a' : '#4fae6a'); else if (e2 < 1 && y > 65) px(x, y, y % 3 ? '#a8653f' : '#7d4634'); }
  // laluan data dari rumah api
  for (let i = -30; i <= 30; i++) { px(CX + i, 68, '#2f7a5a'); if ((Math.abs(i) - q + 240) % 10 < 2) px(CX + i, 68, '#fff3b0'); }
  const beacon = () => { box(92, 58, 9, 5, '#8a5a4a'); for (let j = 0; j < 34; j++) { const w = j < 12 ? 2 : 3; box(96 - w, 26 + j, w * 2 + 1, 1, Math.floor(j / 6) % 2 ? '#ff7f6b' : '#fff4e0'); px(96 + w, 26 + j, Math.floor(j / 6) % 2 ? '#c4504f' : '#d6bfae'); } box(92, 25, 9, 1, '#3a3550'); const on = u < 0.3; box(93, 19, 7, 6, on ? '#fffbe0' : '#ffd45a'); box(95, 20, 3, 4, '#fff'); box(93, 18, 7, 1, '#3a3550'); box(94, 17, 5, 1, '#ff7f6b'); box(95, 16, 3, 1, '#ff7f6b'); px(96, 15, '#ff7f6b'); if (on) for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU, R = 7 + u * 26; for (let m = 0; m < 3; m++) px(96 + Math.cos(a) * (R + m), 21 + Math.sin(a) * (R + m), '#fff0a0'); } };
  let lit = false;
  TW.forEach(([x, y, w, h, c], i) => { if (!lit && y > 62) { beacon(); lit = true; }
    box(x, y - h, w, h, '#44507e'); box(x + w - 2, y - h, 2, h, '#2c345c'); box(x, y - h - 2, w, 2, ROOF[c]); box(x, y - h - 2, w, 1, '#fff0d0'); box(x - 1, y, w + 2, 1, '#2f7a4a');
    for (let k = 2; k < h - 1; k += 3) { box(x + 1, y - h + k, w - 4, 2, '#1c2444'); px(x + 1, y - h + k, (q + i * 7 + k * 5) % 24 < 15 ? '#8dff9a' : '#2f7a5a'); box(x + 3, y - h + k, Math.max(1, Math.floor((w - 6) * (0.6 + 0.4 * Math.sin(TAU * (t * 4 + i * 0.3 + k * 0.11))))), 1, '#5fd6ff'); } });
  const m: Record<string, string> = {};
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW;) { const c = g[y * GW + x]; let e = x + 1; while (e < GW && g[y * GW + e] === c) e++; m[c] = (m[c] ?? '') + `M${x} ${y}h${e - x}v1H${x}Z`; x = e; }
  return <AbsoluteFill style={{background: '#123556'}}><svg viewBox={`0 0 ${GW} ${GH}`} width={W} height={H} shapeRendering="crispEdges">{Object.keys(m).map((c) => <path key={c} d={m[c]} fill={c} />)}</svg></AbsoluteFill>;
};
