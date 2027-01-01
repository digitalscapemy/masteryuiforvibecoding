import React from 'react';
import {mulberry32, TAU, useT} from '../lib';
import {clamp, Cv, ease, fr, lerp, seq} from './P0601StartCorral';

const r = mulberry32(491), DU = seq(150, () => ({p: r(), x: r(), v: r(), s: r(), h: r()})), RK = seq(26, () => ({x: r() * 1920, y: 900 + r() * 170, s: 5 + r() * 22})), ST = seq(22, () => ({p: r(), a: r(), v: r()}));
const SHOE = 'M-250 40C-282 50 -286 96 -256 106C-140 134 120 136 256 110C306 100 312 64 276 50';
/** Kasut denai menendang debu di gurun senja. */
export const P0691DustTrailShoe: React.FC = () => <Cv draw={(c, t) => {
  let g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#4b2450'); g.addColorStop(0.45, '#c4513f'); g.addColorStop(0.8, '#ffb35a'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
  g = c.createRadialGradient(1420, 640, 20, 1420, 640, 560); g.addColorStop(0, '#fff4cf'); g.addColorStop(0.17, '#ffe29a'); g.addColorStop(0.19, 'rgba(255,214,130,.55)'); g.addColorStop(1, 'rgba(255,190,110,0)'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
  [['#a3433f', 660, 90, 0.9, 960], ['#7a2f3a', 740, 70, 1.3, 960]].forEach(([q, y, a, , lp], k) => { c.fillStyle = q as string; const o = fr(t * (k + 1)) * (lp as number); c.beginPath(); c.moveTo(0, 1080); for (let x = 0; x <= 1920; x += 16) { const u = ((x + o) / (lp as number)) * TAU, m = Math.sin(u) + 0.5 * Math.sin(u * 2 + 1 + k); c.lineTo(x, (y as number) - (a as number) * clamp(m * 2.2, -0.5, 1)); } c.lineTo(1920, 1080); c.fill(); });
  g = c.createLinearGradient(0, 850, 0, 1080); g.addColorStop(0, '#8a4530'); g.addColorStop(1, '#341520'); c.fillStyle = g; c.fillRect(0, 850, 1920, 230);
  const sp = fr(t * 4) * 1920; RK.forEach((q) => { const x = ((q.x - sp + 3840) % 1920); for (const e of [0, -1920]) { c.fillStyle = '#2a1018'; c.beginPath(); c.ellipse(x + e + 30, q.y, q.s, q.s * 0.55, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,180,110,.5)'; c.beginPath(); c.ellipse(x + e + 32, q.y - q.s * 0.25, q.s * 0.6, q.s * 0.22, 0, 0, TAU); c.fill(); } });
  const f = fr(4 * t + 0.2), up = f > 0.34 ? Math.sin(Math.PI * clamp((f - 0.34) / 0.66)) : 0, sx = 1030 + (f < 0.34 ? lerp(120, -190, f / 0.34) : lerp(-190, 120, ease((f - 0.34) / 0.66))), sy = 742 - 150 * up, ro = f < 0.34 ? lerp(-0.12, 0.25, clamp((f - 0.12) / 0.22)) : 0.75 * Math.sin(Math.PI * clamp((f - 0.34) / 0.6)) * (1 - (f - 0.34) * 0.9) + 0.25 * (1 - clamp((f - 0.34) / 0.2)) - 0.12 * clamp((f - 0.7) / 0.3);
  const puff = (front: boolean) => DU.forEach((d, i) => { if ((i % 3 === 0) !== front) return; const u = fr(d.p + t * 4 * (i % 2 ? 1 : 0.5)), x = 860 - u * (300 + d.x * 620) + 60 * d.h, y = 868 - u * (60 + d.v * 300) * (1 - u * 0.35), R = (16 + d.s * 46) * (0.35 + u * 1.5), o = Math.min(1, u * 9) * (1 - u) ** 1.4 * 0.5, q = c.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, `rgba(255,${200 - Math.round(d.h * 50)},${140 - Math.round(d.h * 60)},${o})`); q.addColorStop(1, 'rgba(230,140,90,0)'); c.fillStyle = q; c.fillRect(x - R, y - R, R * 2, R * 2); });
  puff(false);
  c.fillStyle = `rgba(30,8,14,${0.5 - up * 0.3})`; c.beginPath(); c.ellipse(sx + 10, 868, 270 - up * 70, 17 - up * 5, 0, 0, TAU); c.fill();
  c.save(); c.translate(sx, sy); c.rotate(ro); c.scale(0.98, 0.98); const P = (d: string, q: string | CanvasGradient) => { c.fillStyle = q; c.fill(new Path2D(d)); };
  for (let i = 0; i < 9; i++) P(`M${-226 + i * 54} ${112 + 8 * Math.sin((i / 8) * Math.PI)}h34l-7 22h-20Z`, '#2b1016');
  let q = c.createLinearGradient(-280, 40, 290, 130); q.addColorStop(0, '#e9c6a4'); q.addColorStop(1, '#fff3dc'); P(SHOE + 'Z', q); P('M-268 88C-140 122 120 124 300 84C296 98 282 106 256 110C120 136 -140 134 -256 106C-264 102 -268 96 -268 88Z', '#ff7a2c');
  q = c.createLinearGradient(-200, 40, 260, -160); q.addColorStop(0, '#3a1f35'); q.addColorStop(0.6, '#6d3348'); q.addColorStop(1, '#d9703f'); P('M-250 46C-272 -28 -266 -118 -238 -182C-220 -202 -194 -192 -180 -170C-148 -136 -94 -142 -64 -182C-50 -200 -24 -196 -10 -176C42 -96 120 -50 212 -26C270 -12 292 22 278 56C128 76 -118 72 -250 46Z', q);
  P('M148 -44C122 -16 116 26 126 68C188 66 242 62 278 56C292 22 270 -12 212 -26C190 -32 168 -38 148 -44Z', '#2b1424'); P('M-250 46C-262 0 -264 -52 -256 -104C-204 -104 -164 -48 -158 60C-190 57 -222 52 -250 46Z', '#2b1424'); P('M-110 20L-74 -40L-38 20L-4 -30L30 24L10 34L-4 6L-40 52L-74 -4L-92 30Z', '#ffc14a');
  c.strokeStyle = '#ffe2b8'; c.lineWidth = 13; c.lineCap = 'round'; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-14 + i * 31, -150 + i * 27); c.lineTo(-50 + i * 31, -112 + i * 27); c.stroke(); } c.strokeStyle = '#1d0c18'; c.lineWidth = 17; c.stroke(new Path2D('M-238 -182C-220 -202 -194 -192 -180 -170C-148 -136 -94 -142 -64 -182')); c.strokeStyle = 'rgba(255,214,150,.75)'; c.lineWidth = 7; c.stroke(new Path2D('M-4 -168C48 -92 124 -46 212 -22C256 -12 282 12 280 38')); c.restore();
  ST.forEach((d, i) => { const u = fr(d.p + 4 * t), a = -2.7 + d.a * 0.9, v = 420 + d.v * 520, x = 850 + Math.cos(a) * v * u, y = 862 + Math.sin(a) * v * u + 640 * u * u; if (y < 875) { c.fillStyle = i % 2 ? '#3a1820' : '#d98a55'; c.beginPath(); c.arc(x, y, 3 + d.v * 7, 0, TAU); c.fill(); } });
  puff(true);
}} />;
