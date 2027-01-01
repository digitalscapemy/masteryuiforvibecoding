// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const Cv = ({draw, k = 2}) => { const r = useRef(null), t = useT(); useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; draw(g, t); }); return <canvas ref={r} width={W * k} height={H * k} style={{position: 'absolute', width: W, height: H}} />; };
const r = mulberry32(240), GR = Array.from({length: 2600}, () => [r() * W, r() * H, r() * 26 + 6, r()]), DU = Array.from({length: 150}, () => [r(), r(), r(), r()]);
const draw = (g, t) => {
  g.fillStyle = '#e9e6df'; g.fillRect(0, 0, W, H); g.lineCap = 'round';
  for (const [x, y, l, o] of GR) { g.strokeStyle = `rgba(70,72,80,${o * 0.1})`; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y - l * 0.7); g.stroke(); }
  const CX = 660, RB = 215, ZT = 470, ch = 42, fl = 8, PI2 = TAU, tw = 0.0072, desc = 0;
  g.fillStyle = 'rgba(60,62,72,.25)'; g.beginPath(); g.moveTo(CX + RB, 940); g.lineTo(CX + 720, 1040); g.lineTo(CX + 300, 1080); g.lineTo(CX - RB, 980); g.fill();
  // tiang: lajur menegak diarsir mengikut profil alur
  const rot = t * TAU * 2, hatch = (x, y0, y1, a, w) => { g.strokeStyle = `rgba(34,36,46,${a})`; g.lineWidth = w; g.beginPath(); g.moveTo(x, y0); g.lineTo(x + 1.5, y1); g.stroke(); };
  for (let y = 0; y < 940; y += 3) { const ramp = Math.min(1, Math.max(0, (y - ZT) / 50)); let px = null; for (let j = 0; j <= 130; j++) { const a = -Math.PI / 2 + (j / 130) * Math.PI, th = a + rot + (y + 0) * tw * -1, gz = Math.cos(th * fl), dep = ramp * ch * Math.max(0, gz), R = RB - dep * 0.9, x = CX + Math.sin(a) * R, slope = -Math.sin(th * fl) * (gz > 0 ? 1 : 0) * ramp, lit = Math.cos(a + 0.75) * 0.75 + 0.18 - slope * 0.5 - ramp * Math.max(0, gz) * 0.18; const v = Math.max(0, Math.min(1, lit)); if (px !== null) { const c = 96 + 158 * v; g.fillStyle = `rgb(${c | 0},${(c + 1) | 0},${Math.min(255, c + 6) | 0})`; g.fillRect(px, y, x - px + 0.8, 3.6); } px = x; } }
  for (let i = 0; i < 900; i++) { const [x0, y0, l, o] = GR[i], x = CX - RB + (x0 / W) * RB * 2, y = (y0 / H) * 900, e = (x - CX) / RB; if (Math.abs(e) > 0.94) continue; g.strokeStyle = e > 0 ? `rgba(26,28,38,${o * 0.34 * (0.3 + e)})` : `rgba(255,255,255,${o * 0.4})`; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l * 0.7, y - l); g.stroke(); }
  g.strokeStyle = 'rgba(30,32,42,.85)'; g.lineWidth = 5; for (const s of [-1, 1]) { g.beginPath(); for (let y = 0; y <= 940; y += 6) { const ramp = Math.min(1, Math.max(0, (y - ZT) / 50)), th = s * Math.PI / 2 + rot - y * tw, R = RB - ramp * ch * 0.9 * Math.max(0, Math.cos(th * fl)); y ? g.lineTo(CX + s * R, y) : g.moveTo(CX + s * R, y); } g.stroke(); }
  // meja putar
  g.fillStyle = '#7d8492'; g.beginPath(); g.ellipse(CX, 946, 300, 54, 0, 0, TAU); g.fill(); g.fillStyle = '#4b5160'; g.beginPath(); g.moveTo(CX - 300, 946); g.ellipse(CX, 946, 300, 54, 0, Math.PI, 0, true); g.lineTo(CX + 300, 1010); g.ellipse(CX, 1010, 300, 54, 0, 0, Math.PI); g.fill(); for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI + ((rot / 2) % (Math.PI / 20)); g.fillStyle = 'rgba(235,236,240,.7)'; g.fillRect(CX + Math.cos(a) * 296 - 3, 956 + Math.sin(a) * 52, 6, 34); } g.fillStyle = '#c9ccd4'; g.beginPath(); g.ellipse(CX, 938, 226, 36, 0, 0, Math.PI); g.fill();
  // lengan
  const tx = CX + RB - 6 + 16 * Math.sin(TAU * t * 16), ty = ZT + 26, P = [[1560, 1000], [1610, 560], [1240, 300], [tx + 190, ty]], W0 = [104, 84, 62];
  for (let i = 0; i < 3; i++) { const [a, b] = [P[i], P[i + 1]], an = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]), w = W0[i]; g.save(); g.translate(...a); g.rotate(an); g.fillStyle = '#d9dbe0'; g.beginPath(); g.roundRect(-w * 0.4, -w / 2, L + w * 0.8, w, w * 0.45); g.fill(); g.strokeStyle = '#22242e'; g.lineWidth = 5; g.stroke(); g.lineWidth = 2.4; g.strokeStyle = 'rgba(34,36,46,.5)'; for (let q = 0; q < L; q += 9) { g.beginPath(); g.moveTo(q, w * 0.06); g.lineTo(q + 14, w * 0.46); g.stroke(); } g.restore(); }
  for (const [x, y, q] of [[1610, 560, 62], [1240, 300, 52], [P[3][0], P[3][1], 42], [1560, 1000, 72]]) { g.fillStyle = '#5d6675'; g.beginPath(); g.arc(x, y, q, 0, TAU); g.fill(); g.strokeStyle = '#22242e'; g.lineWidth = 5; g.stroke(); g.fillStyle = '#4f8fd0'; g.beginPath(); g.arc(x, y, q * 0.36, 0, TAU); g.fill(); }
  g.fillStyle = '#3a3f4c'; g.fillRect(tx + 66, ty - 26, 104, 52); g.fillStyle = '#9aa1ae'; g.beginPath(); g.moveTo(tx, ty); g.lineTo(tx + 20, ty - 16); g.lineTo(tx + 68, ty - 16); g.lineTo(tx + 68, ty + 16); g.lineTo(tx + 20, ty + 16); g.fill(); g.strokeStyle = '#22242e'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { const o = ((t * 120 + i / 4) % 1) * 48; g.beginPath(); g.moveTo(tx + 18 + o, ty - 15); g.lineTo(tx + 26 + o, ty + 15); g.stroke(); }
  for (const [p, q, s, o] of DU) { const u = (t * (3 + Math.floor(s * 3)) + p) % 1, x = tx + 10 + (q - 0.25) * 330 * u, y = ty + 20 - 70 * u * s + 470 * u * u; if (y > 1050) continue; g.fillStyle = `rgba(252,252,255,${(1 - u) * 0.9})`; g.beginPath(); g.arc(x, y, 2 + o * 6, 0, TAU); g.fill(); g.strokeStyle = `rgba(60,62,72,${(1 - u) * 0.4})`; g.lineWidth = 1.5; g.stroke(); }
};
/** Pemotong robot mengukir alur pilin pada tiang marmar yang berpusing, lakaran arang. */
export const Z0240MarbleCarver: React.FC = () => {
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
