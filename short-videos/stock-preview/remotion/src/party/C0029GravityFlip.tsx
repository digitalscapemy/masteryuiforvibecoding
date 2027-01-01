import React from 'react';
import {H, mulberry32, TAU, W} from '../lib';
import {at, Cv, edge, el, fillAll, mod, poly, put, sm} from './C0001TissueSquares';

/** Graviti berbalik: bentuk Bauhaus jatuh ke lantai, kemudian jatuh ke siling. */
const C = ['#e2302a', '#1f4fa8', '#f4bb1c', '#151515', '#f7f1e3'], r = mulberry32(291);
const A = Array.from({length: 46}, (_, i) => ({x: edge(((i + 0.5) / 46), 0.55), k: i % 4, s: 30 + r() * 34, c: C[i % 5], d: r() * 0.09, h: r(), a: Math.floor(r() * 4) * (TAU / 4), n: r() < 0.5 ? 1 : -1}));
const bnc = (u: number) => { if (u <= 0) return 0; if (u < 0.5) return (u / 0.5) ** 2; if (u < 0.8) { const q = (u - 0.5) / 0.3; return 1 - 0.16 * 4 * q * (1 - q); } if (u < 1) { const q = (u - 0.8) / 0.2; return 1 - 0.035 * 4 * q * (1 - q); } return 1; };
export const C0029GravityFlip: React.FC = () => <Cv d={(c, tt) => {
  const t = mod(tt + 0.13);
  put(c, 'b', (k) => { fillAll(k, '#f3ead6'); k.fillStyle = '#e8d9b8'; k.fillRect(0, 0, W / 2, H); k.fillStyle = '#f4bb1c'; k.beginPath(); k.arc(W / 2, H / 2, 330, Math.PI / 2, -Math.PI / 2); k.fill(); k.fillStyle = '#e2302a'; k.beginPath(); k.arc(W / 2, H / 2, 330, -Math.PI / 2, Math.PI / 2); k.fill(); k.fillStyle = '#151515'; k.fillRect(0, 0, W, 34); k.fillRect(0, H - 34, W, 34); el(k, W / 2, H / 2, 250, 250, '#f3ead6'); });
  const an = sm(0.4, 0.5, t) * Math.PI + sm(0.9, 1, t) * Math.PI; at(c, W / 2, H / 2, an, 1, () => { c.fillStyle = '#1f4fa8'; c.fillRect(-16, -130, 32, 170); poly(c, [[-70, 30], [70, 30], [0, 130]], '#1f4fa8'); });
  for (const o of A) { const g = o.s, top = 34 + g, bot = H - 34 - g - 0, off = o.h * 120, u = t < 0.5 ? bnc((t - o.d * 0.9) / 0.36) : 1 - bnc((t - 0.5 - o.d * 0.9) / 0.36), y = top + off * 0 + (bot - top) * u, rot = o.a + o.n * (sm(o.d, o.d + 0.22, t) + sm(0.5 + o.d, 0.72 + o.d, t)) * (o.k === 1 ? Math.PI : Math.PI), x = o.x * (W - 120) + 60 + 26 * o.n * Math.sin(Math.PI * u);
    at(c, x, y, rot, 1, () => { if (o.k === 0) { c.fillStyle = o.c; c.fillRect(-g, -g, g * 2, g * 2); } else if (o.k === 1) el(c, 0, 0, g, g, o.c); else if (o.k === 2) { c.fillStyle = o.c; c.beginPath(); c.arc(0, g * 0.0, g, 0, Math.PI); c.fill(); c.fillRect(-g, -g, g, g); } else { c.fillStyle = o.c; c.fillRect(-g, -g * 0.3, g * 2, g * 0.6); el(c, -g * 0.6, 0, g * 0.62, g * 0.62, o.c); } }); }
  void mod;
}} />;
