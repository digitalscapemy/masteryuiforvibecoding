import React from 'react';
import {mulberry32, TAU, useT} from '../lib';
import {cl, Cv, ez, fr, glow, mix} from './N0401Kit';

/** Galaksi lingkaran: tiga galaksi berlainan condong, setiap satu mekar daripada titik (lengan memanjang keluar), berputar, lalu larut jadi debu; nebula. */
const R = mulberry32(91), ST = Array.from({length: 2600}, () => [R(), R(), R(), R()]);
const G: [number, number, number, number, number, number, string, string][] = [[0, 1180, 500, 560, 0.48, -0.42, '#8a5aff', '#ffd0a8'], [0.36, 560, 300, 300, 0.7, 0.5, '#ff8a7a', '#fff0d0'], [0.68, 1640, 210, 230, 0.36, 0.2, '#5ab4ff', '#ffe6f4']];
export const N0541GalaxyShells: React.FC = () => {
  const t = fr(useT() + 0.3);
  return <Cv draw={(c) => {
    c.fillStyle = '#070512'; c.fillRect(0, 0, 1920, 1080); c.globalCompositeOperation = 'lighter'; for (const [x, y, r, k, a, p] of [[300, 800, 620, '#3a1a6a', 0.5, 0], [1500, 860, 700, '#1a2f7a', 0.4, 0.3], [900, 120, 620, '#5a1f4a', 0.4, 0.6], [1800, 420, 500, '#4a2a7a', 0.4, 0.8]] as [number, number, number, string, number, number][]) glow(c, x + 40 * Math.sin(TAU * (t + p)), y + 20 * Math.cos(TAU * (t + p)), r, k, a);
    for (let i = 0; i < 460; i++) { const [a, b, s, p] = ST[i]; c.fillStyle = s > 0.8 ? '#ffdcc0' : '#cfd8ff'; c.globalAlpha = 0.35 + 0.4 * Math.sin(TAU * (2 * t + p)) ** 2; const q = 1 + 2 * s * s; c.fillRect(a * 1920, b * 1080, q, q); } c.globalAlpha = 1;
    for (const [s0, x, y, Q, tl, ro, col, hi] of G) {
      const u = fr(t - s0), e = ez(u, 0, 0.3) * 0.86 + 0.14 * u, f = cl(u * 14) * (1 - ez(u, 0.7, 0.97)), sp = TAU * 0.55 * u + 2.2 * (1 - ez(u, 0, 0.3)), big = Q > 400; if (f <= 0) continue; c.save(); c.translate(x, y); c.rotate(ro); c.scale(1, tl); const fl = Math.exp(-u * 22); glow(c, 0, 0, Q * (0.5 + 0.6 * e), col, (0.34 + 0.5 * fl) * f); glow(c, 0, 0, Q * 0.3, hi, f); glow(c, 0, 0, Q * 0.1 + 200 * fl, '#ffffff', f);
      const N = big ? 2500 : 1150, AR = big ? 4 : 3; for (let i = 0; i < N; i++) { const [a, b, d, p] = ST[i], q = a ** 0.72, arm = (Math.floor(b * AR) * TAU) / AR, sc = (d - 0.5) * (0.5 + 0.55 * (1 - q)) * (i % 5 === 0 ? 2.4 : 1), th = arm + q * 4.3 + sp + sc, r = Q * q * e * (1 + 0.35 * ez(u, 0.7, 1) * p), tw = 0.6 + 0.4 * Math.sin(TAU * (5 * t + p * 7)), X = r * Math.cos(th), Y = r * Math.sin(th), m = q < 0.25 ? hi : i % 7 === 0 ? '#ffffff' : i % 3 === 0 ? mix(col, '#ff9ad0', 0.6) : col; c.fillStyle = m; c.globalAlpha = f * tw * (1 - q * 0.45) * 0.9; const z = (1.3 + 2.7 * p * p) * (big ? 1 : 0.85); c.beginPath(); c.ellipse(X, Y, z, z / tl, 0, 0, TAU); c.fill(); if (i % 41 === 0) glow(c, X, Y, 42, col, 0.5 * f); }
      c.globalAlpha = 1; for (let a = 0; a < AR; a++) { for (let k = 2; k < 15; k++) { const q = k / 15, th = (a * TAU) / AR + q * 4.3 + sp; glow(c, Q * q * e * Math.cos(th), Q * q * e * Math.sin(th), Q * 0.17, k % 2 ? col : '#ff8ac0', 0.2 * f * (1 - q * 0.6)); } } if (u < 0.3) { c.strokeStyle = hi; c.globalAlpha = (1 - u / 0.3) * 0.5; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, Q * 1.25 * (1 - (1 - u / 0.3) ** 3), 0, TAU); c.stroke(); c.globalAlpha = 1; } c.restore();
    }
    for (const [x, y, s, p] of [[240, 180, 1, 0], [1780, 880, 1.2, 0.3], [820, 930, 0.8, 0.6], [1420, 90, 0.7, 0.8]]) { const a = 0.5 + 0.5 * Math.sin(TAU * (2 * t + p)); glow(c, x, y, 46 * s, '#cfd8ff', 0.6 * a); c.strokeStyle = `rgba(230,236,255,${0.7 * a})`; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x - 46 * s, y); c.lineTo(x + 46 * s, y); c.moveTo(x, y - 46 * s); c.lineTo(x, y + 46 * s); c.stroke(); } c.globalCompositeOperation = 'source-over';
  }} />;
};
