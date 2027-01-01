// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const Cv = ({draw, k = 2}) => { const r = useRef(null), t = useT(); useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; draw(g, t); }); return <canvas ref={r} width={W * k} height={H * k} style={{position: 'absolute', width: W, height: H}} />; };
const mix = (a, b, u) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s) => Math.round(((p >> s) & 255) * (1 - u) + ((q >> s) & 255) * u); return `rgb(${f(16)},${f(8)},${f(0)})`; };
const r = mulberry32(239), PER = 960, ST = [], NX = 1090;
const sat = (cx, cy, a, L, w, c0, c1) => { const n = Math.round(L / 5); for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, hw = w * Math.sin(Math.PI * Math.pow(u, 0.8)) + 2, x = cx + Math.cos(a) * u * L, y = cy + Math.sin(a) * u * L, p = a + Math.PI / 2 - 0.45; ST.push([x - Math.cos(p) * hw, y - Math.sin(p) * hw, x + Math.cos(p) * hw, y + Math.sin(p) * hw, mix(c0, c1, Math.min(1, u * 0.9 + r() * 0.15)), 5.4]); } };
const stem = (f, x0, x1, c) => { for (let x = x0; x < x1; x += 11) { const a = f(x), b = f(x + 15); ST.push([x, a, x + 15, b, c, 7]); ST.push([x + 2, a + 6, x + 17, b + 6, '#2f6b3c', 6]); } };
const f0 = (x) => 560 + 90 * Math.sin((x / PER) * TAU); stem(f0, 0, PER, '#4f9455');
for (const [x, s] of [[90, -1], [200, 1], [360, -1], [560, -1], [690, 1], [850, 1]]) { sat(x, f0(x), s * 1.0 - 0.1, 120, 22, '#2f6b3c', '#8fc46a'); }
for (const [x, c0, c1, R] of [[260, '#8e1626', '#ff6a5e', 112], [740, '#1d3f8f', '#7fb2ff', 112]]) { const y = f0(x) + (x < 500 ? -150 : 150); stem((q) => f0(x - 40) + (y - f0(x - 40)) * Math.min(1, (q - x + 40) / 40), x - 40, x, '#4f9455'); for (let i = 0; i < 8; i++) sat(x + Math.cos((i / 8) * TAU) * 22, y + Math.sin((i / 8) * TAU) * 22, (i / 8) * TAU, R, 27, c0, c1); for (let i = 0; i < 40; i++) { const a = i * 2.4, q = Math.sqrt(i) * 4.6; ST.push([x + Math.cos(a) * q - 3, y + Math.sin(a) * q, x + Math.cos(a) * q + 4, y + Math.sin(a) * q + 2, i % 3 ? '#f6b92c' : '#ffe08a', 8]); } }
for (const yy of [250, 870]) for (let x = 0; x < PER; x += 40) { ST.push([x, yy, x + 20, yy - 20, '#b8323e', 7]); ST.push([x + 20, yy - 20, x + 40, yy, '#b8323e', 7]); ST.push([x + 14, yy + 14, x + 26, yy + 14, '#3c7a46', 7]); }
const draw = (g, t) => {
  let b = g.createRadialGradient(900, 480, 60, 960, 540, 1200); b.addColorStop(0, '#f6eedc'); b.addColorStop(1, '#d6c6a4'); g.fillStyle = b; g.fillRect(0, 0, W, H); const sc = t * PER;
  g.lineWidth = 1.6; for (let i = 0; i < 128; i++) { const x = ((i * 15 - sc) % 1920 + 1920) % 1920; g.strokeStyle = i % 2 ? 'rgba(130,105,60,.2)' : 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let i = 0; i < 108; i++) { g.strokeStyle = i % 2 ? 'rgba(130,105,60,.18)' : 'rgba(255,255,255,.3)'; g.beginPath(); g.moveTo(0, i * 10); g.lineTo(W, i * 10); g.stroke(); }
  g.lineCap = 'round'; let best = null; const lim = NX;
  for (let k = -1; k < 3; k++) for (const s of ST) { const ox = k * PER - sc + 200, x0 = s[0] + ox, x1 = s[2] + ox, mx = Math.max(x0, x1); if (mx < -20 || x0 > 1940) continue; if (mx > lim) { const q = mx - lim; if (!best || q < best[0]) best = [q, x1, s[3], s[4]]; if (q < 1000) { g.strokeStyle = 'rgba(70,90,140,.16)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, s[1]); g.lineTo(x1, s[3]); g.stroke(); } continue; }
    g.strokeStyle = 'rgba(60,40,15,.28)'; g.lineWidth = s[5]; g.beginPath(); g.moveTo(x0 + 2, s[1] + 4); g.lineTo(x1 + 2, s[3] + 4); g.stroke(); g.strokeStyle = s[4]; g.beginPath(); g.moveTo(x0, s[1]); g.lineTo(x1, s[3]); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, s[1] - 1.4); g.lineTo(x1, s[3] - 1.4); g.stroke(); }
  // kepala jarum: laluan y licin berkala
  const ny = 560 + 170 * Math.sin(TAU * (t * 9)) * (0.7 + 0.3 * Math.sin(TAU * t * 2)), dip = Math.abs(Math.sin(Math.PI * t * 80)), nx = NX + 6;
  g.fillStyle = 'rgba(40,30,15,.25)'; g.fillRect(nx - 10, 0, 130, H); b = g.createLinearGradient(nx + 40, 0, nx + 120, 0); b.addColorStop(0, '#e9edf0'); b.addColorStop(0.5, '#fff'); b.addColorStop(1, '#8e99a3'); g.fillStyle = b; g.fillRect(nx + 40, 0, 72, H); g.fillStyle = '#2c3a48'; g.fillRect(nx + 72, 0, 8, H);
  g.fillStyle = 'rgba(40,30,15,.3)'; g.beginPath(); g.roundRect(nx - 30, ny - 66, 210, 160, 26); g.fill(); g.fillStyle = '#e2533f'; g.beginPath(); g.roundRect(nx - 44, ny - 92, 210, 160, 26); g.fill(); g.fillStyle = '#b53a2b'; g.fillRect(nx - 44, ny + 24, 210, 14); g.fillStyle = '#fff3df'; g.beginPath(); g.arc(nx + 108, ny - 40, 34, 0, TAU); g.fill(); g.strokeStyle = best ? best[3] : '#c33'; g.lineWidth = 6; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(nx + 108, ny - 40, 10 + i * 4.6, TAU * (t * 12 + i * 0.1), TAU * (t * 12 + i * 0.1) + 4.6); g.stroke(); }
  g.lineWidth = 3.5; g.beginPath(); g.moveTo(nx + 80, ny - 22); g.quadraticCurveTo(nx + 30, ny - 50, nx, ny - 30 + dip * 20); g.stroke(); g.strokeStyle = '#8e99a3'; g.lineWidth = 9; g.beginPath(); g.arc(nx, ny + 6, 27, 0, TAU); g.stroke(); g.fillStyle = '#56636f'; g.beginPath(); g.arc(nx, ny + 6, 15 - dip * 5, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(nx - 2, ny + 2, 6, 0, TAU); g.fill();
};
/** Kepala jarum robot menyulam jalur bunga pada linen yang bergerak. */
export const Z0239NeedleRobot: React.FC = () => {
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
