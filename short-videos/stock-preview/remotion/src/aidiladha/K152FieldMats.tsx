import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const Cv: React.FC<{draw: (c: C) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; draw(c); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
const lin = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rad = (c: C, x: number, y: number, r: number, ...s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const poly = (c: C, f: string | CanvasGradient, ...p: number[][]) => { c.fillStyle = f; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Dari atas: saf tikar terbentang sebaris demi sebaris di padang rumput pagi raya. */
const ease = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : 1 - (1 - x) ** 3);
const GR = (() => { const r = mulberry32(5); return Array.from({length: 5200}, () => [r() * W, r() * H, r() * TAU, 5 + r() * 10, r()]); })();
const PAL = [['#c7453a', '#f3d9a4', '#7f2230'], ['#2f6fa3', '#f4e4bd', '#183f66'], ['#e09a34', '#fff1cf', '#9b5a17'], ['#7a4b94', '#f1dcc0', '#47265c'], ['#2a8f86', '#f6e7c3', '#14524f'], ['#d8735a', '#fbe8c8', '#8d3a2c']];
const NR = 7, NC = 15, X0 = 640, DX = 88, DY = 148;
const MT = (() => { const r = mulberry32(19); return Array.from({length: NR * NC}, () => ({k: Math.floor(r() * 6), a: (r() - 0.5) * 0.05, d: r() * 0.02, p: Math.floor(r() * 3), m: r()})); })();
const FL = (() => { const r = mulberry32(31); return Array.from({length: 110}, () => ({x: r() * 600, y: r() * H, k: r(), s: 0.6 + r() * 0.7})); })();

export const K152FieldMats: React.FC = () => {
  const t = fr(useT() + 0.62);
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = '#6fae4c'; c.fillRect(0, 0, W, H); for (let i = 0; i < 13; i++) { c.fillStyle = i % 2 ? '#77b753' : '#68a647'; c.fillRect(0, i * 90 - 40, W, 90); }
    c.lineCap = 'round'; for (const [x, y, a, l, o] of GR) { const s = 2.5 * wave(t, 2, x / 900 + y / 1300); c.strokeStyle = o > 0.6 ? 'rgba(196,226,120,0.5)' : o > 0.3 ? 'rgba(62,120,46,0.42)' : 'rgba(40,96,40,0.34)'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l * 0.5 + s, y - Math.abs(Math.sin(a)) * l); c.stroke(); }
    // bunga liar di ruang kiri
    for (const f of FL) { c.save(); c.translate(f.x + 2.5 * wave(t, 2, f.y / 700), f.y); c.scale(f.s, f.s); c.fillStyle = 'rgba(30,70,30,0.3)'; c.beginPath(); c.arc(4, 5, 9, 0, TAU); c.fill(); for (let i = 0; i < 5; i++) { c.rotate(TAU / 5); c.fillStyle = f.k > 0.5 ? '#ffffff' : '#ffe06a'; c.beginPath(); c.ellipse(0, -6.5, 4.4, 6, 0, 0, TAU); c.fill(); } c.fillStyle = '#f0a330'; c.beginPath(); c.arc(0, 0, 3.6, 0, TAU); c.fill(); c.restore(); }
    // tali penanda saf
    for (let r = 0; r <= NR; r++) { const y = 26 + r * DY; c.strokeStyle = 'rgba(30,70,30,0.3)'; c.lineWidth = 4; c.beginPath(); c.moveTo(X0 - 60, y + 5); c.lineTo(W, y + 5); c.stroke(); c.strokeStyle = '#fbf6e4'; c.lineWidth = 4; c.beginPath(); c.moveTo(X0 - 60, y); for (let x = X0 - 60; x <= W; x += 50) c.lineTo(x, y + 1.4 * wave(t, 3, x / 500 + r * 0.3)); c.stroke(); c.fillStyle = '#c98a4e'; c.beginPath(); c.arc(X0 - 60, y, 8, 0, TAU); c.fill(); }
    for (let r = 0; r < NR; r++) for (let i = 0; i < NC; i++) {
      const m = MT[r * NC + i], x = X0 + i * DX + DX / 2, y = 26 + r * DY + DY / 2, u = ease((t - 0.03 - r * 0.068 - i * 0.006 - m.d) / 0.09), v = ease((t - 0.8 - (NR - 1 - r) * 0.013 - i * 0.003) / 0.07), k = u * (1 - v); if (k < 0.005) continue;
      const w = 74, h = 122, L = h * k, [A, B, D] = PAL[m.k]; c.save(); c.translate(x, y); c.rotate(m.a); c.fillStyle = 'rgba(24,56,24,0.34)'; c.beginPath(); c.roundRect(-w / 2 + 6, h / 2 - L + 8, w, L, 4); c.fill();
      c.save(); c.beginPath(); c.rect(-w / 2 - 2, h / 2 - L - 1, w + 4, L + 10); c.clip(); c.fillStyle = A; c.fillRect(-w / 2, -h / 2, w, h); c.strokeStyle = B; c.lineWidth = 3.4; c.strokeRect(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12); c.fillStyle = D; c.beginPath(); c.moveTo(-w / 2 + 14, h / 2 - 14); c.lineTo(-w / 2 + 14, -10); c.bezierCurveTo(-w / 2 + 14, -34, -8, -34, 0, -50); c.bezierCurveTo(8, -34, w / 2 - 14, -34, w / 2 - 14, -10); c.lineTo(w / 2 - 14, h / 2 - 14); c.fill(); c.strokeStyle = B; c.lineWidth = 2.4; c.stroke();
      if (m.p === 0) { for (let q = 0; q < 4; q++) { c.save(); c.translate(0, -10 + q * 16); c.rotate(TAU / 8); c.fillStyle = B; c.fillRect(-5, -5, 10, 10); c.restore(); } } else if (m.p === 1) { c.fillStyle = B; for (let q = 0; q < 8; q++) { const a = (q / 8) * TAU; c.beginPath(); c.ellipse(Math.cos(a) * 11, 12 + Math.sin(a) * 11, 6.5, 3, a, 0, TAU); c.fill(); } } else { c.strokeStyle = B; c.lineWidth = 3; for (let q = 0; q < 4; q++) { c.beginPath(); c.moveTo(-16, 4 + q * 13); c.lineTo(0, -5 + q * 13); c.lineTo(16, 4 + q * 13); c.stroke(); } }
      c.fillStyle = 'rgba(255,255,255,0.10)'; c.fillRect(-w / 2, -h / 2, w * 0.3, h); c.restore();
      c.fillStyle = B; for (const yy of [h / 2, h / 2 - L]) for (let q = 0; q < 9; q++) c.fillRect(-w / 2 + 3 + q * 8.3, yy === h / 2 ? yy : yy - 6, 2.4, 6);
      if (k < 0.97) { const yy = h / 2 - L, rr = 13 * (1 - k * 0.6); c.fillStyle = lin(c, 0, yy - rr, 0, yy + rr, [0, D], [0.35, B], [0.6, A], [1, D]); c.beginPath(); c.roundRect(-w / 2 - 1, yy - rr, w + 2, rr * 2, rr); c.fill(); }
      // sandal di belakang sesetengah tikar
      if (m.m > 0.62) { const o = Math.min(1, Math.max(0, (k - 0.8) * 5)); c.globalAlpha = o; for (const s of [-1, 1]) { c.fillStyle = 'rgba(24,56,24,0.3)'; c.beginPath(); c.ellipse(s * 7 + 2, h / 2 + 15, 5, 10, 0, 0, TAU); c.fill(); c.fillStyle = m.m > 0.82 ? '#5a3a28' : '#f4ead2'; c.beginPath(); c.ellipse(s * 7, h / 2 + 12, 5, 10, 0, 0, TAU); c.fill(); } c.globalAlpha = 1; }
      c.restore();
    }
    // bayang awan lalu
    for (let i = 0; i < 2; i++) { const x = fr(i / 2 + t) * (W + 1400) - 700, y = 300 + i * 420; c.fillStyle = rad(c, x, y, 480, [0, 'rgba(20,60,40,0.24)'], [0.7, 'rgba(20,60,40,0.12)'], [1, 'rgba(20,60,40,0)']); c.fillRect(x - 480, y - 480, 960, 960); }
    c.fillStyle = lin(c, 0, 0, W, H, [0, 'rgba(255,246,190,0.24)'], [0.5, 'rgba(255,246,190,0)'], [1, 'rgba(10,50,40,0.18)']); c.fillRect(0, 0, W, H);
  }} /></AbsoluteFill>;
};
