// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const Cv = ({draw, k = 2}) => { const r = useRef(null), t = useT(); useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; draw(g, t); }); return <canvas ref={r} width={W * k} height={H * k} style={{position: 'absolute', width: W, height: H}} />; };
const draw = (g, t) => {
  let b = g.createRadialGradient(960, 540, 10, 960, 540, 1150); b.addColorStop(0, '#123a4a'); b.addColorStop(0.3, '#07131f'); b.addColorStop(1, '#020308'); g.fillStyle = b; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
  const NR = 46, NA = 72, F = 900, pt = (s, a) => { const z = s * 3600 - 420, rr = 190 + 760 * Math.pow(Math.abs(s - 0.55) / 0.55, 2.3) + 40, bx = 150 * Math.sin(s * 3.2 + TAU * t) * s, by = -70 * Math.cos(s * 2.6 - TAU * t) * s + 40 * s, tw = a + s * 2.4 + t * TAU / NA * 6, q = F / (z + 900); return [960 + (Math.cos(tw) * rr + bx) * q * 1.28, 540 + (Math.sin(tw) * rr + by) * q * 1.28, q]; };
  const col = (s, k, al) => s < 0.55 ? `rgba(${90 + 110 * k | 0},${220 + 30 * k | 0},255,${al})` : `rgba(${190 + 60 * k | 0},${150 + 60 * k | 0},255,${al})`;
  for (let i = 0; i < NR; i++) { const s = 1 - ((i + (t * 8) % 1) / NR), P = Array.from({length: NA + 1}, (_, j) => pt(s, (j / NA) * TAU)), fd = Math.min(1, s * 9) * Math.min(1, (1 - s) * 5), id = (i - Math.floor(t * 8) + 96) % 8, hi = id === 0; g.strokeStyle = col(s, hi ? 1 : 0.2, (hi ? 0.95 : 0.34) * fd); g.lineWidth = (hi ? 4.5 : 1.8) * Math.min(1.7, P[0][2] * 1.5 + 0.3); g.beginPath(); P.forEach((p, k) => (k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke(); }
  for (let j = 0; j < NA; j++) { const a = (j / NA) * TAU, P = Array.from({length: 61}, (_, k) => pt(k / 60, a)); for (let k = 0; k < 60; k++) { const s = k / 60, pu = Math.pow(0.5 + 0.5 * Math.sin(TAU * (s * 2.5 + t * (4 + 30 / 72) + j * 5 / NA)), 10), fd = Math.min(1, (1 - s) * 5); g.strokeStyle = col(s, pu, (0.16 + 0.8 * pu) * fd); g.lineWidth = (1.3 + 2.6 * pu) * Math.min(1.6, P[k][2] * 1.4 + 0.3); g.beginPath(); g.moveTo(P[k][0], P[k][1]); g.lineTo(P[k + 1][0], P[k + 1][1]); g.stroke(); } }
  for (let i = 0; i < 140; i++) { const s = 1 - ((i * 0.618 + t * (1 + (i % 2))) % 1), p = pt(s, i * 2.4 - t * TAU / NA * 6), q = pt(Math.min(1, s + 0.014), i * 2.4 - t * TAU / NA * 6), k = Math.min(1, s * 8) * Math.min(1, (1 - s) * 6); g.strokeStyle = `rgba(235,250,255,${0.85 * k})`; g.lineWidth = 3.4 * Math.min(1.6, p[2] + 0.3); g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); }
  const e = pt(0.97, 0), f = pt(0.97, Math.PI), cx = (e[0] + f[0]) / 2, cy = (e[1] + f[1]) / 2; b = g.createRadialGradient(cx, cy, 0, cx, cy, 330); b.addColorStop(0, 'rgba(255,255,255,.95)'); b.addColorStop(0.16, 'rgba(220,205,255,.6)'); b.addColorStop(0.5, 'rgba(130,110,255,.18)'); b.addColorStop(1, 'rgba(90,90,255,0)'); g.fillStyle = b; g.fillRect(cx - 340, cy - 340, 680, 680); g.globalCompositeOperation = 'source-over';
};
/** Lubang cacing daripada anyaman garis; jaring mengalir masuk ke tekak. */
export const Z0312WormholeLoom: React.FC = () => {
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
