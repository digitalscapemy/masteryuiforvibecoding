import React from 'react';
import {mulberry32, TAU, useT} from '../lib';
import {cl, Cv, fr, glow, mix} from './N0401Kit';

/** Cat minyak: ribuan sapuan pendek; air terjun lebar ladam kuda jatuh, letupan emas/merah jambu di belakang puncak mewarna kabus. */
const H = (x: number) => 420 - 66 * Math.cos(((x - 960) / 760) * 1.5) + 120 * Math.max(0, Math.abs(x - 960) / 760 - 0.55), R = mulberry32(5);
const ST = Array.from({length: 3000}, () => [R(), R(), R(), R()]);
const B: [number, number, number, number, string, string][] = [[0, 960, 200, 230, '#ffc84a', '#fff0b8'], [0.34, 480, 230, 180, '#ff7aa8', '#ffd8e4'], [0.67, 1430, 210, 200, '#ff9a4a', '#ffe6b0']];
export const N0526WaterfallGorge: React.FC = () => {
  const t = fr(useT() + 0.09);
  return <Cv draw={(c) => {
    let lx = 960, lv = 0, lc = '#ffc84a'; for (const [s, x, , , a] of B) { const u = fr(t - s) / 0.34; if (u < 1) { const v = cl(u * 7) * (1 - u); if (v > lv) { lv = v; lx = x; lc = a; } } } const lit = (b: string, x: number, k: number) => mix(b, lc, cl(lv * k * (1 - Math.abs(x - lx) / 1500)));
    const st = (x: number, y: number, a: number, L: number, w: number, col: string, al = 0.9) => { c.globalAlpha = al; c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x - (L / 2) * Math.cos(a), y - (L / 2) * Math.sin(a)); c.lineTo(x + (L / 2) * Math.cos(a), y + (L / 2) * Math.sin(a)); c.stroke(); c.globalAlpha = al * 0.3; c.strokeStyle = '#ffffff'; c.lineWidth = w * 0.18; c.beginPath(); c.moveTo(x - (L / 2.4) * Math.cos(a) + w * 0.25, y - (L / 2.4) * Math.sin(a) - w * 0.25); c.lineTo(x + (L / 2.4) * Math.cos(a) + w * 0.25, y + (L / 2.4) * Math.sin(a) - w * 0.25); c.stroke(); };
    c.lineCap = 'round'; c.fillStyle = '#14324a'; c.fillRect(0, 0, 1920, 1080);
    for (let i = 0; i < 620; i++) { const [a, b, d] = ST[i], x = a * 1960 - 20, y = b * 430, an = 0.25 * Math.sin(x * 0.004 + y * 0.01) + 0.1 * Math.sin(TAU * (t + d)); st(x, y, an, 90 + 70 * d, 24, lit(['#123048', '#17405a', '#1f5068', '#0f283e', '#245a70'][Math.floor(d * 5)], x, 0.5)); }
    for (const [s, x, y, Q, a, b] of B) { const u = fr(t - s) / 0.36; if (u >= 1) continue; const e = 1 - (1 - u) ** 3, f = 1 - u ** 2; glow(c, x, y, Q * 1.9, a, 0.5 * f); for (let i = 0; i < 46; i++) { const an = (i * TAU) / 46, r = Q * e * [1, 0.74, 0.46][i % 3], px = x + r * Math.cos(an), py = y + r * Math.sin(an) + 44 * u * u; st(px, py, an, 46 * (1 - 0.3 * u), 13 * (1 - 0.5 * u) + 2, i % 2 ? a : b, f); } }
    // tebing & air
    for (let i = 620; i < 1000; i++) { const [a, b, d] = ST[i], l = i % 2, x = l ? a * 330 - 20 : 1610 + a * 330, y = H(x) - 40 + b * (1080 - H(x)); st(x, y, 1.35 + 0.5 * (d - 0.5), 70 + 40 * d, 26, lit(['#1e3a34', '#2c5140', '#3f6a48', '#16302e', '#4a5a40'][Math.floor(d * 5)], x, 0.5)); }
    for (let i = 0; i < 240; i++) { const [a, b, d] = ST[i + 1000], x = 240 + a * 1440, y = H(x) - 26 + b * 30; st(x + 20 * Math.sin(TAU * (t + d)), y, 0.06, 80, 15, lit(['#5fb0ac', '#8fd0c6', '#3f8f94'][Math.floor(d * 3)], x, 0.6)); }
    { c.globalAlpha = 1; const q = c.createLinearGradient(0, 420, 0, 900); q.addColorStop(0, lit('#4f9aa0', 960, 0.4)); q.addColorStop(1, lit('#a8dcd4', 960, 0.5)); c.fillStyle = q; c.beginPath(); for (let x = 236; x <= 1684; x += 20) c.lineTo(x, H(x) - 8); c.lineTo(1610, 900); c.lineTo(310, 900); c.fill(); }
    for (let i = 0; i < 1500; i++) { const [a, b, d, e] = ST[(i * 7) % 3000], x0 = 250 + a * 1420, n = 1 + Math.floor(d * 2.99), u = fr(n * t + b), y0 = H(x0), v = u * 0.55 + u * u * 0.45, y = y0 + (880 - y0) * v, x = x0 + (960 - x0) * 0.1 * v; st(x, y, Math.PI / 2 + (960 - x0) * -0.00008, 50 + 60 * u, 9 + 9 * e, lit(['#e9fbf4', '#b8e8de', '#7cc8c2', '#4fa6ac', '#d2f4ea'][Math.floor(e * 5)], x, 0.62 * (1 - v * 0.4)), 0.72 * Math.min(1, u * 12) * (1 - 0.3 * u)); }
    for (let i = 0; i < 260; i++) { const [a, b, d, e] = ST[i + 2000], u = fr(t + b), x = 200 + a * 1520 + 60 * (e - 0.5) * u, y = 900 - 210 * u * (0.4 + d); c.globalAlpha = 0.2 * Math.sin(Math.PI * u); c.fillStyle = lit('#dff4ee', x, 0.95); c.beginPath(); c.ellipse(x, y, 60 + 60 * u, 40 + 34 * u, 0, 0, TAU); c.fill(); }
    for (let i = 0; i < 420; i++) { const [a, b, d, e] = ST[i + 2300], y = 900 + b * 190, k = (y - 900) / 190, x = a * 1980 - 30 + 34 * Math.sin(TAU * (t * (1 + (i % 2)) + e)); st(x, y, 0.1 * Math.sin(x * 0.01), 90 + 60 * k, 13 + 9 * k, lit(['#2f7f86', '#1f626e', '#58a8a4', '#174a5a', '#a8dcd2'][Math.floor(d * 5)], x, 0.6 * (1 - k * 0.3))); }
    for (let i = 0; i < 130; i++) { const [a, b, d] = ST[i + 2750], l = i % 2, q = a * a, x = l ? q * 380 : 1920 - q * 380, y = 1085 - b * 210 * (1 - a); st(x, y, -Math.PI / 2 + (l ? 0.5 : -0.5) + 0.12 * Math.sin(TAU * (2 * t + d)), 90, 15, ['#0c2422', '#143830', '#1f4c38'][Math.floor(d * 3)]); } c.globalAlpha = 1;
  }} />;
};
