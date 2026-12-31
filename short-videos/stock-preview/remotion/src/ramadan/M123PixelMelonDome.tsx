import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kubah tembikai bergalur Timurid dalam pixel art: galur dan jubin berputar, bintang berkelip, api obor di tembok. */
const PW = 320, PH = 180, CX = 222;
const r = mulberry32(77);
const STARS = Array.from({length: 120}, () => ({x: Math.floor(r() * PW), y: Math.floor(r() * 120), p: r(), k: 1 + Math.floor(r() * 3), b: r() > 0.86}));
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const SKY = ['#0b0d2e', '#14164a', '#232064', '#3b2b7c', '#5f3a8c', '#8f4a8f', '#c96283', '#f08a72'];
const TQ = ['#073244', '#0b5566', '#118090', '#22abb0', '#5fd6cc', '#c4fbe6'], GD = ['#5a2d17', '#96531f', '#d98f2f', '#ffd061', '#fff2ad'], BR = ['#2e1631', '#53263c', '#83404a', '#b4664f', '#e0945f'];
const RX = 66, HT = 88, BASE = 108, RIBS = 32;
const prof = (v: number) => (v < 0.3 ? 1 + 0.1 * Math.sin((v / 0.3) * Math.PI) : Math.cos(((v - 0.3) / 0.7) * Math.PI / 2) ** 0.72 * (1 - 0) + 0.0);
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const px = (x: number, y: number, col: string, w = 1, h = 1) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
  const dith = (x: number, y: number) => (BAY[(y % 4) * 4 + (x % 4)] + 0.5) / 16;
  for (let y = 0; y < 150; y++) for (let x = 0; x < PW; x++) { const k = Math.min(SKY.length - 1.001, (y / 150) ** 1.25 * (SKY.length - 1)), i = Math.floor(k); px(x, y, SKY[i + (k - i > dith(x, y) ? 1 : 0)]); }
  for (const s of STARS) { const v = Math.sin(TAU * (s.k * t + s.p)); if (v > -0.35) { px(s.x, s.y, v > 0.4 ? '#ffffff' : '#a9a6e8'); if (s.b && v > 0.55) { px(s.x - 1, s.y, '#cfcaff', 3, 1); px(s.x, s.y - 1, '#cfcaff', 1, 3); } } }
  // awan pixel hanyut tepat satu lebar
  for (const [y, l, q, k] of [[46, 34, 0, 1], [70, 46, 0.45, 1], [92, 28, 0.75, 2]]) for (let j = 0; j < 4; j++) { const x = Math.floor(((q + t * k) % 1) * (PW + 80)) - 60; px(x + [8, 3, 0, 5][j], y + j, j < 2 ? '#7a4f9c' : '#5a3c86', l - [18, 6, 0, 12][j], 1); }
  // gunung + kota
  for (let x = 0; x < PW; x++) { const m = 128 - Math.floor(10 * Math.abs(Math.sin(x * 0.021 + 1)) + 5 * Math.abs(Math.sin(x * 0.06))); px(x, m, '#4a2f74', 1, 40); }
  const small = (x: number, y: number, s: number) => { for (let j = 0; j < s * 1.7; j++) { const v = j / (s * 1.7), w = Math.floor(s * (v < 0.3 ? 1 : Math.cos(((v - 0.3) / 0.7) * 1.57) ** 0.7)); px(x - w, y - j, '#2e2c63', 2 * w + 1); px(x - w, y - j, '#4c5b98', Math.max(1, w >> 1)); } px(x, y - Math.ceil(s * 1.7) - 2, '#ffd061', 1, 2); };
  small(38, 128, 9); small(76, 130, 7); px(28, 128, '#2e2c63', 22, 14); px(66, 130, '#2e2c63', 22, 12); px(54, 100, '#2e2c63', 5, 40); px(53, 99, '#4c5b98', 7, 2); px(100, 112, '#2e2c63', 4, 30); px(99, 111, '#4c5b98', 6, 2);
  px(0, 138, '#241c48', PW, 42);
  for (const [x, y, p] of [[34, 134, 0], [44, 135, 0.4], [72, 135, 0.7], [82, 136, 0.2], [12, 141, 0.55], [118, 141, 0.1]]) px(x, y, Math.sin(TAU * (2 * t + p)) > -0.5 ? '#ffd061' : '#d98f2f', 2, 3);
  // gendang silinder dengan jalur jubin berputar
  const R = 62, spin = t * TAU / 8;
  for (let x = -R; x <= R; x++) {
    const a = Math.asin(x / (R + 0.5)) - spin, l = 0.5 + 0.5 * Math.cos(Math.asin(x / (R + 0.5)) + 0.75);
    for (let y = BASE; y < 142; y++) {
      const u = (((a / TAU) * 64) % 8 + 8) % 8, v = y - BASE, d = (dith(x + 400, y) - 0.5) * 0.9; let pal = BR;
      if (v < 2 || v === 13 || v === 14 || v > 35) pal = GD;
      else if (v < 13) { const q = Math.abs(u - 4) * 1.35 + Math.abs(v - 7.5); pal = q < 1.6 ? GD : q < 4.4 ? TQ : ['#0c1238', '#142060', '#1f3a96', '#2f5cc4', '#6fa2ee'] ; }
      else { const w = Math.abs(u - 4), top = 19 + (w > 2 ? 2 : w > 1 ? 1 : 0); if (w < 2.7 && v > top && v < 35) { px(CX + x, y, w < 1.9 && v > top + 1 ? (Math.sin(TAU * (3 * t + Math.floor((a / TAU) * 8 + 16) % 2 * 0.5)) > -0.7 ? '#ffd061' : '#ffb84a') : '#fff2ad'); continue; } pal = TQ; }
      px(CX + x, y, pal[Math.max(0, Math.min(pal.length - 1, Math.floor(l * (pal.length - 0.4) + d)))]);
    }
  }
  // kubah bergalur
  for (let j = 0; j < HT; j++) {
    const v = j / HT, w = Math.floor(RX * prof(v)), y = BASE - 1 - j;
    for (let x = -w; x <= w; x++) {
      const as = Math.asin(x / (w + 0.5)), a = as - spin, f = (((a / TAU) * RIBS) % 1 + 1) % 1, bump = Math.cos((f - 0.5) * Math.PI) , rl = (f - 0.5) * 1.5;
      let l = 0.42 + 0.44 * Math.cos(as + 0.85) - rl * 0.34 * Math.cos(as) + v * 0.12; if (bump < 0.3) l -= 0.32;
      const id = Math.floor((((a / TAU) * RIBS) % 2 + 2) % 2), dm = Math.abs(((j + (id ? 6 : 0)) % 12) - 6) + Math.abs(f - 0.5) * 9;
      const pal = dm < 2.4 && v < 0.88 && v > 0.03 ? (id ? GD : ['#0c1238', '#142060', '#1f3a96', '#2f5cc4', '#8fc0ff']) : TQ;
      const d = (dith(x + 400, y) - 0.5) * 0.85;
      px(CX + x, y, pal[Math.max(0, Math.min(pal.length - 1, Math.floor(l * pal.length + d)))]);
    }
  }
  const ty = BASE - HT; px(CX - 2, ty - 3, GD[2], 5, 4); px(CX - 1, ty - 7, GD[3], 3, 3); px(CX, ty - 9, GD[3], 1, 3); px(CX - 1, ty - 6, GD[4]);
  [[-1, 3], [-3, 2], [-4, 2], [-4, 2], [-4, 2], [-3, 2], [-2, 5]].forEach(([a, w], i) => px(CX + a, ty - 16 + i, i < 4 ? GD[4] : GD[3], w, 1)); px(CX + 2, ty - 11, GD[3], 2, 1);
  // tembok depan + obor
  for (let x = 120; x < PW; x++) for (let y = 142; y < PH; y++) { const bx = (x + (Math.floor((y - 142) / 5) % 2) * 5) % 10, by = (y - 142) % 5; px(x, y, bx === 0 || by === 0 ? BR[0] : BR[2 - (dith(x, y) > 0.62 ? 1 : 0)]); }
  for (let x = 118; x < PW; x += 10) { px(x, 137, BR[2], 6, 6); px(x, 137, BR[3], 6, 1); }
  for (let x = 0; x < 120; x++) for (let y = 150; y < PH; y++) px(x, y, dith(x, y) > (y - 146) / 30 ? '#241c48' : '#15102e');
  for (const [x, p] of [[148, 0], [222, 0.33], [296, 0.66]]) {
    for (let dy = -15; dy < 16; dy++) for (let dx = -17; dx < 18; dx++) { const q = Math.hypot(dx, dy) / (15 + 2 * Math.sin(TAU * (5 * t + p))); if (q < 1 && dith(x + dx + 40, 158 + dy) > 0.42 + q * 0.6) px(x + dx, 156 + dy, '#e0945f'); }
    px(x - 1, 160, '#2e1631', 3, 9); const fr = Math.floor(((t * 10 + p) % 1) * 4), F = [[3, 5, 3, 1], [3, 5, 3, 2], [4, 5, 2, 1], [3, 4, 4, 1]][fr];
    F.forEach((w, i) => { px(x - (w >> 1) + (fr === 1 && i > 1 ? 1 : 0), 159 - i * 2 - 1, i < 2 ? '#fff2ad' : '#ffb84a', w, 2); }); px(x - 3, 159, '#96531f', 7, 2);
  }
};
export const M123PixelMelonDome: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => draw(ref.current!.getContext('2d')!, t), [t]);
  return <AbsoluteFill style={{background: '#0b0d2e'}}><canvas ref={ref} width={PW} height={PH} style={{width: W, height: H, imageRendering: 'pixelated'}} /></AbsoluteFill>;
};
