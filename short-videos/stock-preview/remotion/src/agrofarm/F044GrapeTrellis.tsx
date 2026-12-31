import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gaya lukisan minyak: babak vektor dilukis ke kanvas kecil, kemudian ditiru dengan ribuan sapuan berus yang tetap kedudukannya. */
const SW = 480, SH = 270, K = SW / W;
type S = {x: number; y: number; l: number; w: number; a: number; j: number; k: number; p: number};
const LAY = (() => { const r = mulberry32(44); const mk = (n: number, l: number, w: number): S[] => Array.from({length: n}, () => ({x: r() * W, y: r() * H, l: l * (0.7 + r() * 0.7), w: w * (0.7 + r() * 0.6), a: (r() - 0.5) * 0.9, j: (r() - 0.5) * 2, k: r(), p: r()})); return [mk(2600, 92, 30), mk(5200, 48, 15), mk(8200, 24, 7.5)]; })();
const GR = (() => { const r = mulberry32(45); const b = (x: number, y: number, s: number, n: number) => { const o: {x: number; y: number; r: number; c: number}[] = []; for (let row = 0; row < n; row++) { const m = Math.max(1, Math.round((n - row) * 0.78)); for (let i = 0; i < m; i++) o.push({x: (i - (m - 1) / 2) * 52 * s + (r() - 0.5) * 16, y: row * 44 * s + (r() - 0.5) * 12, r: 32 * s, c: r()}); } return {x, y, g: o}; }; return [b(330, 190, 0.92, 7), b(660, 150, 1.12, 9), b(960, 200, 0.86, 7), b(120, 130, 0.76, 6), b(1240, 130, 0.72, 6)]; })();
const VL = (() => { const r = mulberry32(46); return Array.from({length: 26}, (_, i) => ({x: -20 + i * 62 + r() * 30, y: 60 + r() * 90, s: 0.8 + r() * 0.7, a: r() * 360, c: Math.floor(r() * 4), p: r()})); })();
const BX = 660, BY = 850;

const paint = (c: CanvasRenderingContext2D, t: number) => {
  c.setTransform(K, 0, 0, K, 0, 0);
  const el = (x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, a = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, rx, ry, a, 0, TAU); c.fill(); };
  let g = c.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, '#7f9ec0'); g.addColorStop(0.5, '#e9c68a'); g.addColorStop(1, '#e8a75a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  el(1540, 430, 150, 150, '#ffe6a0'); el(1540, 430, 84, 84, '#fff6d0');
  c.fillStyle = '#8f7fa8'; c.beginPath(); c.moveTo(0, 620); c.quadraticCurveTo(400, 470, 860, 580); c.quadraticCurveTo(1300, 480, W, 570); c.lineTo(W, H); c.lineTo(0, H); c.fill();
  c.fillStyle = '#a9a04a'; c.beginPath(); c.moveTo(0, 690); c.quadraticCurveTo(700, 600, 1200, 660); c.quadraticCurveTo(1600, 620, W, 650); c.lineTo(W, H); c.lineTo(0, H); c.fill();
  for (let i = 0; i < 12; i++) { c.strokeStyle = i % 2 ? '#5f7a34' : '#c99a3e'; c.lineWidth = 9 + i * 2; c.beginPath(); c.moveTo(1500 + (i - 6) * 26, 652); c.lineTo(1500 + (i - 6) * 210, H + 20); c.stroke(); }
  // tiang + rentang pergola
  c.fillStyle = '#5a3a24'; c.fillRect(-10, 40, W + 20, 36); c.fillStyle = '#8f6238'; c.fillRect(-10, 40, W + 20, 12); for (const x of [40, 1390]) { c.fillStyle = '#5a3a24'; c.fillRect(x, 50, 46, 800); c.fillStyle = '#9c6c40'; c.fillRect(x, 50, 16, 800); }
  // tong
  el(BX + 40, BY + 190, 420, 60, '#3b2a24'); c.fillStyle = '#7a4a26'; c.beginPath(); c.moveTo(BX - 340, BY - 90); c.bezierCurveTo(BX - 390, BY + 20, BX - 380, BY + 160, BX - 330, BY + 240); c.lineTo(BX + 330, BY + 240); c.bezierCurveTo(BX + 380, BY + 160, BX + 390, BY + 20, BX + 340, BY - 90); c.fill();
  for (let i = -6; i <= 6; i++) { c.strokeStyle = i < 0 ? '#c08a4e' : '#5a321a'; c.lineWidth = 13; c.beginPath(); c.moveTo(BX + i * 54, BY - 60); c.quadraticCurveTo(BX + i * 63, BY + 90, BX + i * 55, BY + 240); c.stroke(); }
  c.strokeStyle = '#3d3a3e'; c.lineWidth = 32; c.beginPath(); c.ellipse(BX, BY + 6, 362, 92, 0, 0.05, Math.PI - 0.05); c.stroke(); c.strokeStyle = '#a7a3a0'; c.lineWidth = 9; c.beginPath(); c.ellipse(BX, BY, 362, 92, 0, 1.6, Math.PI - 0.1); c.stroke();
  el(BX, BY - 90, 348, 96, '#c98f52'); el(BX, BY - 86, 316, 82, '#4a2614');
  c.save(); c.beginPath(); c.ellipse(BX, BY - 78, 306, 76, 0, 0, TAU); c.clip(); el(BX, BY - 78, 306, 76, '#5f0f2e');
  // wain berpusar: lengan lingkaran, putaran integer
  for (let a = 0; a < 6; a++) { const q = a % 3; c.strokeStyle = ['#a81c48', '#e0486a', '#3a0820'][q]; for (let i = 0; i < 26; i++) { const u = i / 26, th = (a / 6) * TAU + u * 4.6 - TAU * t * 2, r0 = 300 * (1 - u), r1 = 300 * (1 - u - 1 / 26), t1 = th + 4.6 / 26; c.lineWidth = [34, 13, 22][q] * (1 - u * 0.7); c.beginPath(); c.moveTo(BX + r0 * Math.cos(th), BY - 78 + r0 * 0.25 * Math.sin(th)); c.lineTo(BX + r1 * Math.cos(t1), BY - 78 + r1 * 0.25 * Math.sin(t1)); c.stroke(); } }
  c.restore();
  // jus mencurah dari tandan tengah
  for (let i = 0; i < 4; i++) { const u = (4 * t + i / 4) % 1; el(BX + 8 * Math.sin(i * 2), 560 + 200 * u * u, 12, 18, '#a81c48'); }
  // daun + anggur
  const leaf = (x: number, y: number, s: number, a: number, col: string, col2: string) => { c.save(); c.translate(x, y); c.rotate((a * Math.PI) / 180); c.scale(s, s); c.fillStyle = col; c.beginPath(); for (let i = 0; i <= 10; i++) { const th = (i / 10) * TAU, rr = i % 2 ? 92 : 62; c.lineTo(rr * Math.cos(th), rr * Math.sin(th)); } c.fill(); c.fillStyle = col2; c.beginPath(); c.moveTo(0, 0); for (let i = 0; i <= 4; i++) { const th = (i / 10) * TAU, rr = i % 2 ? 84 : 56; c.lineTo(rr * Math.cos(th), rr * Math.sin(th)); } c.fill(); c.restore(); };
  VL.forEach((l) => leaf(l.x, l.y, l.s, l.a + 7 * wave(t, 2, l.p), ['#4f7a34', '#7f9a3a', '#c98a34', '#3b5f38'][l.c], ['#7fa84a', '#b3bf58', '#e9b45a', '#5f8a4a'][l.c]));
  GR.forEach((b, bi) => { const sw = 0.035 * wave(t, 1, bi * 0.2); c.save(); c.translate(b.x, b.y - 60); c.rotate(sw); c.strokeStyle = '#6b4a28'; c.lineWidth = 12; c.beginPath(); c.moveTo(0, -60); c.lineTo(0, 90); c.stroke(); for (const q of b.g) { const y = q.y + 60; el(q.x + 4, y + 6, q.r * 1.05, q.r * 1.08, '#1f1030'); el(q.x, y, q.r, q.r * 1.04, q.c > 0.66 ? '#5a2a72' : q.c > 0.33 ? '#40204f' : '#7a2f5e'); el(q.x + q.r * 0.25, y + q.r * 0.3, q.r * 0.6, q.r * 0.55, q.c > 0.5 ? '#33184a' : '#4f1f48'); el(q.x - q.r * 0.3, y - q.r * 0.32, q.r * 0.42, q.r * 0.36, '#a884c4'); el(q.x - q.r * 0.38, y - q.r * 0.42, q.r * 0.16, q.r * 0.14, '#fbeaff'); } c.restore(); });
  [[210, 1.1, 40, 2], [820, 1.0, 200, 0], [1120, 1.1, 20, 1], [500, 0.9, 130, 3]].forEach(([x, s, a, q], i) => leaf(x, 118, s, a + 6 * wave(t, 2, i * 0.23), ['#5f8a3a', '#8fa540', '#d0923a', '#456f3c'][q], ['#8fb850', '#c4cc60', '#efbc62', '#6b984e'][q]));
};

export const F044GrapeTrellis: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current?.getContext('2d'); if (!c) return; const off = document.createElement('canvas'); off.width = SW; off.height = SH; const o = off.getContext('2d', {willReadFrequently: true})!; paint(o, t); const D = o.getImageData(0, 0, SW, SH).data;
    const at = (x: number, y: number) => (Math.min(SH - 1, Math.max(0, Math.round(y * K))) * SW + Math.min(SW - 1, Math.max(0, Math.round(x * K)))) * 4, lum = (x: number, y: number) => { const i = at(x, y); return D[i] * 0.3 + D[i + 1] * 0.59 + D[i + 2] * 0.11; };
    c.setTransform(2, 0, 0, 2, 0, 0); c.drawImage(off, 0, 0, W, H); c.lineCap = 'round';
    LAY.forEach((L, li) => { for (const s of L) { const e = [16, 10, 6][li], gx = lum(s.x + e, s.y) - lum(s.x - e, s.y), gy = lum(s.x, s.y + e) - lum(s.x, s.y - e), m = Math.hypot(gx, gy); if (li === 2 && m < 9) continue; if (li === 0 && m > 60) continue; const k = Math.min(1, m / 26), a = Math.atan2(gx, -gy) * k + (0.12 + s.a) * (1 - k) + s.a * 0.25, i = at(s.x, s.y), j = s.j * (li === 2 ? 11 : 15), l = s.l * (1 - 0.45 * k), dx = Math.cos(a) * l * 0.5, dy = Math.sin(a) * l * 0.5, ox = -Math.sin(a), oy = Math.cos(a);
      const R = D[i] + j, G = D[i + 1] + j, B = D[i + 2] + j * 0.7; const ln = (off2: number, w: number, col: string) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(s.x - dx + ox * off2, s.y - dy + oy * off2); c.quadraticCurveTo(s.x + ox * (off2 + s.a * 7), s.y + oy * (off2 + s.a * 7), s.x + dx + ox * off2, s.y + dy + oy * off2); c.stroke(); };
      ln(0, s.w, `rgb(${R | 0},${G | 0},${B | 0})`); ln(s.w * 0.3, s.w * 0.2, `rgba(${R * 0.62 | 0},${G * 0.6 | 0},${B * 0.66 | 0},.5)`); ln(-s.w * 0.28, s.w * 0.17, `rgba(${Math.min(255, R * 1.2 + 24) | 0},${Math.min(255, G * 1.2 + 22) | 0},${Math.min(255, B * 1.15 + 18) | 0},.6)`); } });
  }, [t]);
  return (
    <AbsoluteFill style={{background: '#7a6a4a'}}>
      <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />
    </AbsoluteFill>
  );
};
