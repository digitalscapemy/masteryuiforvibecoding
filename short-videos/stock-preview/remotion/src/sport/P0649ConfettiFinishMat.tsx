import React from 'react';
import {mulberry32, TAU, useT} from '../lib';
import {Cv, fr, mix, seq} from './P0601StartCorral';

const r = mulberry32(281), PAL = ['#ff3f5e', '#ffb524', '#22c3e6', '#7c4dff', '#2fd07f', '#ff7ac6', '#ffffff'];
const LIE = seq(520, () => ({x: r() * 1920, y: r() * 1080, a: r() * TAU, w: 8 + r() * 16, h: 5 + r() * 8, c: PAL[Math.floor(r() * 7)], k: r() > 0.25})), FLY = seq(330, () => ({a: r() * TAU, d: 120 + r() ** 0.7 * 900, s: 10 + r() * 20, c: PAL[Math.floor(r() * 7)], p: r(), f: 2 + Math.floor(r() * 4), v: r() > 0.5 ? 1 : 2, t: Math.floor(r() * 3)}));
/** Tikar penamat berkotak dari atas, confetti berpusar ditiup angin. */
export const P0649ConfettiFinishMat: React.FC = () => <Cv draw={(c, t) => {
  c.fillStyle = '#4a5160'; c.fillRect(0, 0, 1920, 1080);
  for (let i = 0; i < 900; i++) { c.fillStyle = i % 2 ? '#565e6e' : '#3f4653'; c.fillRect(fr(i * 0.61803) * 1920, fr(i * 0.3247) * 1080, 3 + (i % 4), 2 + (i % 3)); }
  c.fillStyle = '#e9edf2'; c.fillRect(0, 70, 1920, 12); c.fillRect(0, 998, 1920, 12);
  // tikar: 6 lajur x 9 baris
  const Q = 105, X = 645, Y = 82; c.fillStyle = 'rgba(15,18,26,.45)'; c.fillRect(X + 16, 70, Q * 6, 940); c.fillStyle = '#d8312f'; c.fillRect(X - 26, 70, Q * 6 + 52, 940);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 9; j++) { const sh = 0.06 * Math.sin(TAU * (t * 2 - i * 0.12 - j * 0.05)); c.fillStyle = (i + j) % 2 ? mix('#f6f7f9', '#9aa4b4', 0.1 + sh) : mix('#15181f', '#4b5568', 0.1 + sh); c.fillRect(X + i * Q, Y + j * (916 / 9), Q + 0.6, 916 / 9 + 0.6); }
  const g = c.createRadialGradient(960, 540, 60, 960, 540, 720); g.addColorStop(0, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(8,10,18,.4)'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
  LIE.forEach((q) => { const dx = q.x - 960, dy = q.y - 540, d = Math.hypot(dx, dy); if (d < 250) return; c.save(); c.translate(q.x, q.y); c.rotate(q.a + 0.14 * Math.sin(TAU * (3 * t + q.a))); c.fillStyle = 'rgba(10,12,20,.35)'; c.fillRect(-q.w / 2 + 2, -q.h / 2 + 3, q.w, q.h); c.fillStyle = q.c; if (q.k) c.fillRect(-q.w / 2, -q.h / 2, q.w, q.h); else { c.beginPath(); c.arc(0, 0, q.h * 0.8, 0, TAU); c.fill(); } c.restore(); });
  FLY.forEach((q) => { const a = q.a + TAU * t * q.v * (q.v === 2 ? 1 : 1), lift = 0.5 + 0.5 * Math.sin(TAU * (t + q.p)), d = Math.max(250, q.d) * (1 + 0.1 * Math.sin(TAU * (t * 2 + q.p))), x = 960 + Math.cos(a) * d * 1.25, y = 540 + Math.sin(a) * d * 0.78, s = q.s * (0.8 + lift * 0.7), fl = Math.cos(TAU * (t * q.f + q.p)), h = 14 + lift * 46; c.save(); c.translate(x + h * 0.7, y + h); c.rotate(a * 2 + q.p * 6); c.fillStyle = 'rgba(8,10,18,.25)'; c.fillRect(-s / 2, (-s * 0.3 * Math.abs(fl)) - 1, s, s * 0.6 * Math.abs(fl) + 2); c.restore(); c.save(); c.translate(x, y); c.rotate(a * 2 + q.p * 6); c.fillStyle = fl > 0 ? q.c : mix(q.c, '#1a1030', 0.3); if (q.t === 2) { c.scale(1, Math.abs(fl) * 0.9 + 0.1); c.beginPath(); for (let i = 0; i < 10; i++) { const b = (i / 10) * TAU, R = i % 2 ? s * 0.28 : s * 0.62; c.lineTo(Math.cos(b) * R, Math.sin(b) * R); } c.fill(); } else { const e = s * (q.t ? 0.34 : 0.6) * (Math.abs(fl) * 0.9 + 0.1); c.fillRect(-s / 2, -e / 2, s, e); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(-s / 2, -e / 2, s * 0.35, e); } c.restore(); });
}} />;
