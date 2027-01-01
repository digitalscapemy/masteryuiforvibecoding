// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const Cv = ({draw, k = 2}) => { const r = useRef(null), t = useT(); useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; draw(g, t); }); return <canvas ref={r} width={W * k} height={H * k} style={{position: 'absolute', width: W, height: H}} />; };
const r = mulberry32(262), PL = Array.from({length: 320}, () => [r() * W, r() * H, r(), r()]);
const J = [[1020, 470, 1, 0, 0], [420, 700, 0.4, 0.35, 1], [1640, 300, 0.34, 0.6, 1], [1560, 820, 0.26, 0.15, 0]];
const jelly = (g, t, [X, Y, S, ph, c]) => {
  const q = (t * 4 + ph) % 1, sq = q < 0.35 ? Math.sin((q / 0.35) * Math.PI / 2) : Math.cos(((q - 0.35) / 0.65) * Math.PI / 2), R = S * (270 - 62 * sq), HH = S * (210 + 54 * sq), x = X + S * 60 * Math.sin(TAU * (t + ph)), y = Y + S * (34 * Math.cos(TAU * (t * 4 + ph) - 1.1) + 40 * Math.sin(TAU * (t * 1 + ph))), C = c ? ['255,120,200', '255,200,235'] : ['70,200,255', '190,245,255'];
  let b = g.createRadialGradient(x, y - HH * 0.3, 0, x, y, R * 2.3); b.addColorStop(0, `rgba(${C[0]},.3)`); b.addColorStop(1, `rgba(${C[0]},0)`); g.fillStyle = b; g.fillRect(x - R * 2.4, y - R * 2.4, R * 4.8, R * 4.8);
  g.lineCap = 'round'; const n = S > 0.5 ? 22 : 12; for (let i = 0; i < n; i++) { const a = (i / n) * TAU, bx = x + Math.cos(a) * R * 0.9, bz = Math.sin(a), L = S * (430 + 120 * Math.sin(i * 2.3)); g.beginPath(); for (let k = 0; k <= 22; k++) { const u = k / 22, sway = S * 46 * u * Math.sin(TAU * (t * 4 + ph - u * 0.75) + i * 0.5), xx = bx + (x - bx) * 0.25 * u * (1 + sq * 0.6) + sway, yy = y + bz * R * 0.17 + u * L * (1 - sq * 0.13); k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.strokeStyle = `rgba(${C[bz > 0 ? 1 : 0]},${0.22 + 0.3 * (bz * 0.5 + 0.5)})`; g.lineWidth = S * (5 + 2 * bz); g.stroke(); const d = (t * 4 + ph + i * 0.37) % 1, u = d, sway = S * 46 * u * Math.sin(TAU * (t * 4 + ph - u * 0.75) + i * 0.5), xx = bx + (x - bx) * 0.25 * u * (1 + sq * 0.6) + sway, yy = y + bz * R * 0.17 + u * L * (1 - sq * 0.13); g.fillStyle = `rgba(255,255,255,${(1 - u) * 0.9})`; g.beginPath(); g.arc(xx, yy, S * 6, 0, TAU); g.fill(); }
  for (let i = 0; i < 5; i++) { const ox = (i - 2) * R * 0.17; for (const [w, al] of [[S * 30, 0.16], [S * 15, 0.3]]) { g.beginPath(); for (let k = 0; k <= 20; k++) { const u = k / 20, xx = x + ox * (1 - u * 0.4) + S * 34 * u * Math.sin(TAU * (t * 4 + ph - u * 0.6) + i), yy = y + u * S * 310; k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.strokeStyle = `rgba(${C[1]},${al})`; g.lineWidth = w; g.stroke(); } }
  const bell = () => { g.beginPath(); g.moveTo(x - R, y); g.bezierCurveTo(x - R * 1.04, y - HH * 1.25, x + R * 1.04, y - HH * 1.25, x + R, y); g.ellipse(x, y, R, R * 0.2, 0, 0, Math.PI); g.closePath(); };
  b = g.createRadialGradient(x - R * 0.3, y - HH * 0.75, S * 10, x, y - HH * 0.2, R * 1.2); b.addColorStop(0, 'rgba(255,255,255,.85)'); b.addColorStop(0.3, `rgba(${C[1]},.45)`); b.addColorStop(0.8, `rgba(${C[0]},.35)`); b.addColorStop(1, `rgba(${C[1]},.75)`); g.fillStyle = b; bell(); g.fill(); g.strokeStyle = `rgba(${C[1]},.9)`; g.lineWidth = S * 5; g.stroke();
  g.save(); bell(); g.clip(); for (let i = -4; i <= 4; i++) { g.strokeStyle = `rgba(255,255,255,.28)`; g.lineWidth = S * 3.5; g.beginPath(); g.moveTo(x, y - HH * 0.95); g.quadraticCurveTo(x + i * R * 0.3, y - HH * 0.7, x + i * R * 0.25, y + R * 0.2); g.stroke(); } for (const k of [0.45, 0.72]) { g.strokeStyle = `rgba(${C[1]},.5)`; g.beginPath(); g.ellipse(x, y - HH * (1 - k) * 0.95 + R * 0.02, R * Math.sqrt(1 - (1 - k) ** 2) * 0.99, R * 0.17 * k, 0, 0, Math.PI); g.stroke(); } g.restore();
  for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + t * TAU, cx = x + Math.cos(a) * R * 0.28, cy = y - HH * 0.42 + Math.sin(a) * R * 0.1, k = 0.6 + 0.4 * sq; b = g.createRadialGradient(cx, cy, 0, cx, cy, S * 62); b.addColorStop(0, `rgba(255,255,255,${k})`); b.addColorStop(0.25, c ? `rgba(140,240,255,${k * 0.8})` : `rgba(255,150,220,${k * 0.8})`); b.addColorStop(1, 'rgba(255,150,220,0)'); g.fillStyle = b; g.fillRect(cx - S * 62, cy - S * 62, S * 124, S * 124); }
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI, px = x + Math.cos(a) * R * 0.97, py = y + Math.sin(a) * R * 0.19; g.fillStyle = `rgba(255,255,255,${0.4 + 0.6 * Math.max(0, Math.sin(TAU * (t * 4 - i / 16)))})`; g.beginPath(); g.arc(px, py, S * 6, 0, TAU); g.fill(); }
};
const draw = (g, t) => {
  let b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#0a3a66'); b.addColorStop(0.5, '#06193f'); b.addColorStop(1, '#03071c'); g.fillStyle = b; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 6; i++) { const x = 200 + i * 330 + 60 * Math.sin(TAU * (t + i * 0.2)); b = g.createLinearGradient(0, 0, 0, 900); b.addColorStop(0, 'rgba(120,210,255,.13)'); b.addColorStop(1, 'rgba(120,210,255,0)'); g.fillStyle = b; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 90, 0); g.lineTo(x + 20, 900); g.lineTo(x - 200, 900); g.fill(); }
  for (const [x, y, s, p] of PL) { const yy = ((y - t * H * (1 + Math.floor(s * 2))) % H + H) % H, xx = x + 24 * Math.sin(TAU * (t + p)); g.fillStyle = `rgba(150,220,255,${(0.15 + p * 0.45) * Math.min(1, yy / 80, (H - yy) / 80)})`; g.beginPath(); g.arc(xx, yy, 1 + s * 3.2, 0, TAU); g.fill(); }
  for (let i = J.length - 1; i >= 0; i--) jelly(g, t, J[i]);
};
/** Obor-obor robot lembut berdenyut dalam laut dalam, zarah bercahaya. */
export const Z0262SoftJelly: React.FC = () => {
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
