import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Mozek kaca Damsyik: pokok besar dan rumah kecil di tepi sungai, tesera sungai mengalir, latar emas berkilau. */
const S = 13.5, NX = 144, NY = 82;
const r = mulberry32(100);
type T = {x: number; y: number; j: number; k: number; rot: number; gx: number; p: number};
const TS: T[] = Array.from({length: NX * NY}, (_, i) => ({x: ((i % NX) + 0.5) * S - 10, y: (Math.floor(i / NX) + 0.5) * S - 12, j: r(), k: r(), rot: (r() - 0.5) * 0.26, gx: (r() - 0.5) * 2.2, p: r()}));
const GOLD = ['#8a5c14', '#b9831f', '#d9a534', '#f0c65a', '#ffe699'], LEAF = ['#123d2c', '#1d5f3a', '#2f8a4a', '#62ad4c', '#a9cf62'], RIV = ['#0d2d63', '#15508f', '#2380b8', '#4fb4cf', '#b9ece6'], TRK = ['#3b2012', '#5f3819', '#8f5a28', '#b98545'], WAL = ['#c9b48c', '#e9dcb8', '#fff6dc'], RF = ['#7a2a22', '#b04830', '#d9774a'], BL = ['#1b2f6b', '#2f4f9c'];
const TREES = [{x: 430, b: 800, h: 560, r: 235}, {x: 1530, b: 790, h: 620, r: 262}, {x: 1010, b: 770, h: 300, r: 128}];
const HOUSE = [{x: 690, w: 150, h: 150, b: 790, d: true}, {x: 820, w: 110, h: 220, b: 790, d: false}, {x: 1190, w: 130, h: 180, b: 780, d: true}, {x: 1290, w: 90, h: 120, b: 780, d: false}, {x: 150, w: 120, h: 130, b: 800, d: true}, {x: 1830, w: 130, h: 170, b: 790, d: true}];
const bank = (x: number) => 806 + 16 * Math.sin(x / 210) + 8 * Math.sin(x / 90 + 1);

/** Warna tesera pada (x,y) masa t; diasingkan supaya yang statik dikira sekali. */
const stat = (x: number, y: number, j: number): {c: string; g?: boolean; river?: boolean; leaf?: number} => {
  if (y > bank(x)) { if (y < bank(x) + 15) return {c: j > 0.5 ? '#fff6dc' : '#d9774a'}; if (y < bank(x) + 30) return {c: LEAF[1 + Math.floor(j * 2)]}; return {c: '', river: true}; }
  for (const q of HOUSE) { const dx = x - q.x, top = q.b - q.h; if (Math.abs(dx) < q.w / 2 && y > top && y < q.b + 40) {
    const v = (y - top) / q.h, u = Math.abs(dx) / (q.w / 2); if (v < 0.1) return {c: RF[1 + Math.floor(j * 2)]};
    const ax = Math.abs(((dx + q.w) % (q.w / 2)) - q.w / 4) / (q.w / 4); if (v > 0.55 && v < 0.98 && ax < 0.5 && v > 0.62 - (1 - ax * 2) * 0.1) return {c: BL[Math.floor(j * 2)]}; if (v > 0.24 && v < 0.42 && ax < 0.36) return {c: '#ffcf66'}; if (v > 0.48 && v < 0.53) return {c: '#d9a534'}; return {c: WAL[u > 0.75 ? 0 : 1 + Math.floor(j * 2)]}; }
    if (q.d) { const hy = top - y, w = q.w * 0.42 * Math.sqrt(Math.max(0, 1 - (hy / (q.w * 0.5)) ** 2)); if (hy >= 0 && hy < q.w * 0.5 && Math.abs(dx) < w) return {c: dx < -w * 0.3 ? '#4fb4cf' : dx > w * 0.5 ? '#15508f' : '#2380b8'}; if (hy >= q.w * 0.5 && hy < q.w * 0.5 + 26 && Math.abs(dx) < 7) return {c: '#fff0b0'}; }
    else { const hy = top - y; if (hy >= 0 && hy < 44 && Math.abs(dx) < (q.w / 2 + 6) * (1 - hy / 48)) return {c: RF[Math.floor(j * 3)]}; } }
  for (let i = 0; i < 3; i++) { const q = TREES[i], cy = q.b - q.h + q.r * 0.7, dx = (x - q.x) / q.r, dy = (y - cy) / (q.r * 0.86), a = Math.atan2(dy, dx), d = Math.hypot(dx, dy) - 0.075 * Math.sin(a * 9 + i) - 0.05 * Math.sin(a * 17); if (d < 0.93) return {c: '', leaf: i}; }
  for (let i = 0; i < 3; i++) { const q = TREES[i], v = (q.b + 20 - y) / q.h, w = q.r * (0.085 + 0.1 * Math.max(0, 0.16 - v) * 4 + 0.02); if (v > -0.05 && v < 0.62 && Math.abs(x - q.x - Math.sin(v * 7) * 7) < w) return {c: TRK[Math.min(3, Math.max(0, Math.floor(((x - q.x) / w + 1) * -1.4 + 3 + j)))]}; }
  if (y > 740 + 14 * Math.sin(x / 130)) return {c: LEAF[1 + Math.floor(j * 3)]};
  if (y < 46) { const u = Math.floor(x / 54) % 2, v = Math.abs((x % 54) - 27) + Math.abs(y - 16); return {c: v < 12 ? '#fff6dc' : v < 24 ? '#b04830' : u ? '#1b2f6b' : '#2f4f9c'}; } if (y < 62) return {c: '#fff6dc'};
  return {c: '', g: true};
};
const ST = TS.map((q) => stat(q.x, q.y, q.j));
const FR = Array.from({length: 26}, (_, i) => { const q = TREES[i % 2], a = r() * TAU, d = Math.sqrt(r()) * 0.78; return {x: q.x + Math.cos(a) * d * q.r, y: q.b - q.h + q.r * 0.7 + Math.sin(a) * d * q.r * 0.86}; });
const isFruit = TS.map((q) => FR.some((f) => Math.hypot(f.x - q.x, f.y - q.y) < 13));

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.setTransform(2, 0, 0, 2, 0, 0); c.fillStyle = '#4a3216'; c.fillRect(0, 0, W, H);
  const gx = -500 + ((t * 2) % 1) * 3400; // kilau lampu melintas
  for (let i = 0; i < TS.length; i++) {
    const q = TS[i], s = ST[i]; let col = s.c, x = q.x, y = q.y, rot = q.rot, w = S - 1.9, h = S - 1.9, hi = 0;
    if (s.g) { const v = Math.sin(TAU * (t * (1 + (i % 2)) + q.p)) * 0.5 + 0.5, b = Math.exp(-(((x + y * 0.5 - gx) / 190) ** 2)); hi = v ** 7 * 0.65 + b * 0.62 * (0.35 + q.k); col = GOLD[Math.min(4, Math.max(0, Math.floor(1 + q.j * 2 + v * 0.9)))]; }
    else if (s.river) {
      const d = (y - bank(x)) / 280, f = Math.sin(TAU * (x / 270 + y / 92 + 0.35 * Math.sin(x / 160) - t * 3)) + 0.55 * Math.sin(TAU * (x / 135 - y / 60 - t * 4)), k = 1.9 + f * 1.15 - d * 0.9 + (q.j - 0.5) * 0.9;
      col = RIV[Math.min(4, Math.max(0, Math.floor(k + 0.4)))]; if (f > 1.18) hi = 0.4; rot = 0.24 * Math.cos(TAU * (x / 270 + y / 92 - t * 3)) + q.rot * 0.5; w = S - 1; h = S - 3.2; y += 1.6 * Math.sin(TAU * (x / 270 - t * 3));
    } else if (s.leaf !== undefined) {
      const T0 = TREES[s.leaf], dx = (x - T0.x) / T0.r, dy = (y - (T0.b - T0.h + T0.r * 0.7)) / T0.r, sw = Math.sin(TAU * (2 * t - x / 420 - y / 700));
      const cl = Math.sin(x / 31 + sw * 0.85) * Math.cos(y / 27 + sw * 0.55), k = 2 - dx * 0.95 - dy * 1.05 + cl * 1.25 + (q.j - 0.5) * 0.9; col = LEAF[Math.min(4, Math.max(0, Math.floor(k)))]; x += sw * 1.4;
      if (isFruit[i]) { col = q.k > 0.4 ? '#f0702c' : '#ffb84a'; hi = 0.12; } rot += 0.7 * Math.sin(x / 44 + y / 37);
    }
    const a = Math.cos(rot), b = Math.sin(rot);
    c.setTransform(2 * a, 2 * b, -2 * b, 2 * a, 2 * (x + q.gx * 0.4), 2 * y);
    c.fillStyle = col; c.fillRect(-w / 2, -h / 2, w, h); c.fillStyle = `rgba(255,255,255,${0.1 + q.k * 0.16})`; c.fillRect(-w / 2, -h / 2, w, 2.2); c.fillStyle = 'rgba(20,8,0,.22)'; c.fillRect(-w / 2, h / 2 - 2, w, 2);
    if (hi > 0.03) { c.fillStyle = `rgba(255,250,215,${Math.min(0.92, hi)})`; c.fillRect(-w / 2, -h / 2, w, h); }
  }
  c.setTransform(2, 0, 0, 2, 0, 0); const v = c.createRadialGradient(960, 470, 420, 960, 520, 1180); v.addColorStop(0, 'rgba(30,12,0,0)'); v.addColorStop(1, 'rgba(30,12,0,.55)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
};
export const M130BaradaMosaic: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => draw(ref.current!.getContext('2d')!, t), [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
