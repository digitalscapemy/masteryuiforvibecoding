// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const Cv = ({draw, k = 2}) => { const r = useRef(null), t = useT(); useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; draw(g, t); }); return <canvas ref={r} width={W * k} height={H * k} style={{position: 'absolute', width: W, height: H}} />; };
const ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
const N = 420, r = mulberry32(208), SP = Array.from({length: N}, () => ({p: r(), a: -Math.PI * (0.08 + r() * 0.84), v: 300 + r() * 760, l: 0.05 + r() * 0.1, w: 1.2 + r() * 2.6, q: r()}));
const arm = (g, x0, y0, x1, y1, w, c0, c1) => { const a = Math.atan2(y1 - y0, x1 - x0); g.save(); g.translate(x0, y0); g.rotate(a); const d = Math.hypot(x1 - x0, y1 - y0), q = g.createLinearGradient(0, -w / 2, 0, w / 2); q.addColorStop(0, c0); q.addColorStop(0.3, c1); q.addColorStop(1, '#07090e'); g.fillStyle = q; g.beginPath(); g.moveTo(0, -w / 2); g.lineTo(d, -w * 0.38); g.lineTo(d, w * 0.38); g.lineTo(0, w / 2); g.fill(); g.restore(); };
const draw = (g, t) => {
  const go = 0.5 - 0.5 * Math.cos(TAU * t), x = 900 + go * 620, y = 742, fl = 0.72 + 0.28 * Math.sin(TAU * t * 97) * Math.sin(TAU * t * 61);
  g.fillStyle = '#05070c'; g.fillRect(0, 0, W, H);
  let b = g.createRadialGradient(x, y, 10, x, y, 1150); b.addColorStop(0, `rgba(90,150,255,${0.55 * fl})`); b.addColorStop(0.3, `rgba(36,70,150,${0.34 * fl})`); b.addColorStop(1, 'rgba(6,9,18,0)'); g.fillStyle = b; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 7; i++) { const px = 120 + i * 300, d = Math.abs(px - x) / 1400, k = Math.max(0.05, 0.42 - d * 0.4) * fl; g.fillStyle = `rgba(${40 + 50 * k},${60 + 90 * k},${110 + 140 * k},${0.25 + k * 0.4})`; g.fillRect(px, 0, 34, 742); g.fillRect(px - 22, 0, 78, 26); g.beginPath(); g.moveTo(px + 34, 110); g.lineTo(px + 300, 30); g.lineTo(px + 300, 52); g.lineTo(px + 34, 134); g.fill(); }
  // plat keluli
  const pl = g.createLinearGradient(0, 742, 0, 1080); pl.addColorStop(0, '#39445c'); pl.addColorStop(0.12, '#1c2434'); pl.addColorStop(1, '#080b12'); g.fillStyle = pl; g.fillRect(0, 748, W, 332);
  b = g.createRadialGradient(x, 770, 5, x, 770, 560); b.addColorStop(0, `rgba(170,205,255,${0.75 * fl})`); b.addColorStop(1, 'rgba(80,130,255,0)'); g.save(); g.beginPath(); g.rect(0, 748, W, 332); g.clip(); g.translate(x, 770); g.scale(1, 0.42); g.translate(-x, -770); g.fillStyle = b; g.fillRect(-500, -400, 3000, 2600); g.restore();
  g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 4; for (let i = -6; i < 14; i++) { g.beginPath(); g.moveTo(i * 180 + 300, 750); g.lineTo(i * 300 - 260, 1080); g.stroke(); }
  g.fillStyle = '#121826'; g.fillRect(0, 736, W, 16); g.fillStyle = `rgba(150,190,255,${0.5 * fl})`; g.fillRect(x - 420, 735, 840, 2.5);
  // manik kimpal: panas dekat torch, sejuk bila jauh
  for (let i = 0; i < 74; i++) { const bx = 896 + i * 8.5; const dist = Math.abs(bx - x); const ahead = t < 0.5 ? bx <= x : true; const past = t < 0.5 ? Math.max(0, x - bx) : dist; const hot = Math.exp(-past / 150) * (ahead ? 1 : 0); g.fillStyle = `rgb(${86 + 169 * hot},${92 + 110 * hot * hot},${108 - 30 * hot + 90 * hot ** 6})`; g.beginPath(); g.ellipse(bx, 741, 7.5, 6, 0, 0, TAU); g.fill(); }
  // lengan
  const wx = x + 116, wy = y - 250, ex = 1470 + go * 190, ey = 190 - go * 20;
  g.fillStyle = '#0d1220'; g.fillRect(1640, -20, 240, 120); arm(g, 1760, 60, ex, ey, 120, '#5a6c92', '#232e46'); arm(g, ex, ey, wx, wy, 88, '#6d86b8', '#27344f');
  for (const [a, c, R] of [[1760, 60, 74], [ex, ey, 66], [wx, wy, 44]]) { g.fillStyle = '#10172a'; g.beginPath(); g.arc(a, c, R, 0, TAU); g.fill(); g.strokeStyle = `rgba(140,185,255,${0.5 * fl})`; g.lineWidth = 4; g.beginPath(); g.arc(a, c, R - 3, 1.7, 3.6); g.stroke(); g.fillStyle = '#ff8a2c'; g.beginPath(); g.arc(a, c, R * 0.28, 0, TAU); g.fill(); }
  g.strokeStyle = '#151c2e'; g.lineWidth = 20; g.lineCap = 'round'; g.beginPath(); g.moveTo(ex, ey - 30); g.bezierCurveTo(ex - 60, ey - 130, wx + 130, wy - 220, wx + 10, wy - 20); g.stroke();
  g.strokeStyle = '#2f3c59'; g.lineWidth = 34; g.beginPath(); g.moveTo(wx, wy); g.lineTo(x + 52, y - 112); g.stroke(); g.strokeStyle = '#d07a2e'; g.lineWidth = 22; g.beginPath(); g.moveTo(x + 50, y - 108); g.lineTo(x + 18, y - 40); g.stroke(); g.strokeStyle = '#dfe9ff'; g.lineWidth = 5; g.beginPath(); g.moveTo(x + 16, y - 36); g.lineTo(x + 3, y - 8); g.stroke();
  // asap
  for (let i = 0; i < 9; i++) { const u = (t * 3 + i / 9) % 1, sx = x - 30 + Math.sin(i * 2.1 + u * 4) * 46 - u * 90, sy = y - 20 - u * 520, R = 30 + u * 130, q = g.createRadialGradient(sx, sy, 0, sx, sy, R); q.addColorStop(0, `rgba(120,150,210,${0.16 * Math.sin(Math.PI * u)})`); q.addColorStop(1, 'rgba(120,150,210,0)'); g.fillStyle = q; g.fillRect(sx - R, sy - R, R * 2, R * 2); }
  // percikan
  for (const s of SP) { const per = Math.round(1 / (s.l * 1.3)), u = (t * per + s.p) % 1, T = u * 1.15, ph = (Math.floor(t * per + s.p) * 0.37 + s.q) % 1, t0 = ((Math.floor(t * per + s.p) - s.p) / per + 1) % 1, x0 = 900 + (0.5 - 0.5 * Math.cos(TAU * t0)) * 620; const X = (q) => x0 + Math.cos(s.a) * s.v * q, Y = (q) => { const yy = y - 6 + Math.sin(s.a) * s.v * q + 760 * q * q; return yy > 752 ? 752 - (yy - 752) * 0.28 : yy; }; const al = (1 - u) ** 1.2; g.strokeStyle = `rgba(255,${190 + 60 * (1 - u) - 90 * u},${120 + 120 * (1 - u) - 100 * u},${al})`; g.lineWidth = s.w * (1.2 - u * 0.7); g.beginPath(); g.moveTo(X(Math.max(0, T - 0.035)), Y(Math.max(0, T - 0.035))); g.lineTo(X(T), Y(T)); g.stroke(); }
  b = g.createRadialGradient(x, y - 4, 0, x, y - 4, 210 * fl); b.addColorStop(0, 'rgba(255,255,255,1)'); b.addColorStop(0.1, 'rgba(225,238,255,.95)'); b.addColorStop(0.3, 'rgba(130,180,255,.42)'); b.addColorStop(1, 'rgba(70,120,255,0)'); g.fillStyle = b; g.fillRect(x - 220, y - 224, 440, 440);
};
/** Lengan mengimpal kelim keluli dalam kilang gelap, percikan api memancut. */
export const Z0208ArcWelder: React.FC = () => {
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
