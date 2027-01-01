import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, W, wave} from '../lib';
import {mod, lerp, clamp, ss, rgba, rnd, arr, pts, Cv, glow, vig, vgrad, fillP, strokeP} from './bm';

export const P0508GrommetStripClick: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#0f6f73'], [0.5, '#1fa5a0'], [1, '#0b4a52']]); c.fillRect(0, 0, W, H); for (let i = 0; i < 24; i++) { const q = rnd(i + 6); c.fillStyle = rgba(['#c9fff5', '#ffffff', '#5fe0d0'][i % 3], 0.07 + 0.04 * wave(t, 1, q())); c.beginPath(); c.arc(q() * W, q() * 620, 40 + q() * 110, 0, TAU); c.fill(); }
    const CX = 640, CY = 2050, R = 1480, N = 15, A = (i: number) => -Math.PI / 2 + (i - 5.4) * 0.083, P = (a: number, r: number) => [CX + Math.cos(a) * r, CY + Math.sin(a) * r]; const fr = mod(t + 0.55), ar = (r0: number, r1: number) => { c.beginPath(); c.arc(CX, CY, r1, -2.3, -0.5); c.arc(CX, CY, r0, -0.5, -2.3, true); c.closePath(); };
    // tali di bawah
    for (let i = 0; i < N; i++) { const a = A(i), p = P(a, R - 120), q = P(a, R - 1300), b = [lerp(p[0], CX, 0.02), 1100]; void q; strokeP(c, `M${p[0]} ${p[1]}L${b[0] + (p[0] - CX) * 0.0} ${b[1]}`, 'rgba(0,40,44,.4)', 17); strokeP(c, `M${p[0] - 5} ${p[1]}L${b[0] - 5} ${b[1]}`, '#f4fffb', 11); }
    const g = c.createRadialGradient(CX, CY, R - 130, CX, CY, R + 20); g.addColorStop(0, '#0b2a33'); g.addColorStop(0.3, '#ffffff'); g.addColorStop(0.5, '#cfe9ea'); g.addColorStop(0.8, '#7fb8bd'); g.addColorStop(1, '#2f6f78'); ar(R - 130, R + 10); c.fillStyle = g; c.fill(); ar(R - 84, R - 70); c.fillStyle = 'rgba(255,90,70,.95)'; c.fill();
    for (let i = 0; i < N; i++) { const a = A(i), q = P(a, R + 2); c.save(); c.translate(q[0], q[1]); c.rotate(a + Math.PI / 2); c.fillStyle = '#062a30'; c.beginPath(); c.ellipse(0, 4, 21, 9, 0, 0, TAU); c.fill(); c.restore(); }
    const lift = (i: number) => { const s = 0.06 + i * 0.03, o = 0.66 + i * 0.016; return 1 - ss(s, s + 0.1, fr) + ss(o, o + 0.12, fr); }; const H1 = arr(81, (k) => { const i = (k / 80) * (N + 1) - 1, a = A(i), l = lift(i) * (1 - 0.0) , r = R + 34 + l * (150 + 90 * clamp((i - 3) / 9)); return {a, r, i}; }); const top = H1.map((h) => P(h.a, h.r + 17)), bot = H1.map((h) => P(h.a, h.r - 15)).reverse();
    for (let i = 0; i < N; i++) { const a = A(i), l = lift(i), r = R + 34 + l * (150 + 90 * clamp((i - 3) / 9)), o = P(a, r); c.save(); c.translate(o[0], o[1]); c.rotate(a + Math.PI / 2); const e = Math.min(118, 118); c.save(); if (l < 0.98) { c.beginPath(); c.rect(-60, -60, 120, 60 + Math.max(0, r - R) + 4); c.clip(); } const gg = c.createLinearGradient(-15, 0, 15, 0); gg.addColorStop(0, '#0d3b42'); gg.addColorStop(0.35, '#3f8f98'); gg.addColorStop(1, '#082a30'); c.fillStyle = gg; c.beginPath(); c.roundRect(-14, 0, 28, e, 10); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-7, 10, 5, e - 30); c.restore(); c.restore(); }
    const d = pts([...top, ...bot]); c.save(); c.translate(0, 10); fillP(c, d, 'rgba(0,40,44,.35)'); c.restore(); fillP(c, d, '#12454d'); strokeP(c, pts(H1.map((h) => P(h.a, h.r + 9)), false), '#5fb0b8', 6);
    for (let i = 0; i < N; i++) { const a = A(i), h = H1[Math.round(((i + 1) / (N + 1)) * 80)], q = P(a, h.r + 18), ck = pulse(fr, 0.16 + i * 0.03, 0.014); c.save(); c.translate(q[0], q[1]); c.rotate(a + Math.PI / 2); c.fillStyle = '#07262c'; c.beginPath(); c.ellipse(0, 0, 11, 5, 0, 0, TAU); c.fill(); c.restore(); if (ck > 0.02) { glow(c, q[0], q[1], 150 * ck + 20, '#ffffff', ck * 0.9); for (const s of [-1, 1]) strokeP(c, `M${q[0] + s * 40} ${q[1] - 26}l${s * 26} -28`, `rgba(255,255,255,${ck})`, 8); } } vig(c, 0.35, '#02282c');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
