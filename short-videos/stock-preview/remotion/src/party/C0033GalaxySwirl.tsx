import React from 'react';
import {H, mulberry32, TAU, W} from '../lib';
import {Cv, el, fillAll, put, rg} from './C0001TissueSquares';

/** Galaksi lingkaran daripada cebisan warna, dua lengan berputar. */
const CX = 800, CY = 470, r = mulberry32(331), C = [[255, 92, 190], [90, 220, 255], [150, 120, 255], [255, 210, 120], [255, 255, 255]];
const A = Array.from({length: 9000}, (_, i) => { const u = r() ** 0.72, arm = i % 2, sp = (r() + r() - 1) * (0.55 - 0.25 * u); const hz = i % 9 === 0; return {R: 40 + u * 900, a: arm * Math.PI + Math.log(0.12 + u) * 2.55 + (hz ? r() * TAU : sp), h: (r() - 0.5) * 40 * (1 - u), s: 1.5 + r() ** 4 * 8, c: C[u < 0.16 ? 3 + (i % 2) : Math.floor(r() * 3.4)], f: 1 + Math.floor(r() * 5), q: r() * TAU, sq: r() < 0.5, al: hz ? 0.4 : 0.9}; });
export const C0033GalaxySwirl: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, rg(k, CX, CY, 1500, '#241a5c', '#0f0b33', '#050414')); const q = mulberry32(4); for (let i = 0; i < 420; i++) { const s = 0.5 + q() * 1.5; el(k, q() * W, q() * H, s, s, `rgba(220,225,255,${0.15 + q() * 0.6})`); } });
  const ti = -0.42, ct = Math.cos(ti), st = Math.sin(ti), E = 0.52;
  c.save(); c.translate(CX, CY); c.rotate(ti); c.scale(1, E); el(c, 0, 0, 760, 760, rg(c, 0, 0, 760, 'rgba(255,170,210,.42)', 'rgba(150,80,220,.2)', 'rgba(60,60,200,0)')); c.restore();
  c.globalCompositeOperation = 'lighter';
  for (const o of A) { const a = o.a + TAU * t, u = o.R * Math.cos(a), v = o.R * Math.sin(a) * E - o.h, x = CX + u * ct - v * st, y = CY + u * st + v * ct; if (x < -10 || x > W + 10 || y < -10 || y > H + 10) continue; const fl = Math.abs(Math.cos(TAU * o.f * t + o.q)), al = o.al * (0.35 + 0.65 * fl) * (o.R > 800 ? (940 - o.R) / 140 : 1); c.fillStyle = `rgba(${o.c[0]},${o.c[1]},${o.c[2]},${al})`; if (o.sq) c.fillRect(x - o.s / 2, y - (o.s * fl) / 2, o.s, Math.max(1, o.s * fl)); else { c.beginPath(); c.ellipse(x, y, o.s * 0.55, Math.max(0.5, o.s * 0.55 * fl), o.q, 0, TAU); c.fill(); } }
  el(c, CX, CY, 230, 230, rg(c, CX, CY, 230, 'rgba(255,240,215,.95)', 'rgba(255,190,150,.35)', 'rgba(255,150,170,0)'));
  c.globalCompositeOperation = 'source-over';
}} />;
