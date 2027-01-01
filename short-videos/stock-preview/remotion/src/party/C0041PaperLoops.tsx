import React from 'react';
import {H, mulberry32, TAU, W} from '../lib';
import {Cv, el, fillAll, grain, lg, mix, mod, poly, put, rg} from './C0001TissueSquares';

/** Gelung jalur kertas bercetak raster bergolek menuruni cerun kertas. */
const r = mulberry32(411), SL = 0.3, X0 = -260, LN = 2500, pat = ['#e02b2b', '#151515', '#f4f1ea', '#8a8a86'];
const A = Array.from({length: 17}, (_, i) => ({p: i / 17 + r() * 0.03, R: 62 + r() * 92, w: 44 + r() * 46, k: i % 4, l: i % 3, n: 0}));
const sY = (x: number, l: number) => 330 + l * 190 + x * SL + 14 * Math.sin(x / 260 + l);
export const C0041PaperLoops: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, '#f1ece0'); const q = mulberry32(3); for (let i = 0; i < 46; i++) for (let j = 0; j < 20; j++) { const s = Math.max(0, 7.5 - Math.hypot(i - 42, j - 1) * 0.42); if (s > 0.5) el(k, i * 42 + (j % 2) * 21, j * 36, s * 2.2, s * 2.2, '#e9a7a0'); } for (let i = 0; i < 9; i++) { k.save(); k.translate(q() * W, q() * H * 0.5); k.rotate(q() - 0.5); k.fillStyle = `rgba(120,110,95,${0.05 + q() * 0.05})`; k.fillRect(-170, -110, 340, 220); k.restore(); } grain(k, 0.1); });
  for (let l = 0; l < 3; l++) {
    put(c, 's' + l, (k) => { k.shadowColor = 'rgba(40,20,10,.4)'; k.shadowBlur = 40; k.shadowOffsetY = -12; k.beginPath(); k.moveTo(-60, H + 90); for (let x = -60; x <= W + 60; x += 20) k.lineTo(x, sY(x, l) + (mulberry32(x + l * 97)() - 0.5) * 7); k.lineTo(W + 60, H + 90); k.closePath(); k.fillStyle = '#fff'; k.fill(); k.shadowColor = 'transparent'; k.save(); k.clip(); k.fillStyle = ['#d8d3c6', '#c9302c', '#1d1d1f'][l]; k.fillRect(0, 0, W, H); const tx = ['#aaa497', '#e2564f', '#3a3a3e'][l]; if (l === 0) for (let i = 0; i < 62; i++) { k.fillStyle = tx; for (let j = 0; j < 4; j++) k.fillRect(40 + j * 480, 300 + i * 15, 380 - ((i * 37) % 90), 5); } else for (let j = 0; j < 70; j++) for (let i = 0; i < 130; i++) el(k, i * 15 + (j % 2) * 7, 400 + j * 13, l === 1 ? 3.2 : 2.3, l === 1 ? 3.2 : 2.3, tx); k.restore(); grain(k, 0.05); });
    for (const o of A) if (o.l === l) {
      const u = mod(o.p + t), d = u * LN, x = X0 + d * 0.97, sl = SL + (14 / 260) * Math.cos(x / 260 + l), th = Math.atan(sl), turns = Math.round(LN / (TAU * o.R)), a = TAU * turns * u, cx = x + Math.sin(th) * (o.R + 4), cy = sY(x, l) - Math.cos(th) * (o.R + 2), N = 48, dx = o.w * 0.62, dy = -o.w * 0.42, P = (j: number, f: number) => { const g = a + (j / N) * TAU; return [cx + o.R * Math.cos(g) * 0.96 + dx * (f - 0.5), cy + o.R * Math.sin(g) + dy * (f - 0.5)]; };
      c.save(); c.translate(x + 26, sY(x + 26, l) + 4); c.rotate(th); c.scale(1, 0.16); el(c, 0, 0, o.R * 1.25, o.R * 1.25, rg(c, 0, 0, o.R * 1.25, 'rgba(10,5,0,.6)', 'rgba(10,5,0,0)')); c.restore();
      const seg = Array.from({length: N}, (_, j) => { const g = a + ((j + 0.5) / N) * TAU; return {j, g, q: Math.cos(g) * -0.42 * -1 * dy * 0 + (Math.cos(g) * dy * -1 - Math.sin(g) * dx * -1)}; }), nrm = (g: number) => Math.cos(g) * -dy + Math.sin(g) * dx;
      const draw = (s: (typeof seg)[0], inn: boolean) => { const col = inn ? mix('#f4f1ea', '#6d665a', 0.25 + 0.4 * (0.5 - 0.5 * Math.sin(s.g))) : mix(pat[o.k], s.g % 1 > 2 ? '#fff' : '#000000', 0.18 * (0.5 + 0.5 * Math.sin(s.g))); const p = [P(s.j, 0), P(s.j + 1.06, 0), P(s.j + 1.06, 1), P(s.j, 1)]; poly(c, p, col); if (!inn) { const ink = o.k === 2 ? '#1a1a1a' : 'rgba(255,255,255,.85)'; if (o.k === 3 || s.j % 4 === 0) { const e = [P(s.j + 0.2, 0.18), P(s.j + 0.75, 0.18), P(s.j + 0.75, 0.82), P(s.j + 0.2, 0.82)]; if (s.j % 2 === 0) poly(c, e, ink); } } };
      seg.filter((s) => nrm(s.g) < 0).forEach((s) => draw(s, true)); seg.filter((s) => nrm(s.g) >= 0).forEach((s) => draw(s, false));
      c.lineWidth = 2; for (const f of [0, 1]) { c.strokeStyle = f ? 'rgba(60,50,40,.35)' : 'rgba(255,255,255,.85)'; c.beginPath(); for (let j = 0; j <= N; j++) { const p = P(j, f); if (f && nrm(a + (j / N) * TAU) < 0) { c.moveTo(p[0], p[1]); continue; } c.lineTo(p[0], p[1]); } c.stroke(); }
    }
  }
  void lg;
}} />;
