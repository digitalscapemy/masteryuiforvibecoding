import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Cv, edge, fillAll, grain, heart, lg, mod, put, sh} from './C0001TissueSquares';

/** Hati kertas berlipat, dua belahan mengepak seperti sayap. */
const C = ['#e23d4e', '#ff8a7a', '#fff1e4', '#c71f37', '#ffb5a0'], r = mulberry32(47);
const A = Array.from({length: 40}, (_, i) => { const z = i / 40; return {z, x: edge(r(), 0.5), y: r(), p: r(), s: 26 + z * z * 78, k: 1 + (z > 0.6 ? 1 : 0), f: 6 + Math.floor(r() * 5), c: C[i % 5], a: (r() - 0.5) * 0.7}; });
export const C0004WingedHearts: React.FC = () => <Cv d={(c, t) => {
  put(c, 'bg4', (k) => { fillAll(k, lg(k, 0, 0, 0, H, '#ffd9d6', '#ffc2c0', '#f9a8ac')); [[0, 820, '#f79aa2'], [300, 930, '#ef838f'], [-200, 1010, '#e46d7d']].forEach(([x, y, f]) => { k.shadowColor = 'rgba(150,30,50,.3)'; k.shadowBlur = 50; k.shadowOffsetY = -14; k.beginPath(); k.moveTo(-50, H + 50); for (let i = 0; i <= 12; i++) { const u = (x as number) + i * 200 - 100; k.arc(u, (y as number) + 60 * Math.sin(i * 1.7), 130, Math.PI, 0); } k.lineTo(W + 300, H + 50); k.closePath(); k.fillStyle = f as string; k.fill(); }); k.shadowColor = 'transparent'; grain(k, 0.06); });
  for (const o of A) {
    const y = H + 160 - mod(o.y + o.k * t) * (H + 320), x = o.x * W + 50 * wave(t, 2, o.p), fl = 0.5 + 0.5 * wave(t, o.f, o.p), q = 0.35 + 0.65 * fl, rot = o.a + 0.18 * wave(t, 2, o.p + 0.25);
    const half = (sx: number, f: string | CanvasGradient, dx = 0, dy = 0) => { c.save(); c.translate(x + dx, y + dy); c.rotate(rot); c.transform(sx * q, sx * 0 + 0, 0, 1, 0, 0); c.transform(1, -(1 - q) * 0.5, 0, 1, 0, 0); c.beginPath(); c.rect(-0.5, -o.s * 2, o.s * 3, o.s * 4); c.clip(); heart(c, o.s); c.fillStyle = f; c.fill(); c.restore(); };
    const d = 10 + o.z * 34, sc = `rgba(140,20,45,${0.2 - o.z * 0.06})`;
    half(1, sc, d * 0.6, d); half(-1, sc, d * 0.6, d);
    half(-1, lg(c, 0, -o.s, o.s * 1.2, o.s, sh(o.c, -0.02 - 0.22 * (1 - fl)), sh(o.c, -0.2 - 0.15 * (1 - fl)))); half(1, lg(c, 0, -o.s, o.s * 1.2, o.s, sh(o.c, 0.1), sh(o.c, 0.22 * fl)));
  }
  void TAU;
}} />;
