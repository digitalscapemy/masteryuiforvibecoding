import React from 'react';
import {H, TAU, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
/** Kanvas 2D resolusi 4K, dilukis semula setiap frame. */
const Cv = ({draw}: A) => { const r = React.useRef<A>(null); React.useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); draw(g); }); return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };

const HL: A = (() => arr(30, (i: number) => { const y = 1 - (2 * (i + 0.5)) / 30, r = Math.sqrt(1 - y * y), a = i * 2.399963; return [Math.cos(a) * r, y, Math.sin(a) * r]; }))();
export const P0383HalftoneSphere = () => {
  const t = useT();
  return <Cv draw={(g: A) => { g.fillStyle = '#0f1f44'; g.fillRect(0, 0, W, H); const CX = 1260, CY = 540, R0 = 450, st = 19, ca = Math.cos(t * TAU), sa = Math.sin(t * TAU), lx = -0.55 + 0.25 * Math.sin(TAU * t), ly = -0.6, lz = 0.58; const hp = HL.map(([x, y, z]: A) => { const X = x * ca + z * sa, Z = -x * sa + z * ca, c = Math.cos(0.4), s = Math.sin(0.4); return [X * c - y * s, X * s + y * c, Z]; }).filter((p: A) => p[2] > -0.25); const an = 0.42, cA = Math.cos(an), sA = Math.sin(an);
      for (let j = -62; j <= 62; j++) for (let i = -90; i <= 90; i++) { const u = i * st, v = j * st, x = CX + u * cA - v * sA, y = CY + u * sA + v * cA; if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue; const nx = (x - CX) / R0, ny = (y - CY) / R0, d = nx * nx + ny * ny; if (d < 1) { const nz = Math.sqrt(1 - d); let b = 0.16 + 0.95 * Math.max(0, nx * lx + ny * ly + nz * lz), ho = 1; for (const h of hp) { const q = nx * h[0] + ny * h[1] + nz * h[2]; if (q > 0.972) { ho = cl((0.985 - q) / 0.013); break; } } b *= 0.06 + 0.94 * ho; const r = st * 0.72 * Math.sqrt(cl(b)); g.fillStyle = b > 0.92 ? '#ffd9a0' : '#ff7a2a'; if (r > 0.6) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); } } else { const sh = Math.exp(-(((x - CX - 120) / 520) ** 2 + ((y - CY - 470) / 60) ** 2)), w = 0.16 + 0.1 * Math.sin(TAU * (Math.sqrt(d) * 1.1 - t * 2)) + cl((x - 500) / 1400) * 0.1, r = st * 0.5 * Math.max(0.1, w - sh * 0.3); g.fillStyle = '#2f4f94'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); } } }} />;
};
