import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W} from '../lib';
import {clamp, css, Ctx, Cv, Grain, mixc, mod1, P2, P3, poly, rgb, rotX, rotY, smooth} from './M201CompassConstruct';

/** Dinding jubin heksagon dua muka dilihat dari sisi; gelombang membalikkan setiap jubin (pain/krim kepada tembaga berbintang). */
const R = 92, DX = R * Math.sqrt(3), DY = R * 1.5, WALL = -0.5;
const proj = (p: P3): P2 => { const q = rotX(rotY(p, WALL), 0.06), z = 1700 / (1700 - q[2]); return [W * 0.5 + q[0] * z, H * 0.5 + q[1] * z]; };
const CELLS: {x: number; y: number; ph: number; m: number}[] = [];
for (let j = -5; j <= 5; j++) for (let i = -8; i <= 4; i++) { const x = (i + (j & 1 ? 0.5 : 0)) * DX - 90, y = j * DY; if (x > 250 - Math.abs(j - 1) * 46 + ((i * 7 + j * 13) % 3) * 30) continue; CELLS.push({x, y, ph: mod1((x + 900) / 2300 + y / 5200), m: (((i - (j >> 1)) % 3) + 3) % 3}); }
CELLS.sort((a, b) => a.x - b.x);
const FR = ['#1f4a3a', '#efe6d2', '#2f6b52'].map(rgb), CU = rgb('#c8743c');
const hexP = (k: number): P3[] => Array.from({length: 6}, (_, i) => [k * R * Math.sin((i * TAU) / 6), k * R * Math.cos((i * TAU) / 6), 0]);
const star = (k: number, n = 12, q = 0.72): P3[] => Array.from({length: 2 * n}, (_, i) => { const r = k * R * (i % 2 ? q : 1); return [r * Math.sin((i * Math.PI) / n), r * Math.cos((i * Math.PI) / n), 0]; });
const shadow = (g: Ctx, t: number) => {
  g.save();
  for (const c of CELLS) { const p = mod1(t - c.ph), a = Math.PI * (smooth(p / 0.17) + smooth((p - 0.5) / 0.17)), w = 0.3 + 0.7 * Math.abs(Math.cos(a)); poly(g, hexP(0.97).map(([x, y]) => proj([c.x + x * w + 24, c.y + y + 26, -30])), '#2b2a22'); }
  g.restore();
};
const draw = (g: Ctx, t: number) => {
  for (const c of CELLS) {
    const p = mod1(t - c.ph), a = Math.PI * (smooth(p / 0.17) + smooth((p - 0.5) / 0.17)), lift = 70 * Math.sin(a) ** 2, back = Math.cos(a) < 0;
    const T = ([x, y, z]: P3, dz = 0): P2 => { const q = rotY([x, y, z + dz], a); return proj([c.x + q[0], c.y + q[1], q[2] + lift]); };
    const na = a + WALL * -0.6, l = clamp(0.62 + 0.38 * Math.cos(back ? na + Math.PI + 0.3 : na + 0.3) + 0.55 * Math.max(0, Math.sin(2 * a)) ** 3), sg = back ? -7 : 7;
    const base = back ? CU : FR[c.m], col = mixc(mixc([18, 20, 18], base, l), [255, 246, 226], Math.max(0, l - 0.9) * 1.6);
    // tebal
    poly(g, hexP(0.96).map((v) => T(v, -sg)), css(mixc(col, [20, 14, 10], 0.55)));
    const f = hexP(0.96).map((v) => T(v, sg)), gr = g.createLinearGradient(...f[3], ...f[0]); gr.addColorStop(0, css(mixc(col, [255, 250, 235], 0.16))); gr.addColorStop(1, css(mixc(col, [10, 16, 14], 0.16)));
    poly(g, f, gr, css(mixc(col, [255, 250, 235], 0.45)), 2);
    if (back) { poly(g, star(0.74).map((v) => T(v, sg)), css(mixc(col, [255, 236, 200], 0.42)), css(mixc(col, [60, 20, 0], 0.4)), 1.5); poly(g, star(0.36, 12, 0.72).map((v) => T(v, sg)), css(mixc(col, [60, 22, 6], 0.5))); }
    else { poly(g, hexP(0.72).map((v) => T(v, sg)), undefined, css(mixc(col, c.m === 1 ? rgb('#b98a52') : [230, 214, 176], 0.5)), 2.4); poly(g, star(0.38, 12, 0.7).map((v) => T(v, sg)), css(mixc(col, c.m === 1 ? rgb('#2f6b52') : [236, 220, 184], 0.62))); }
  }
};
export const M216HexFlipWall: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(100deg, #8d9a86 0%, #cfd2bf 40%, #ece8d8 72%, #dcd6c2 100%)'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, background: 'linear-gradient(116deg, rgba(255,250,232,0) 58%, rgba(255,250,232,0.55) 59%, rgba(255,250,232,0.55) 73%, rgba(255,250,232,0) 74%, rgba(255,250,232,0) 79%, rgba(255,250,232,0.45) 80%, rgba(255,250,232,0.45) 90%, rgba(255,250,232,0) 91%)'}} />
    <Cv draw={shadow} res={0.1} style={{opacity: 0.36}} /><Cv draw={draw} /><Grain o={0.12} />
  </AbsoluteFill>
);
