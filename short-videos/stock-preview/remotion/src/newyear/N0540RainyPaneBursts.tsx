import React from 'react';
import {mulberry32, TAU, useT} from '../lib';
import {cl, Ctx, Cv, fr, glow} from './N0401Kit';

/** Bokeh: letupan kabur (cakera lembut) di luar tingkap berhujan; titisan pegun dengan pantulan songsang + titisan menggelongsor meninggalkan jejak; kusyen ambang. */
const R = mulberry32(27), DR = Array.from({length: 330}, () => { const s = R(); return [R() * 1920, R() * 1080, 2.5 + 15 * s * s * s, R()]; }), SL = Array.from({length: 15}, (_, i) => [80 + i * 126 + R() * 60, R(), 11 + R() * 9, 1 + Math.floor(R() * 2), R()]);
const B: [number, number, number, number, string, string][] = [[0, 620, 360, 300, '#ff9a3c', '#ffe2a8'], [0.24, 1350, 300, 340, '#4aa8ff', '#cfeaff'], [0.5, 980, 480, 260, '#ff6a8a', '#ffd6e0'], [0.74, 300, 300, 250, '#8a8aff', '#dcdcff']];
const ALL = (t: number) => B.map((b) => { const u = fr(t - b[0]) / 0.42; return {b, u, f: u < 1 ? cl(u * 9) * (1 - u) ** 1.1 : 0}; });
export const N0540RainyPaneBursts: React.FC = () => {
  const t = fr(useT() + 0.12);
  return <Cv draw={(c) => {
    const act = ALL(t), g = c.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#0a1430'); g.addColorStop(0.7, '#1b2c54'); g.addColorStop(1, '#2c2a48'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080); c.globalCompositeOperation = 'lighter';
    const disc = (x: number, y: number, r: number, col: string, a: number) => { c.globalAlpha = a; c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.globalAlpha = a * 0.7; c.strokeStyle = col; c.lineWidth = 2.5; c.stroke(); c.globalAlpha = 1; };
    for (let i = 0; i < 64; i++) { const x = (i * i * 53 + i * 197) % 1960, y = 770 + ((i * 89) % 240); disc(x, y, 20 + ((i * 13) % 26), ['#ffb45a', '#ff7a4a', '#ffe0a0', '#6ab4ff', '#ff5a5a'][i % 5], 0.15 + 0.07 * Math.sin(TAU * (2 * t + i * 0.17))); }
    for (const {b: [, x, y, Q, a, h], u, f} of act) { if (f <= 0) continue; const e = 1 - (1 - u) ** 3; glow(c, x, y, Q * 2.1, a, 0.55 * f); for (let i = 0; i < 58; i++) { const q = i < 30 ? 1 : i < 48 ? 0.62 : 0.3, n = i < 30 ? 30 : i < 48 ? 18 : 10, an = (i * TAU) / n + q * 3, r = Q * q * e; disc(x + r * Math.cos(an), y + r * Math.sin(an) + 70 * u * u, 17 + 9 * e, i % 3 ? a : h, 0.42 * f); } }
    c.globalCompositeOperation = 'source-over'; c.fillStyle = 'rgba(160,185,225,.07)'; c.fillRect(0, 0, 1920, 1080);
    const col = (x: number, y: number) => { let m = 0, k = '#8fb0e0'; for (const {b, f} of act) { const v = f * Math.max(0, 1 - Math.hypot(b[1] - x, b[2] - y) / 900); if (v > m) { m = v; k = b[4]; } } return [k, m] as const; };
    const drop = (q: Ctx, x: number, y: number, r: number, el: number) => { const [k, m] = col(x, y); q.save(); q.translate(x, y); q.scale(1, el); q.fillStyle = 'rgba(4,8,22,.45)'; q.beginPath(); q.arc(0, 0, r * 1.1, 0, TAU); q.fill(); const h = q.createLinearGradient(0, -r, 0, r); h.addColorStop(0, '#0c1838'); h.addColorStop(0.55, '#35568f'); h.addColorStop(1, '#b8d2f2'); q.fillStyle = h; q.beginPath(); q.arc(0, 0, r, 0, TAU); q.fill(); if (m > 0.03) { q.globalAlpha = Math.min(0.9, m * 1.5); q.fillStyle = k; q.beginPath(); q.arc(0, r * 0.34, r * 0.56, 0, TAU); q.fill(); q.globalAlpha = 1; } q.fillStyle = 'rgba(255,255,255,.9)'; q.beginPath(); q.ellipse(-r * 0.34, -r * 0.42, r * 0.2, r * 0.13, -0.6, 0, TAU); q.fill(); q.restore(); };
    for (const [x, y, r, p] of DR) { const wob = 1 + 0.05 * Math.sin(TAU * (t + p)); drop(c, x, y, r * wob, 1.06 + 0.1 * p); }
    for (const [x0, p, r, n, q] of SL) { const u = fr(n * t + p), v = u + 0.05 * Math.sin(TAU * 3 * u), y = -60 + 1240 * v, X = (w: number) => x0 + 13 * Math.sin(w * 0.011 + q * 9) + 5 * Math.sin(w * 0.031), T = 330; for (let k = 0; k < 26; k++) { const a = y - (T * k) / 26, b = y - (T * (k + 1)) / 26; c.strokeStyle = `rgba(150,185,235,${0.26 * (1 - k / 26)})`; c.lineWidth = r * 1.35 * (1 - (k / 26) * 0.55); c.lineCap = 'round'; c.beginPath(); c.moveTo(X(a), a); c.lineTo(X(b), b); c.stroke(); } for (let k = 0; k < 7; k++) { const a = y - 40 - k * 44 - 16 * fr(q * (k + 3) * 3.7), s = 2.4 + 3.6 * fr(q * (k + 1) * 5.3); if (a > 0) drop(c, X(a), a, s * (1 - k / 9), 1.1); } drop(c, X(y), y, r, 1.28); }
    // kusen & ambang
    c.fillStyle = '#0a0d1c'; c.fillRect(0, 0, 1920, 26); c.fillRect(0, 0, 26, 1080); c.fillRect(1894, 0, 26, 1080); c.fillRect(0, 1020, 1920, 60); c.fillStyle = '#26304f'; c.fillRect(26, 1020, 1868, 5); c.fillRect(26, 26, 1868, 3); c.fillStyle = '#161c34'; c.fillRect(0, 1046, 1920, 34);
  }} />;
};
