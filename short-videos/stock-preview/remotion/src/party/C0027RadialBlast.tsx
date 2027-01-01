import React from 'react';
import {H, mulberry32, TAU, W} from '../lib';
import {at, Cv, el, fillAll, mod, poly, put, sm, star} from './C0001TissueSquares';

/** Letupan demi letupan dari tengah, gaya rata tebal dengan garis gerak. */
const C = ['#ffffff', '#ffc62e', '#8f0f1f', '#ffe9b8', '#ff8f5a'], r = mulberry32(271), NW = 3;
const A = Array.from({length: 170}, (_, i) => ({w: i % NW, a: ((i * 0.618034) % 1) * TAU, d: 0.72 + r() * 0.5, k: i % 4, s: 17 + r() * 24, c: C[i % 5], t: (r() < 0.5 ? 1 : -1) * (1 + r() * 1.5), q: r() * TAU}));
export const C0027RadialBlast: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, '#e0262f'); k.fillStyle = '#d31d27'; for (let i = 0; i < 20; i++) { k.beginPath(); k.moveTo(W / 2, H / 2); k.arc(W / 2, H / 2, 1300, (i / 20) * TAU, ((i + 0.5) / 20) * TAU); k.fill(); } });
  for (let w = 0; w < NW; w++) { const q = mod(t * 2 + w / NW), R = 1250 * (1 - (1 - q) ** 2.2); c.lineWidth = 70 * (1 - q); c.strokeStyle = `rgba(255,150,120,${0.35 * (1 - q)})`; c.beginPath(); c.arc(W / 2, H / 2, R, 0, TAU); c.stroke(); for (let i = 0; i < 26; i++) { const a = ((i + w * 0.33) / 26) * TAU, l = 0.22 * (1 - q), r0 = R * 0.8, r1 = r0 - R * l; poly(c, [[W / 2 + r0 * Math.cos(a), H / 2 + r0 * Math.sin(a)], [W / 2 + r1 * Math.cos(a - 0.008), H / 2 + r1 * Math.sin(a - 0.008)], [W / 2 + r1 * Math.cos(a + 0.008), H / 2 + r1 * Math.sin(a + 0.008)]], i % 2 ? '#ffc62e' : '#ffffff'); } }
  for (const o of A) { const q = mod(t * 2 + o.w / NW), e = 1 - (1 - q) ** 2.4, R = e * 1180 * o.d, x = W / 2 + R * Math.cos(o.a) * 1.1, y = H / 2 + R * Math.sin(o.a) * 0.92 + 120 * q * q, s = sm(0, 0.12, q) * (1 - sm(0.86, 1, q)) * (0.7 + 0.5 * e); if (s < 0.01 || x < -60 || x > W + 60) continue;
    at(c, x, y, o.q + o.t * TAU * e, s, () => { if (o.k === 0) { c.fillStyle = o.c; c.fillRect(-o.s, -o.s * 0.5, o.s * 2, o.s); } else if (o.k === 1) el(c, 0, 0, o.s * 0.8, o.s * 0.8, o.c); else if (o.k === 2) { star(c, 5, o.s * 1.25, o.s * 0.56); c.fillStyle = o.c; c.fill(); } else { c.lineWidth = o.s * 0.42; c.strokeStyle = o.c; c.beginPath(); for (let i = 0; i <= 18; i++) c.lineTo((i - 9) * o.s * 0.22, o.s * 0.5 * Math.sin(i * 0.8)); c.stroke(); } }); }
}} />;
