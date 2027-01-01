import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {Cv, edge, el, fillAll, grain, mix, mod, poly, put, rg} from './C0001TissueSquares';

/** Serpihan kerajang emas berkedut: setiap faset ada normal sendiri. */
const r = mulberry32(21), A = Array.from({length: 210}, () => { const z = r() ** 1.6, n = 6; return {x: edge(r() * 0.96 + 0.04, 0.72), y: r(), z, s: 9 + z * 46, k: z > 0.55 ? 2 : 1, a: r(), b: r(), ka: 1 + Math.floor(r() * 4), kb: 1 + Math.floor(r() * 2), p: Array.from({length: n}, (_, i) => { const q = (i / n) * TAU + r() * 0.5, d = 0.6 + r() * 0.55; return [d * Math.cos(q), d * Math.sin(q), (r() - 0.5) * 1.3]; })}; }).sort((p, q) => p.z - q.z);
const gold = (l: number) => (l < 0.5 ? mix('#2a1703', '#c8841a', l * 2) : l < 0.85 ? mix('#c8841a', '#ffd766', (l - 0.5) / 0.35) : mix('#ffd766', '#fffbe6', (l - 0.85) / 0.15));
export const C0002FoilShimmer: React.FC = () => { useT(); return <Cv d={(c, t) => {
  put(c, 'bg2', (k) => { fillAll(k, rg(k, W * 0.72, H * 0.1, 1500, '#3a2a14', '#17100a', '#070504')); grain(k, 0.05); });
  for (const o of A) {
    const x = (0.22 + o.x * 0.84) * W + 40 * wave(t, 1, o.b), y = mod(o.y + o.k * t) * (H + 200) - 100, a = TAU * (o.ka * t + o.a), b = TAU * (o.kb * t + o.b), ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    const Q = o.p.map(([u, v, w]) => { const y1 = v * ca - w * sa, z1 = v * sa + w * ca; return [x + o.s * (u * cb - y1 * sb), y + o.s * (u * sb + y1 * cb), z1]; });
    for (let i = 0; i < 6; i++) {
      const p = o.p[i], q = o.p[(i + 1) % 6], nx = p[1] * q[2] - p[2] * q[1], ny = p[2] * q[0] - p[0] * q[2], nz = p[0] * q[1] - p[1] * q[0], m = Math.hypot(nx, ny, nz);
      const y1 = (ny * ca - nz * sa) / m, z1 = (ny * sa + nz * ca) / m, l = Math.abs(z1 * 0.8 - y1 * 0.45 + (nx / m) * 0.25), f = poly;
      f(c, [[x, y], Q[i], Q[(i + 1) % 6]], gold(Math.min(1, 0.08 + l ** 2.2 * 1.05) * (0.45 + 0.55 * o.z + 0.15)));
      if (l > 0.93 && o.z > 0.25) { const g = (l - 0.93) / 0.07; el(c, x, y, o.s * 1.9 * g, o.s * 1.9 * g, rg(c, x, y, o.s * 1.9 * g, 'rgba(255,240,180,.35)', 'rgba(255,220,130,0)')); c.strokeStyle = `rgba(255,250,225,${0.75 * g})`; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x - o.s * g * 1.5, y); c.lineTo(x + o.s * g * 1.5, y); c.moveTo(x, y - o.s * g * 1.5); c.lineTo(x, y + o.s * g * 1.5); c.stroke(); }
    }
  }
}} />; };
