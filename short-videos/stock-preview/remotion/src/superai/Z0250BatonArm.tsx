// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const Cv = ({draw, k = 2}) => { const r = useRef(null), t = useT(); useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; draw(g, t); }); return <canvas ref={r} width={W * k} height={H * k} style={{position: 'absolute', width: W, height: H}} />; };
const draw = (g, t) => {
  let b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#0a0518'); b.addColorStop(0.6, '#1c0b3a'); b.addColorStop(1, '#06030e'); g.fillStyle = b; g.fillRect(0, 0, W, H);
  const pa = (q) => [770 + 250 * Math.sin(TAU * 4 * q), 400 + 110 * Math.sin(TAU * 8 * q) - 40 * Math.cos(TAU * 4 * q)], [x, y] = pa(t);
  // tirai: 64 tali menegak lengkung, amplitud mengikut baton dengan kelewatan jarak
  g.globalCompositeOperation = 'lighter'; for (let L = 0; L < 46; L++) { const u = L / 45, d = u * 0.16, [bx, by] = pa(t - d), am = (480 - by) * 0.9, hue = 268 + u * 130; g.beginPath(); for (let i = 0; i <= 120; i++) { const X = i * 16, v = X / W, e = Math.exp(-(((X - bx - 300 * u) / (230 + 380 * u)) ** 2)), yy = 660 + u * 300 - e * am * (1.15 - u * 0.55) - 34 * Math.sin(TAU * (v * 2.5 - 2 * t + u * 0.8)) * (0.4 + u) - 16 * Math.sin(TAU * (v * 6 + 3 * t + u * 1.7)); i ? g.lineTo(X, yy) : g.moveTo(X, yy); } const q = g.createLinearGradient(0, 0, W, 0), c = hue > 330 ? `255,${150 + (hue - 330) * 1.2},${70}` : `${150 + u * 90},${80 + u * 60},255`; q.addColorStop(0, `rgba(${c},0)`); q.addColorStop(Math.min(0.95, Math.max(0.05, (bx + 300 * u) / W)), `rgba(${c},${0.75 - u * 0.25})`); q.addColorStop(1, `rgba(${c},.04)`); g.strokeStyle = q; g.lineWidth = 2.6 + (1 - u) * 1.6; g.stroke(); }
  // jejak baton
  g.lineCap = 'round'; for (let i = 0; i < 60; i++) { const a = pa(t - i * 0.0022), c = pa(t - (i + 1) * 0.0022), k = 1 - i / 60; g.strokeStyle = `rgba(255,${200 - i * 1.6},${120 - i},${k * k * 0.8})`; g.lineWidth = 15 * k; g.beginPath(); g.moveTo(...a); g.lineTo(...c); g.stroke(); }
  b = g.createRadialGradient(x, y, 0, x, y, 190); b.addColorStop(0, 'rgba(255,245,210,1)'); b.addColorStop(0.12, 'rgba(255,214,120,.7)'); b.addColorStop(1, 'rgba(255,170,60,0)'); g.fillStyle = b; g.fillRect(x - 190, y - 190, 380, 380);
  for (let i = 0; i < 70; i++) { const u = (t * 2 + i * 0.618) % 1, q = pa(t - u * 0.5), X = q[0] + Math.sin(i * 7.1) * 160 * u, Y = q[1] + Math.cos(i * 4.3) * 110 * u + 90 * u * u; g.fillStyle = `rgba(255,${190 + (i % 5) * 12},130,${Math.sin(Math.PI * u) * 0.7})`; g.beginPath(); g.arc(X, Y, 1.5 + (i % 4), 0, TAU); g.fill(); }
  g.globalCompositeOperation = 'source-over';
  // podium + lengan
  g.fillStyle = '#05020b'; g.beginPath(); g.moveTo(250, 1080); g.lineTo(300, 960); g.lineTo(620, 960); g.lineTo(670, 1080); g.fill(); g.fillStyle = '#c99a3c'; g.fillRect(300, 956, 320, 6);
  const S = [460, 900], tx = x - 150, ty = y + 120, dx = tx - S[0], dy = ty - S[1], D = Math.min(739, Math.hypot(dx, dy)), A = Math.acos(Math.min(1, D / 740)), an = Math.atan2(dy, dx) - A, E = [S[0] + Math.cos(an) * 370, S[1] + Math.sin(an) * 370];
  const limb = (p, q, w) => { const a = Math.atan2(q[1] - p[1], q[0] - p[0]), L = Math.hypot(q[0] - p[0], q[1] - p[1]); g.save(); g.translate(...p); g.rotate(a); const k = g.createLinearGradient(0, -w / 2, 0, w / 2); k.addColorStop(0, '#f0cf86'); k.addColorStop(0.12, '#3b2a5c'); k.addColorStop(0.6, '#160c2b'); k.addColorStop(1, '#0a0518'); g.fillStyle = k; g.beginPath(); g.moveTo(0, -w / 2); g.lineTo(L, -w * 0.36); g.lineTo(L, w * 0.36); g.lineTo(0, w / 2); g.fill(); g.restore(); };
  limb(S, E, 84); limb(E, [tx, ty], 60); for (const [p, R] of [[S, 62], [E, 48], [[tx, ty], 34]]) { g.fillStyle = '#150b29'; g.beginPath(); g.arc(p[0], p[1], R, 0, TAU); g.fill(); g.strokeStyle = '#d9ab4e'; g.lineWidth = 5; g.beginPath(); g.arc(p[0], p[1], R - 3, 0, TAU); g.stroke(); g.fillStyle = '#ffdf94'; g.beginPath(); g.arc(p[0], p[1], R * 0.22, 0, TAU); g.fill(); }
  const ba = Math.atan2(y - ty, x - tx); g.save(); g.translate(tx, ty); g.rotate(ba); g.strokeStyle = '#d9ab4e'; g.lineWidth = 11; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(24, s * 20); g.lineTo(54, s * 20); g.lineTo(70, s * 8); g.stroke(); } const L = Math.hypot(x - tx, y - ty); g.fillStyle = '#8a4d1c'; g.beginPath(); g.ellipse(34, 0, 26, 10, 0, 0, TAU); g.fill(); g.fillStyle = '#fff6dc'; g.beginPath(); g.moveTo(40, -6); g.lineTo(L, -1.5); g.lineTo(L, 1.5); g.lineTo(40, 6); g.fill(); g.restore();
};
/** Lengan konduktor melukis angka lapan dengan baton; tirai gelombang cahaya mengikut iramanya. */
export const Z0250BatonArm: React.FC = () => {
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
