// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const Cv = ({draw, k = 2}) => { const r = useRef(null), t = useT(); useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; draw(g, t); }); return <canvas ref={r} width={W * k} height={H * k} style={{position: 'absolute', width: W, height: H}} />; };
/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
const X0 = 150, C = 15, RH = 13, NX = 74, NY = 48, PER = 24, TOPY = 470, COL = ['#22376b', '#e0a32e', '#b6452c', '#efe0c0', '#2f7d78'];
const pat = (x, y) => { const v = ((y % PER) + PER) % PER, d = Math.abs(((x % 24) + 24) % 24 - 11.5) + Math.abs(v - 11.5); if (v === 0 || v === 23) return 2; if (v === 1 || v === 22) return 1; return d < 2.5 ? 3 : d < 5 ? 2 : d < 7 ? 1 : d < 8.4 ? 3 : d < 11 ? 4 : d > 19 ? 1 : 0; };
const r = mulberry32(211), JT = Array.from({length: 4000}, () => r());
const draw = (g, t) => {
  const T = t * PER, row = Math.floor(T), u = T - row, dir = row % 2 ? -1 : 1, mv = Math.min(1, u / 0.78), beat = Math.exp(-(((u - 0.9) / 0.06) ** 2)), hx = dir > 0 ? mv : 1 - mv, off = u > 0.5 ? (1 - Math.cos(((u - 0.5) / 0.5) * Math.PI)) / 2 : 0;
  let q = g.createLinearGradient(0, 0, W, H); q.addColorStop(0, '#f2e7d5'); q.addColorStop(1, '#d9c4a5'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(120,90,50,${JT[i] * 0.06})`; g.fillRect(JT[i + 1000] * W, JT[i + 2000] * H, 26 + JT[i] * 90, 1.4); }
  const x1 = X0 + NX * C; g.fillStyle = 'rgba(70,45,20,.22)'; g.fillRect(X0 + 50, 60, x1 - X0 + 10, 1020);
  // rangka kayu
  const wood = (x, y, w, h, v) => { const k = v ? g.createLinearGradient(x, 0, x + w, 0) : g.createLinearGradient(0, y, 0, y + h); k.addColorStop(0, '#a9713f'); k.addColorStop(0.35, '#c98f57'); k.addColorStop(1, '#6e431f'); g.fillStyle = k; g.fillRect(x, y, w, h); g.strokeStyle = 'rgba(60,30,8,.25)'; g.lineWidth = 2; for (let i = 1; i < 5; i++) { g.beginPath(); if (v) { g.moveTo(x + (w * i) / 5, y); g.bezierCurveTo(x + (w * i) / 5 + 6, y + h * 0.3, x + (w * i) / 5 - 6, y + h * 0.6, x + (w * i) / 5, y + h); } else { g.moveTo(x, y + (h * i) / 5); g.lineTo(x + w, y + (h * i) / 5 + 3); } g.stroke(); } };
  // lungsin
  for (let i = 0; i < NX * 2; i++) { const x = X0 + (i + 0.5) * C / 2, o = ((i + row) % 2 ? 7 : -7) * (u > 0.8 ? Math.cos(((u - 0.8) / 0.2) * Math.PI) : 1); g.strokeStyle = i % 2 ? '#fffaf0' : '#e2d2b4'; g.lineWidth = 3.2; g.beginPath(); g.moveTo(x, 90); g.lineTo(x + o * 0.3, 300); g.lineTo(x, TOPY); g.stroke(); }
  // kain
  for (let y = -1; y < NY; y++) for (let x = 0; x < NX; x++) {
    if (y === -1) { const cx = (x + 0.5) / NX; if (dir > 0 ? cx > hx : cx < hx) continue; }
    const yy = TOPY + (y + off) * RH + (y === -1 ? (1 - beat * 0.3) * -14 * (1 - off) : 0), pr = row - 1 - y, c = COL[pat(x, pr)], e = (((x + pr) % 2) + 2) % 2, j = JT[(((x * 7 + (((pr % PER) + PER) % PER) * 131) % 4000) + 4000) % 4000];
    g.fillStyle = c; g.beginPath(); g.ellipse(X0 + (x + 0.5) * C, yy + RH / 2 + e * 2.2, C * 0.58, RH * 0.5, 0, 0, TAU); g.fill();
    g.fillStyle = `rgba(255,255,255,${0.1 + j * 0.16})`; g.fillRect(X0 + x * C + 2, yy + 2.5 + e * 2.2, C - 5, 2); g.fillStyle = `rgba(0,0,0,${0.16 + j * 0.16})`; g.fillRect(X0 + x * C + 1, yy + RH - 2.5 + e * 2.2, C - 2, 2.4);
  }
  q = g.createLinearGradient(X0, 0, x1, 0); q.addColorStop(0, 'rgba(40,20,0,.3)'); q.addColorStop(0.1, 'rgba(40,20,0,0)'); q.addColorStop(0.85, 'rgba(40,20,0,0)'); q.addColorStop(1, 'rgba(40,20,0,.35)'); g.fillStyle = q; g.fillRect(X0, 90, NX * C, 990);
  wood(X0 - 74, 0, 66, 1080, 1); wood(x1 + 8, 0, 66, 1080, 1); wood(X0 - 110, 40, NX * C + 220, 74, 0);
  // sisir
  const by = 318 + beat * 128; g.fillStyle = '#6b7a86'; for (let i = 0; i < NX; i++) g.fillRect(X0 + i * C + 5, by, 4, 72); wood(X0 - 50, by - 26, NX * C + 100, 30, 0); g.fillStyle = '#3c4954'; g.fillRect(X0 - 90, by - 34, 48, 46); g.fillRect(x1 + 42, by - 34, 48, 46);
  // kepala robot + benang pakan
  const px = X0 + hx * NX * C, py = TOPY - 22 - beat * 0; g.strokeStyle = COL[pat(Math.floor(hx * 73), row)]; g.lineWidth = 6; g.beginPath(); g.moveTo(px, py); g.bezierCurveTo(px + 40, py - 130, px + 190 - hx * 260, 170, x1 + 120, 196); g.stroke();
  g.fillStyle = '#2b3640'; g.fillRect(X0 - 60, 216, NX * C + 120, 22); g.fillStyle = '#f0b33c'; g.beginPath(); g.roundRect(px - 62, 190, 124, 74, 16); g.fill(); g.fillStyle = '#c78518'; g.fillRect(px - 62, 240, 124, 10); g.fillStyle = '#26323c'; g.beginPath(); g.arc(px, 222, 17, 0, TAU); g.fill(); g.fillStyle = '#7fe6ff'; g.beginPath(); g.arc(px, 222, 8, 0, TAU); g.fill();
  g.fillStyle = '#d6dde2'; g.fillRect(px - 9, 264, 18, 150); g.fillStyle = '#26323c'; g.beginPath(); g.moveTo(px - 54, py); g.quadraticCurveTo(px, py - 34, px + 54, py); g.quadraticCurveTo(px, py + 26, px - 54, py); g.fill(); g.fillStyle = COL[pat(Math.floor(hx * 73), row)]; g.fillRect(px - 20, py - 7, 40, 12);
  // kon benang
  COL.forEach((c, i) => { const y = 180 + i * 150, x = x1 + 130; g.fillStyle = '#6e431f'; g.fillRect(x1 + 60, y + 44, 120, 14); g.fillStyle = c; g.beginPath(); g.moveTo(x - 20, y - 46); g.lineTo(x + 20, y - 46); g.lineTo(x + 42, y + 44); g.lineTo(x - 42, y + 44); g.fill(); g.strokeStyle = 'rgba(0,0,0,.2)'; g.lineWidth = 2; for (let k = 0; k < 10; k++) { const w = 21 + k * 2.1; g.beginPath(); g.moveTo(x - w, y - 42 + k * 9); g.lineTo(x + w, y - 46 + k * 9 + 8); g.stroke(); } });
};
/** Kepala robot menyisip benang pakan; permaidani bermotif naik baris demi baris. */
export const Z0211TapestryLoomArm: React.FC = () => {
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
