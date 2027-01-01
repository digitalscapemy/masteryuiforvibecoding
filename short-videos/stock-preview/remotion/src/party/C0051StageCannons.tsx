import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {bit, Cv, el, fillAll, lg, mk, mod, poly, put, rg, rr, sm} from './C0001TissueSquares';

/** Empat meriam CO2 di tepi pentas kosong menembak bergilir. */
const G = [[250, 940, 0.2, 0], [520, 905, 0.1, 0.5], [1400, 905, -0.1, 0.5], [1670, 940, -0.2, 0]], K = ['#ff3fa4', '#35c8ff', '#ffd24a', '#ffffff'];
const A = mk(560, 511, (r, i) => ({g: i % 4, d: r() * 0.1, v: 0.55 + r() * 0.6, an: (r() + r() - 1) * 0.26, c: K[Math.floor(r() * 4)], a: r() * TAU, f: 3 + Math.floor(r() * 6), s: 7 + r() * 7, k: Math.floor(r() * 3)})), S = mk(150, 512, (r, i) => ({g: i % 4, d: r() * 0.2, v: 0.6 + r() * 0.5, x: (r() - 0.5) * 0.15, s: r()}));
export const C0051StageCannons: React.FC = () => <Cv d={(c, tt) => {
  const t = tt + 0.13;
  put(c, 'b', (k) => { fillAll(k, lg(k, 0, 0, 0, H, '#0a0820', '#1b0f46', '#2c0f52')); rr(k, 430, 130, 1060, 560, 10, lg(k, 430, 130, 1490, 690, '#3a1a8a', '#7a1f93', '#1f3fa8')); k.fillStyle = 'rgba(0,0,0,.28)'; for (let i = 0; i < 54; i++) k.fillRect(430 + i * 20, 130, 5, 560); for (let i = 0; i < 29; i++) k.fillRect(430, 130 + i * 20, 1060, 5); k.fillStyle = '#05040f'; k.fillRect(0, 40, W, 34); for (let i = 0; i < 33; i++) { k.strokeStyle = '#1c1836'; k.lineWidth = 4; k.beginPath(); k.moveTo(i * 60, 42); k.lineTo(i * 60 + 30, 72); k.lineTo(i * 60 + 60, 42); k.stroke(); } poly(k, [[120, 860], [1800, 860], [W + 200, H], [-200, H]], lg(k, 0, 860, 0, H, '#2a1a5e', '#0b0720')); k.fillStyle = '#ff3fa4'; k.fillRect(120, 857, 1680, 4); });
  c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 8; i++) { const x = 200 + i * 217, a = 0.42 * wave(t, 1, i * 0.13) + (i - 3.5) * 0.03, L = 1000, w = 0.075, f = c.createLinearGradient(x, 74, x + L * Math.sin(a), 74 + L * Math.cos(a)); const q = i % 2 ? '60,170,255' : '255,70,190'; f.addColorStop(0, `rgba(${q},.55)`); f.addColorStop(1, `rgba(${q},0)`); poly(c, [[x - 8, 74], [x + 8, 74], [x + L * Math.sin(a + w), 74 + L * Math.cos(a + w)], [x + L * Math.sin(a - w), 74 + L * Math.cos(a - w)]], f); }
  c.globalCompositeOperation = 'source-over';
  for (const o of S) { const [x, y, an, p] = G[o.g], q = (mod(t * 2 + p) - o.d) / 0.55; if (q < 0 || q > 1) continue; const e = 1 - (1 - q) ** 2.4, a = an + o.x, R = (24 + 150 * e) * (0.7 + o.s * 0.5), px = x + Math.sin(a) * 760 * e * o.v, py = y - 60 - Math.cos(a) * 760 * e * o.v; el(c, px, py, R, R, rg(c, px, py, R, `rgba(235,225,255,${0.3 * (1 - q)})`, `rgba(190,170,255,${0.13 * (1 - q)})`, 'rgba(190,170,255,0)')); }
  for (const o of A) { const [x, y, an, p] = G[o.g], q = (mod(t * 2 + p) - o.d) / 0.9; if (q < 0 || q > 1) continue; const e = 1 - Math.exp(-q * 5), a = an + o.an, D = 980 * o.v * e, fl = TAU * o.f * q; bit(c, x + Math.sin(a) * D * 1.25 + 26 * Math.sin(q * 15 + o.a), y - 60 - Math.cos(a) * D + 620 * q ** 2, o.a + q * 4, fl, o.s, o.c, o.k, sm(0, 0.03, q) * (1 - sm(0.82, 1, q))); }
  G.forEach(([x, y, an, p]) => { const q = mod(t * 2 + p), kk = 16 * Math.exp(-q * 14); c.save(); c.translate(x, y); rr(c, -44, 6, 88, 34, 8, '#17132c'); c.rotate(an); rr(c, -23, -72 + kk, 46, 92, 10, lg(c, -23, 0, 23, 0, '#4a4470', '#8c86b8', '#2a2548')); rr(c, -29, -80 + kk, 58, 16, 6, '#c9c4ea'); c.restore(); el(c, x + 60, y + 24, 7, 7, q < 0.1 ? '#ffd24a' : '#5b3b88'); });
}} />;
