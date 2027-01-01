import React from 'react';
import {H, mulberry32, TAU, W} from '../lib';
import {cl, Cv, fillAll, mix, mod, put, sm} from './C0001TissueSquares';

/** Dinding tesera: gelombang letupan warna merambat melalui jubin kecil. */
const S = 24, NX = 81, NY = 46, r = mulberry32(491), C = ['#ffc845', '#ff6a3d', '#ffffff', '#ff8fb8', '#37c2c9', '#b9e34b'], B = ['#123f74', '#1a5490', '#0e3260', '#21659f'];
const G = Array.from({length: NX * NY}, (_, n) => { const i = n % NX, j = Math.floor(n / NX); return {x: i * S - 6, y: j * S - 6, b: B[Math.floor(r() * 4)], c: C[Math.floor(r() * 6)], a: (r() - 0.5) * 0.22, s: 0.86 + r() * 0.1, q: r(), g: r() < 0.3}; });
const O = [[330, 300, 0], [1590, 330, 0.34], [420, 860, 0.67], [1500, 850, 0.14]];
export const C0049MosaicSparks: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => fillAll(k, '#0a2445'));
  for (const o of G) {
    let v = 0, col = o.c; for (let m = 0; m < 4; m++) { const [x, y, p] = O[m], dx = o.x - x, dy = o.y - y, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), ry = 0.5 + 0.5 * Math.cos(a * (m % 2 ? 12 : 10) + m), u = mod(t + p), R = 460 * (1 - (1 - u) ** 2.2), ring = Math.exp(-(((d - R) / 46) ** 2)) * (1 - sm(0.45, 0.8, u)) * sm(0, 0.06, u), ray = sm(0.52, 0.85, ry) * sm(R * 0.18, R * 0.5, d) * (d < R ? 1 : 0) * (1 - sm(0.35, 0.95, u)) * (o.q < 0.85 ? 1 : 0.3), fall = o.g && d < 430 && u > 0.3 ? 0.5 * (1 - sm(0.5, 1, u)) * Math.max(0, Math.sin(TAU * (u * 5 + o.q))) * (1 - d / 460) : 0, w = Math.max(ring * (ry > 0.35 ? 1 : 0.55), ray, fall); if (w > v) { v = w; col = C[(Math.floor(((a + Math.PI) / TAU) * 10 + 0.5) + m * 2) % 6]; if (o.q < 0.22) col = o.c; } }
    const gl = Math.max(0, Math.sin(TAU * (t * 2 + o.q * 3 + (o.x + o.y) / 1500))) ** 10 * 0.35, s = S * o.s * 0.5, ca = Math.cos(o.a) * s, sa = Math.sin(o.a) * s, x = o.x + S / 2, y = o.y + S / 2;
    c.fillStyle = mix(o.b, col, cl(v * 1.35)); c.beginPath(); c.moveTo(x - ca + sa, y - sa - ca); c.lineTo(x + ca + sa, y + sa - ca); c.lineTo(x + ca - sa, y + sa + ca); c.lineTo(x - ca - sa, y - sa + ca); c.fill();
    c.fillStyle = `rgba(255,255,255,${0.1 + gl + 0.25 * v})`; c.beginPath(); c.moveTo(x - ca + sa, y - sa - ca); c.lineTo(x + ca + sa, y + sa - ca); c.lineTo(x + ca * 0.5 + sa * 0.7, y + sa * 0.5 - ca * 0.7); c.lineTo(x - ca * 0.7 + sa * 0.5, y - sa * 0.7 - ca * 0.5); c.lineTo(x - ca * 0.7 - sa * 0.5, y - sa * 0.7 + ca * 0.5); c.lineTo(x - ca - sa, y - sa + ca); c.fill();
  }
}} />;
