import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas: butir baja mengalir condong, tiga lapisan kedalaman, setiap bola berputar (bintik bergerak). */
const r = mulberry32(81), C = [['#dcecff', '#3f86dc', '#123f86'], ['#ffffff', '#e9e6de', '#98928a'], ['#ffd6cc', '#d8452f', '#7a180f'], ['#ffffff', '#f2eee4', '#a8a094'], ['#d6f2ee', '#4fb3b0', '#17605f']];
const LY = [[30, 1, 0.55], [44, 2, 0.8], [62, 2, 1]].map(([s, k, l]) => { const nx = Math.ceil(2400 / (s * 1.82)), ny = Math.ceil(1400 / (s * 1.6)); const px = 2400 / nx; return {s, k, l, nx, px, b: R(nx * ny, (n) => ({i: n % nx, j: Math.floor(n / nx), dx: (r() - 0.5) * s * 0.5, dy: (r() - 0.5) * s * 0.5, c: Math.floor(r() * 5), q: 0.86 + r() * 0.24, a: r() * TAU, sp: R(4, () => [r() * TAU, (r() - 0.5) * 1.6]), on: l < 1 || r() > 0.42}))}; });
export const G0681FertilizerPrills: React.FC = () => {
  const t = useT();
  return <Cv d={(c) => {
    c.fillStyle = '#20304a'; c.fillRect(0, 0, W, H); c.save(); c.translate(960, 540); c.rotate(-0.2); c.translate(-1200, -700);
    for (const L of LY) for (const b of L.b) { if (!b.on) continue; const sh = Math.round((L.k * 2400) / 2400) * 2400 * t, x = fr(((b.i + (b.j % 2) * 0.5) * L.px + b.dx + sh * (L.l === 1 ? 1 : 1)) / 2400) * 2400, wob = 7 * wave(t, 3, b.i / 9 + b.j * 0.17), y = b.j * L.s * 1.6 + b.dy + wob + 26 * Math.sin((x / 2400) * TAU * 2 + b.j * 0.06), s = L.s * b.q; if (x < -80 || x > 2480) continue;
      c.fillStyle = 'rgba(8,14,30,.4)'; c.beginPath(); c.arc(x + s * 0.16, y + s * 0.24, s * 1.03, 0, TAU); c.fill(); const k = C[b.c], g = c.createRadialGradient(x - s * 0.34, y - s * 0.38, s * 0.06, x, y, s); g.addColorStop(0, k[0]); g.addColorStop(0.5, k[1]); g.addColorStop(1, k[2]); c.fillStyle = g; c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill();
      // bintik tekstur berputar
      const ro = TAU * (L.k * 6) * t + b.a; for (const p of b.sp) { const th = p[0] + ro, z = Math.sin(th); if (z < 0.05) continue; const X = x + Math.cos(th) * s * 0.84 * Math.cos(p[1] * 0.7), Y = y + Math.sin(p[1]) * s * 0.7; c.fillStyle = b.c === 1 || b.c === 3 ? `rgba(110,100,90,${0.34 * z})` : `rgba(255,255,255,${0.34 * z})`; c.beginPath(); c.ellipse(X, Y, s * 0.12 * (0.3 + z * 0.7), s * 0.1, 0, 0, TAU); c.fill(); }
      c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(x - s * 0.38, y - s * 0.44, s * 0.2, s * 0.12, -0.7, 0, TAU); c.fill(); if (L.l < 1) { c.fillStyle = `rgba(20,30,54,${(1 - L.l) * 0.85})`; c.beginPath(); c.arc(x, y, s + 0.5, 0, TAU); c.fill(); } }
    c.restore();
  }} />;
};
