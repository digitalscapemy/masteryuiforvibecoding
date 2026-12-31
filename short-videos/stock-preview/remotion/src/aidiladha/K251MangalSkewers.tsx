import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, mod1} from '../ramadan/M201CompassConstruct';
import {at, clip, E, glow, lin, P, R, rad, Scene, steam} from './K201ParcelFold';

/** Lidi pipih kebab berputar atas mangal arang, percik api dan asap, gaya lukisan digital. */
const r0 = mulberry32(5), CO = Array.from({length: 130}, (_, i) => ({x: 180 + r0() * 1560, y: 720 + r0() * 120, r: 26 + r0() * 30, p: r0(), a: r0() * 3, k: 1 + (i % 3)})).sort((a, b) => a.y - b.y);
const st = (g: Ctx) => {
  g.fillStyle = lin(g, 0, 0, 0, H, '#140c14', '#2b1417', '#3a1a14'); g.fillRect(0, 0, W, H); const r = mulberry32(2); for (let i = 0; i < 34; i++) { const x = r() * W, y = 40 + r() * 330, q = 20 + r() * 50; E(g, x, y, q, q, `rgba(${['255,150,70', '255,200,110', '220,80,60'][i % 3]},${0.05 + r() * 0.11})`, `rgba(255,200,140,${0.08 + r() * 0.1})`, 2); } glow(g, 960, 760, 1000, '255,100,30', 0.4);
  P(g, 'M90 660H1830L1770 960H150Z', lin(g, 0, 660, 0, 960, '#4a4144', '#221c20', '#100c10')); P(g, 'M130 690H1790L1766 850H154Z', '#170a08'); for (let i = 0; i < 13; i++) E(g, 230 + i * 122, 905, 14, 14, '#0a0609', '#55494c', 3);
};
const sk = (g: Ctx, x: number, i: number, t: number) => at(g, x, 0, () => {
  const a = t * TAU + i * 1.1, c = Math.cos(a), w = 30 + 40 * Math.abs(c); R(g, -5, 90, 10, 960, 4, lin(g, -5, 0, 5, 0, '#fff', '#9a9a9f', '#4a464b')); g.save(); g.beginPath(); g.moveTo(-w * 0.8, 330); for (let k = 0; k <= 9; k++) g.quadraticCurveTo(-w * (k % 2 ? 1.1 : 0.98), 345 + k * 52, -w * 0.97, 370 + k * 52); g.quadraticCurveTo(0, 880, w * 0.97, 838); for (let k = 9; k >= 0; k--) g.quadraticCurveTo(w * (k % 2 ? 0.98 : 1.1), 345 + k * 52, w * 0.97, 318 + k * 52); g.closePath(); g.fillStyle = lin(g, -w, 0, w, 0, '#5b2412', '#b45a2a', '#d9813f', '#8c3f1c', '#451a0e'); g.fill(); g.clip(); const r = mulberry32(i * 9 + (c > 0 ? 1 : 2));
  for (let k = 0; k < 10; k++) { const y = 350 + k * 52; P(g, `M${-w} ${y}Q0 ${y + 24} ${w} ${y}`, null, 'rgba(50,14,4,0.6)', 9, false); P(g, `M${-w * 0.8} ${y + 20}Q0 ${y + 40} ${w * 0.7} ${y + 18}`, null, 'rgba(255,196,120,0.34)', 7, false); } for (let k = 0; k < 40; k++) E(g, (r() - 0.5) * 2 * w, 330 + r() * 520, 3 + r() * 5, 3 + r() * 4, ['rgba(230,60,40,0.75)', 'rgba(90,150,60,0.8)', 'rgba(255,220,160,0.5)', 'rgba(40,12,4,0.6)'][k % 4]); g.fillStyle = lin(g, 0, 560, 0, 860, 'rgba(255,90,20,0)', 'rgba(255,110,30,0.6)'); g.fillRect(-w, 560, 2 * w, 320); g.restore();
  P(g, `M${-w * 0.42} 380V800`, null, `rgba(255,235,200,${0.25 + 0.2 * Math.max(0, Math.sin(a))})`, 9, false); R(g, -17, 60, 34, 74, 12, lin(g, -17, 0, 17, 0, '#8a5a34', '#c98d55', '#5b3820'));
}, 0.02 * wave(t, 1, i / 5));
const dr = (g: Ctx, t: number) => {
  for (const c of CO) { const h = 0.5 + 0.5 * wave(t, c.k, c.p); at(g, c.x, c.y, () => { P(g, `M${-c.r} 4L${-c.r * 0.5} ${-c.r * 0.7}L${c.r * 0.5} ${-c.r * 0.66}L${c.r} 0L${c.r * 0.5} ${c.r * 0.6}L${-c.r * 0.6} ${c.r * 0.6}Z`, `rgb(${120 + 125 * h},${26 + 80 * h},${14 + 18 * h})`); P(g, `M${-c.r * 0.7} 0L${-c.r * 0.3} ${-c.r * 0.5}L${c.r * 0.3} ${-c.r * 0.42}L0 ${c.r * 0.1}Z`, `rgba(80,66,66,${0.75 - 0.55 * h})`); }, c.a); }
  glow(g, 960, 790, 820, '255,120,30', 0.34 + 0.06 * wave(t, 4)); for (let i = 0; i < 16; i++) { const x = 240 + i * 98, k = 1 + 0.35 * wave(t, 4 + (i % 3), i / 5), h = 90 * k; P(g, `M${x - 22} 820C${x - 34} 780 ${x - 8} 760 ${x + 8 * wave(t, 3, i / 4)} ${800 - h}C${x + 12} 760 ${x + 34} 780 ${x + 22} 820Z`, lin(g, 0, 800 - h, 0, 820, 'rgba(255,190,70,0.15)', 'rgba(255,170,50,0.85)'), null, 0, false); }
  P(g, 'M110 664H1810', null, '#6a5f62', 20); P(g, 'M110 658H1810', null, '#a99a98', 5); for (let i = 0; i < 6; i++) sk(g, 460 + i * 200, i, t); P(g, 'M100 960H1820', null, '#2b2327', 26);
  steam(g, 960, 480, 1500, 520, t, 22, '225,200,190', 0.1, 6); for (let i = 0; i < 90; i++) { const u = mod1(t * (1 + (i % 3)) + CO[i].p), x = CO[i].x + 46 * wave(t, 2, CO[i].p * 7) * u, q = Math.sin(u * Math.PI); E(g, x, 800 - u * 760, 2 + 2.6 * q, 2 + 3.2 * q, `rgba(255,${150 + 90 * q},70,${q})`); }
};
export const K251MangalSkewers: React.FC = () => <Scene st={st} dr={dr} grain={0.1} />;
