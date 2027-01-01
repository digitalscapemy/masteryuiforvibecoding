import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {bit, curve, Cv, el, fillAll, lerp, lg, mk, mod, poly, put, rg, rr, sm} from './C0001TissueSquares';

/** Keratan rentas mesin peniup: dram pengumpan di atas, kipas empar, corong keluar. */
const FX = 620, FY = 690, DX = 620, DY = 330, K = ['#ff8a2b', '#ffc93a', '#ffffff', '#ffb37a', '#f4603a'];
const DR = mk(150, 541, (r) => ({a: r() * TAU, d: Math.sqrt(r()) * 0.95, c: K[Math.floor(r() * 5)], q: r(), k: Math.floor(r() * 4), s: 7 + r() * 6})), ST = mk(520, 542, (r) => ({p: r(), o: (r() + r() - 1), c: K[Math.floor(r() * 5)], a: r() * TAU, k: Math.floor(r() * 4), s: 8 + r() * 8, f: 3 + Math.floor(r() * 6), g: r()}));
export const C0054BlowerDrum: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, lg(k, 0, 0, 0, H, '#cfd4d8', '#e5e7e8', '#d5d3cf')); const r = mulberry32(2); for (let i = 0; i < 16; i++) { k.fillStyle = `rgba(90,100,110,${0.05 + r() * 0.05})`; k.fillRect(i * 124, 0, 62, 900); } k.fillStyle = lg(k, 0, 900, 0, H, '#8f8b86', '#6b6763'); k.fillRect(0, 900, W, 180); k.fillStyle = '#a7a29c'; k.fillRect(0, 900, W, 6); k.save(); k.translate(620, 925); k.scale(1, 0.12); el(k, 0, 0, 560, 560, rg(k, 0, 0, 560, 'rgba(30,25,20,.55)', 'rgba(30,25,20,0)')); k.restore();
    // rangka + roda
    k.strokeStyle = '#4d545b'; k.lineWidth = 18; k.beginPath(); k.moveTo(400, 560); k.lineTo(360, 892); k.moveTo(840, 560); k.lineTo(880, 892); k.stroke(); for (const x of [360, 880]) { el(k, x, 892, 30, 30, '#2f3439'); el(k, x, 892, 12, 12, '#a9b0b6'); }
    // cangkerang siput kipas
    k.beginPath(); k.moveTo(FX + 30, FY - 190); k.lineTo(1120, FY - 150); k.lineTo(1120, FY + 18); k.lineTo(FX + 240, FY + 60); k.bezierCurveTo(FX + 220, FY + 250, FX - 130, FY + 290, FX - 225, FY + 60); k.bezierCurveTo(FX - 290, FY - 130, FX - 120, FY - 250, FX + 30, FY - 190); k.closePath(); k.fillStyle = '#eef1f2'; k.fill(); k.lineWidth = 20; k.strokeStyle = '#f07a22'; k.stroke(); k.lineWidth = 5; k.strokeStyle = '#a84c0c'; k.stroke(); });
  // dram pengumpan
  el(c, DX, DY, 214, 214, '#f2f4f5'); const da = TAU * 2 * t; for (const o of DR) { const q = o.a + da, lag = o.d * 196, x = DX + lag * Math.cos(q), y0 = DY + lag * Math.sin(q), set = DY + 60 + 120 * o.q, y = Math.sin(q) < -0.2 && Math.cos(q) < 0.3 ? y0 : lerp(y0, set, 0.55); if (Math.hypot(x - DX, y - DY) < 192) bit(c, x, y, q * 2, q * 3 + o.q * 6, o.s, o.c, o.k); }
  for (let i = 0; i < 6; i++) { const a = da + (i / 6) * TAU; c.strokeStyle = '#6a737b'; c.lineWidth = 9; c.beginPath(); c.moveTo(DX + 204 * Math.cos(a), DY + 204 * Math.sin(a)); c.lineTo(DX + 140 * Math.cos(a + 0.1), DY + 140 * Math.sin(a + 0.1)); c.stroke(); }
  for (let i = 0; i < 40; i++) { const a = da + (i / 40) * TAU; c.strokeStyle = i % 2 ? '#f07a22' : '#4d545b'; c.lineWidth = 22; c.lineCap = 'butt'; c.beginPath(); c.arc(DX, DY, 212, a, a + TAU / 40 + 0.005); c.stroke(); } c.lineCap = 'round'; el(c, DX, DY, 20, 20, '#4d545b'); el(c, DX, DY, 9, 9, '#cfd4d8');
  // pelongsor ke kipas
  poly(c, [[DX - 50, DY + 212], [DX + 50, DY + 212], [FX + 34, FY - 168], [FX - 34, FY - 168]], 'rgba(238,241,242,.9)'); c.strokeStyle = '#4d545b'; c.lineWidth = 7; c.beginPath(); c.moveTo(DX - 50, DY + 212); c.lineTo(FX - 34, FY - 160); c.moveTo(DX + 50, DY + 212); c.lineTo(FX + 34, FY - 160); c.stroke(); for (const o of ST) { const q = mod(o.p + t * 2); if (o.g < 0.35) bit(c, FX + o.o * 30, lerp(DY + 205, FY - 120, q), o.a, TAU * o.f * q, o.s * 0.85, o.c, o.k); }
  // kipas
  const fa = TAU * 8 * t; for (let i = 0; i < 10; i++) { const a = fa + (i / 10) * TAU; c.beginPath(); c.moveTo(FX + 52 * Math.cos(a), FY + 52 * Math.sin(a)); c.quadraticCurveTo(FX + 120 * Math.cos(a + 0.1), FY + 120 * Math.sin(a + 0.1), FX + 158 * Math.cos(a - 0.34), FY + 158 * Math.sin(a - 0.34)); c.lineWidth = 15; c.strokeStyle = i % 5 ? '#7f8a93' : '#f07a22'; c.stroke(); } el(c, FX, FY, 58, 58, '#4d545b'); el(c, FX, FY, 40, 40, '#f07a22'); el(c, FX, FY, 13, 13, '#fff');
  for (let j = 0; j < 4; j++) { c.strokeStyle = 'rgba(70,130,180,.35)'; c.lineWidth = 5; c.setLineDash([40, 34]); c.lineDashOffset = -74 * 6 * t; c.beginPath(); c.arc(FX, FY, 182 - j * 9, 0.4, 5.4); c.stroke(); c.beginPath(); c.moveTo(FX + 180, FY - 130 + j * 42); c.lineTo(1110, FY - 120 + j * 38); c.stroke(); } c.setLineDash([]);
  // aliran keluar
  for (const o of ST) { const q = mod(o.p + t * 2), x = 760 + q * 1420, sp = 48 + Math.max(0, x - 1120) * 0.34, y = FY - 66 + o.o * sp - 0.36 * Math.max(0, x - 1120) + 0.00038 * Math.max(0, x - 1120) ** 2 + 12 * wave(t, 3, o.g); bit(c, x, y, o.a + q * 6, TAU * o.f * q, o.s, o.c, o.k, sm(0, 0.05, q)); }
  poly(c, [[1110, FY - 168], [1166, FY - 186], [1166, FY + 54], [1110, FY + 36]], lg(c, 1110, 0, 1166, 0, '#f07a22', '#ffad66', '#c45a10')); void curve; void rr;
}} />;
