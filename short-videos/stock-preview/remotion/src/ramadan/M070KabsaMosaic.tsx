import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Mozek talam kabsa: kilauan bergerak bergelang, dua gelang sempadan berputar. Canvas 2D. */
const CX = 690, CY = 540;
type T = {p: number[]; c: number[]; x: number; y: number; n: number};
const hex = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const pick = (r: () => number, a: string[]) => hex(a[Math.floor(r() * a.length)]);
const CH = [[-120, -70, 0.5], [120, -60, -2.4], [6, 128, 1.4]];
const inCh = (x: number, y: number) => { for (const [a, b, q] of CH) { const dx = x - a, dy = y - b, u = dx * Math.cos(q) + dy * Math.sin(q), v = -dx * Math.sin(q) + dy * Math.cos(q); const e = Math.hypot(u / 108, v / (62 - u * 0.24)); if (e < 1) return [1, e, v]; if (u > 60 && u < 176 && Math.abs(v) < 15) return [2, 0, v]; if (Math.hypot(u - 178, Math.abs(v) - 12) < 19) return [2, 0, v]; } return null; };
const col = (x: number, y: number, r: () => number): number[] => {
  const d = Math.hypot(x, y), a = Math.atan2(y, x), k = inCh(x, y);
  if (d < 338) {
    if (k) return k[0] === 2 ? pick(r, ['#fff1d8', '#f3dcb4']) : k[1] > 0.84 ? pick(r, ['#6b2a10', '#7d3414']) : k[2] < -14 ? pick(r, ['#f0a04a', '#e58a35', '#ffb866']) : pick(r, ['#c4622a', '#b04f1e', '#d97a35']);
    const q = ((a / TAU) * 9 + 9) % 1; if (d > 262 && d < 318) return Math.hypot((q - 0.5) * d * TAU / 9, d - 290) < 27 ? (Math.hypot((q - 0.5) * d * TAU / 9, d - 290) < 13 ? pick(r, ['#ff9a7a', '#ffb08a']) : pick(r, ['#d92f26', '#ec4a35'])) : r() < 0.28 ? pick(r, ['#5d9c34', '#86bb4a']) : pick(r, ['#ffd45e', '#ffc23a', '#fff0b8']);
    return r() < 0.09 ? pick(r, ['#e8641f', '#7ba83c', '#8a4a20', '#f7e2c0']) : pick(r, ['#ffcf4a', '#ffe08a', '#f7b52a', '#fff3c9', '#f0a51f']);
  }
  return pick(r, ['#e9c46a', '#d9a83c', '#f3d88c']);
};
const mk = (pts: number[][], c: number[], n: number): T => ({p: pts.flat(), c, x: pts.reduce((s, q) => s + q[0], 0) / 4, y: pts.reduce((s, q) => s + q[1], 0) / 4, n});
const ring = (r0: number, r1: number, n: number, per: number, f: (i: number) => string[], seed: number) => { const g = 0.09; return Array.from({length: n}, (_, i) => { const r = mulberry32(seed * 100 + (i % per)), q = (u: number, d: number) => { const a = ((i + u) / n) * TAU; return [Math.cos(a) * d, Math.sin(a) * d]; }; return mk([q(g, r0 + 1.6), q(1 - g, r0 + 1.6), q(1 - g, r1 - 1.6), q(g, r1 - 1.6)], pick(r, f(i)), r()); }); };
const FOOD = (() => { const r = mulberry32(1), o: T[] = []; for (let k = 0; k < 15; k++) { const r0 = k * 22.6, r1 = r0 + 22.6, n = Math.max(5, Math.round(((r0 + 11) * TAU) / 22.6)); for (let i = 0; i < n; i++) { const q = (u: number, d: number) => { const a = ((i + u + (k % 2) * 0.5) / n) * TAU; return [Math.cos(a) * d + (r() - 0.5) * 3, Math.sin(a) * d + (r() - 0.5) * 3]; }; const t = mk([q(0.07, r0 + 1.4), q(0.93, r0 + 1.4), q(0.93, r1 - 1.4), q(0.07, r1 - 1.4)], [0, 0, 0], r()); t.c = col(t.x, t.y, r); o.push(t); } } return o; })();
const RA = [...ring(344, 366, 96, 8, () => ['#1f7a6b', '#2a917e'], 2), ...ring(366, 398, 72, 6, (i) => (i % 6 < 3 ? ['#f3d88c', '#e9c46a'] : ['#a3242f', '#c0323a']), 3)];
const RB = [...ring(398, 430, 80, 10, (i) => (i % 5 === 2 ? ['#ffffff', '#f2ead6'] : ['#145c66', '#1a7480', '#0f4a58']), 4), ...ring(430, 456, 120, 15, (i) => (i % 3 ? ['#e9c46a', '#d9a83c'] : ['#a3242f', '#c0323a']), 5)];
const BG = (() => { const r = mulberry32(6), o: T[] = [], S = 27; for (let j = -1; j < H / S + 1; j++) for (let i = -1; i < W / S + 1; i++) { const x = i * S - CX, y = j * S - CY, w = Math.sin((i * S) / 150 + Math.sin(j / 5)) * 10; const d = Math.hypot(x + S / 2, y + S / 2); if (d < 440) continue; const e = () => (r() - 0.5) * 4.5; const f = (d - 460) / 1000 + (r() - 0.5) * 0.12; o.push(mk([[x + 2 + e(), y + 2 + w + e()], [x + S - 2 + e(), y + 2 + w + e()], [x + S - 2 + e(), y + S - 2 + w + e()], [x + 2 + e(), y + S - 2 + w + e()]], d < 500 ? pick(r, ['#0c3a3c', '#0f4446']) : f < 0.3 ? pick(r, ['#2f8f7a', '#3aa088', '#257a69']) : f < 0.6 ? pick(r, ['#1f7364', '#277f6e', '#19604f']) : pick(r, ['#145246', '#1a5f50', '#0f463c']), r())); } return o; })();

export const M070KabsaMosaic: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#082624'; g.fillRect(0, 0, W, H); g.translate(CX, CY);
    const draw = (A: T[], rot: number, k: number) => { const c = Math.cos(rot), s = Math.sin(rot); for (const q of A) { const x = q.x * c - q.y * s, y = q.x * s + q.y * c, d = Math.hypot(x, y);
      const w = Math.cos(TAU * (d / 520 - 2 * t)), tw = Math.sin(TAU * (t * (1 + Math.floor(q.n * 3)) + q.n * 7)), li = k * Math.pow(Math.max(0, w), 5) * (0.3 + q.n * 0.7) + 0.16 * Math.max(0, tw) ** 6 + (q.n - 0.5) * 0.12;
      const m = (v: number) => Math.round(li > 0 ? v + (255 - v) * Math.min(0.8, li) : v * (1 + li)); g.fillStyle = `rgb(${m(q.c[0])},${m(q.c[1])},${m(q.c[2])})`; g.beginPath(); for (let i = 0; i < 8; i += 2) { const px = q.p[i] * c - q.p[i + 1] * s, py = q.p[i] * s + q.p[i + 1] * c; if (i) g.lineTo(px, py); else g.moveTo(px, py); } g.closePath(); g.fill(); } };
    draw(BG, 0, 0.32); const sh = g.createRadialGradient(24, 34, 430, 24, 34, 530); sh.addColorStop(0, 'rgba(0,18,18,.75)'); sh.addColorStop(1, 'rgba(0,18,18,0)'); g.fillStyle = sh; g.beginPath(); g.arc(24, 34, 530, 0, TAU); g.fill();
    g.fillStyle = '#3a2410'; g.beginPath(); g.arc(0, 0, 459, 0, TAU); g.fill();
    draw(FOOD, 0, 0.6); draw(RA, (TAU / 12) * 2 * t, 0.6); draw(RB, (-TAU / 8) * t, 0.6);
  });
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
