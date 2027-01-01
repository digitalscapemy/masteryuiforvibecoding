// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const Cv = ({draw, k = 2}) => { const r = useRef(null), t = useT(); useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; draw(g, t); }); return <canvas ref={r} width={W * k} height={H * k} style={{position: 'absolute', width: W, height: H}} />; };
const mix = (a, b, u) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s) => Math.round(((p >> s) & 255) * (1 - u) + ((q >> s) & 255) * u); return `rgb(${f(16)},${f(8)},${f(0)})`; };
const r = mulberry32(292);
const spine = Array.from({length: 80}, (_, i) => { const u = i / 79; let x, y; if (u < 0.62) { const v = u / 0.62; x = 30 + 96 * Math.sin(v * Math.PI * 1.02) - v * 26; y = -250 + v * 440; } else { const v = (u - 0.62) / 0.38, a = Math.PI * (0.98 - v * 2.5), R = 92 * (1 - v * 0.66); x = 2 - 92 + R * Math.cos(a) * -1 * -1 + 0 + 92 * 0; x = -88 - Math.cos(a) * -R * 1 + 0; y = 190 + Math.sin(a) * R; } return [x, y, u]; });
const wid = (u) => u < 0.1 ? 44 + u * 200 : u < 0.62 ? 64 + 34 * Math.sin(((u - 0.1) / 0.52) * Math.PI) - (u - 0.1) * 40 : 46 * (1 - (u - 0.62) / 0.38) + 7;
const ST = []; for (let i = 0; i < 79; i++) { const [x0, y0, u] = spine[i], [x1, y1] = spine[i + 1], a = Math.atan2(y1 - y0, x1 - x0) + Math.PI / 2, n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 2.6)), band = Math.floor(u * 22) % 2; for (let k = 0; k < n; k++) { const f = k / n, x = x0 + (x1 - x0) * f, y = y0 + (y1 - y0) * f, w = wid(u) + (r() - 0.5) * 6; ST.push([x - Math.cos(a) * w, y - Math.sin(a) * w, x + Math.cos(a) * w * 0.1, y + Math.sin(a) * w * 0.1, mix(band ? '#f2b030' : '#e08a1c', '#ffdf8a', r() * 0.35), u]); ST.push([x + Math.cos(a) * w * 0.04, y + Math.sin(a) * w * 0.04, x + Math.cos(a) * w, y + Math.sin(a) * w, mix(band ? '#d8891a' : '#b9630f', '#f2b030', r() * 0.4), u]); } }
const WEED = [[-620, 0.9, '#1f7d72'], [-520, 1.15, '#2fa08c'], [440, 1.25, '#1f7d72'], [560, 0.95, '#3cb59c'], [760, 1.2, '#2a8f80'], [-380, 0.7, '#3cb59c'], [960, 0.9, '#1f7d72']];
const draw = (g, t) => {
  let b = g.createRadialGradient(1000, 480, 60, 960, 540, 1200); b.addColorStop(0, '#f2f0e2'); b.addColorStop(1, '#bcd3cb'); g.fillStyle = b; g.fillRect(0, 0, W, H); g.lineCap = 'round';
  for (let i = 0; i < 148; i++) { g.strokeStyle = i % 2 ? 'rgba(60,90,80,.13)' : 'rgba(255,255,255,.3)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(i * 13, 0); g.lineTo(i * 13, H); g.stroke(); } for (let i = 0; i < 120; i++) { g.strokeStyle = i % 2 ? 'rgba(60,90,80,.12)' : 'rgba(255,255,255,.26)'; g.beginPath(); g.moveTo(0, i * 9); g.lineTo(W, i * 9); g.stroke(); }
  const s = (x0, y0, x1, y1, c, w = 4.2) => { g.strokeStyle = 'rgba(30,40,35,.22)'; g.lineWidth = w; g.beginPath(); g.moveTo(x0 + 2, y0 + 3.5); g.lineTo(x1 + 2, y1 + 3.5); g.stroke(); g.strokeStyle = c; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.26)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x0, y0 - 1); g.lineTo(x1, y1 - 1); g.stroke(); };
  // jalur ombak jahitan
  for (let k = 0; k < 5; k++) for (let i = 0; i < 50; i++) { const x = ((i * 40 + t * 400 * (k % 2 ? 1 : -1)) % 2000 + 2000) % 2000 - 40, y = 110 + k * 46 + 12 * Math.sin((x / 2000) * TAU * 5 + k); s(x, y, x + 21, y + 5 * Math.cos((x / 2000) * TAU * 5 + k), ['#7fbcc4', '#a8d3d3', '#5fa3b3'][k % 3], 4); }
  for (let i = 0; i < 300; i++) { const x = (i * 97) % 1920, y = 1006 + ((i * 53) % 74) - 20 * Math.sin(x / 260); s(x, y, x + 24, y - 3, ['#e3c48a', '#d3ad6c', '#f0d9a8'][i % 3], 6); }
  for (const [wx, sc, c] of WEED) for (let i = 0; i < 74; i++) { const u = i / 74, sw = 70 * u * Math.sin(TAU * (t * 2 + wx * 0.0013 - u * 0.4)), x = 960 + wx + sw + 16 * Math.sin(u * 9), y = 1030 - u * 620 * sc, w = 34 * Math.sin(Math.PI * (0.1 + u * 0.88)) + 4, d = Math.sin(u * 20) > 0 ? 1 : -1; s(x, y + 8, x - w, y - 9 - 0 * d, c, 6.4); s(x, y + 8, x + w, y - 9, mix(c, '#c8f2dc', 0.28), 6.4); }
  // kuda laut
  const ox = 1010 + 24 * Math.sin(TAU * t), oy = 540 + 46 * Math.sin(TAU * t * 2), an = 0.06 * Math.sin(TAU * (t * 2 + 0.2)); g.save(); g.translate(ox, oy); g.rotate(an); g.scale(1.18, 1.18);
  for (let i = 0; i < 26; i++) { const u = i / 25, fl = 10 * Math.sin(TAU * (t * 16 - u * 2)), y = -60 + u * 130; s(50 - 12 * Math.sin(u * 3), y, -44 - 24 * Math.sin(Math.PI * u) + fl, y - 20 + fl * 0.6, i % 2 ? '#e8604f' : '#ff8f78', 5); }
  for (const q of ST) { const k = q[5] > 0.62 ? 9 * ((q[5] - 0.62) / 0.38) * Math.sin(TAU * (t * 3 - q[5])) : 0; s(q[0] + k, q[1], q[2] + k, q[3], q[4], 3.8); }
  for (let i = 0; i < 9; i++) { const [x, y, u] = spine[6 + i * 5]; s(x + 62 + Math.sin(i * 0.4) * 30, y, x + 86 + Math.sin(i * 0.4) * 34, y + 4, '#8f4a0c', 6); }
  // kepala
  for (let i = 0; i < 56; i++) { const u = i / 55, a = -2.9 + u * 3.9, R = 66; s(50, -292, 50 + Math.cos(a) * R, -292 + Math.sin(a) * R * 0.95, mix('#f2b030', '#ffe29a', (i % 5) / 7), 5); s(50, -292, 50 + Math.cos(a + 3.1) * R, -292 + Math.sin(a + 3.1) * R * 0.95, mix('#e39a22', '#ffdf8a', (i % 4) / 7), 5); }
  for (let i = 0; i < 44; i++) { const u = i / 43, w = 22 - 8 * Math.sin(u * 2.6) + (u > 0.88 ? 8 : 0); s(100 + u * 104, -284 + u * 22 - w, 100 + u * 104 - 3, -284 + u * 22 + w, mix('#f2b030', '#c8741a', u * 0.6 + (i % 3) * 0.1), 3.6); }
  for (let i = 0; i < 5; i++) { const a = -2.3 + i * 0.36; for (let k = -3; k <= 3; k++) s(50 + Math.cos(a) * 56 + k * 3, -292 + Math.sin(a) * 56, 50 + Math.cos(a) * (96 - Math.abs(i - 2) * 9), -292 + Math.sin(a) * (96 - Math.abs(i - 2) * 9), i % 2 ? '#ff8f78' : '#e8604f', 3.6); }
  for (let i = 0; i < 30; i++) { const a = (i / 30) * TAU; s(62, -300, 62 + Math.cos(a) * 25, -300 + Math.sin(a) * 25, '#fffdf2', 4); } for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU; s(68, -300, 68 + Math.cos(a) * 12, -300 + Math.sin(a) * 12, '#143a3c', 3.6); } s(72, -306, 74, -306, '#fff', 6);
  // gear dada
  const ga = t * TAU * 2; for (const [cx, cy, R, n, d, c] of [[78, -20, 42, 10, 1, '#2f9c98'], [64, 74, 30, 7, -1.43, '#d9534a']]) { const A = d === 1 ? ga : -ga * 10 / 7 * 1 + 0.2; const A2 = d === 1 ? ga : -(t * TAU * 3); for (let i = 0; i < 44; i++) { const a = (i / 44) * TAU; s(cx + Math.cos(a) * R * 0.34, cy + Math.sin(a) * R * 0.34, cx + Math.cos(a) * R, cy + Math.sin(a) * R, mix(c, '#ffffff', (i % 3) * 0.12), 4); } for (let i = 0; i < n; i++) { const a = A2 + (i / n) * TAU; for (const k of [-0.07, 0, 0.07]) s(cx + Math.cos(a + k) * R * 0.94, cy + Math.sin(a + k) * R * 0.94, cx + Math.cos(a + k) * R * 1.28, cy + Math.sin(a + k) * R * 1.28, c, 5); } s(cx + Math.cos(A2) * R * 0.5, cy + Math.sin(A2) * R * 0.5, cx + Math.cos(A2) * R * 0.84, cy + Math.sin(A2) * R * 0.84, '#ffe29a', 6); }
  g.restore();
  for (let i = 0; i < 12; i++) { const u = (t * 2 + i / 12) % 1, x = ox + 250 + 20 * Math.sin(u * 9 + i), y = oy - 300 - u * 420 + i * 14, R = 8 + (i % 3) * 6; for (let k = 0; k < 9; k++) { const a = (k / 9) * TAU; g.globalAlpha = Math.sin(Math.PI * u); s(x + Math.cos(a) * R, y + Math.sin(a) * R, x + Math.cos(a + 0.5) * R, y + Math.sin(a + 0.5) * R, '#5fa3b3', 3.4); } g.globalAlpha = 1; }
};
/** Kuda laut robot bergear dalam rumpai, sulaman benang satin. */
export const Z0292SeahorseThread: React.FC = () => {
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
