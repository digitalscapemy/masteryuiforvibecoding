// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const PK = rg(30, (k) => ({a: k * 2.39996, R: 0.13 + 0.033 * k, w: 0.95 - 0.012 * k})), LC = (P, x, y) => { const c = Math.cos(P.a), s = Math.sin(P.a), f = x * c + y * s, g = -x * s + y * c, u = g / (P.R * P.w), e = 1 - 0.42 * u * u + 0.05 * Math.cos(u * 5); return [f / (P.R * e), u]; };
const PS = (() => { const r = mulberry32(12), O = []; PK.forEach((P, k) => { const n = Math.round(260 + 520 * P.R * P.R * 1.3); for (let i = 0; i < n; i++) { const u = r() * 2 - 1, v = 1 - Math.pow(r(), 2.1) * 0.8, e = 1 - 0.42 * u * u + 0.05 * Math.cos(u * 5), f = P.R * e * v, g = u * P.R * P.w * (0.35 + 0.65 * v), x = f * Math.cos(P.a) - g * Math.sin(P.a), y = f * Math.sin(P.a) + g * Math.cos(P.a); let hid = false; for (let q = 0; q < k; q++) { const [b, c] = LC(PK[q], x, y); if (b > 0.1 && b < 0.96 && Math.abs(c) < 0.97) { hid = true; break; } } if (!hid) O.push([x, y, v, k / 29, r(), r()]); } }); return O; })();
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = rgr(c, 1240, 500, 40, 1250, [[0, '#3a0a26'], [0.5, '#16040f'], [1, '#050104']]); c.fillRect(0, 0, W, H); const X = 1240, Y = 490, S = 430, a = TAU * t;
  // tangkai dan daun partikel
  for (let i = 0; i < 900; i++) { const u = hs(i, 41), lf = i % 3, yy = 190 + u * 480, cx = X + 26 * Math.sin(u * 3); let x = cx + (hs(i, 42) - 0.5) * 16, y = Y + yy; if (lf) { const s = lf === 1 ? 1 : -1, k = hs(i, 43), w = Math.sin(Math.PI * k) * (hs(i, 44) - 0.5) * 88, by = lf === 1 ? 430 : 540; x = X + 24 + s * k * 210; y = Y + by - k * 96 + w; } c.fillStyle = `rgba(${90 + 70 * hs(i, 45)},${190 + 50 * hs(i, 46)},${130},${0.3 + 0.3 * Math.sin(TAU * (t * (1 + i % 2) + hs(i, 47)))})`; c.fillRect(x, y, 2.6, 2.6); }
  glow(c, X, Y - 20, 520, '255,40,100', 0.42); for (let i = 0; i < PS.length; i++) { const [x0, y0, v, k, h, q] = PS[i], op = 1 + 0.05 * Math.sin(TAU * (t - k * 0.4)), ca = Math.cos(a), sa = Math.sin(a); let x = (x0 * ca - y0 * sa) * op, y = (x0 * sa + y0 * ca) * op, al = 1; if (h > 0.95) { const u = fr(t * 2 + q), e = u * u; x *= 1 + 0.9 * e; y = y * (1 + 0.9 * e) - 0.35 * e; al = 1 - u; } const L = cl(0.52 - 0.34 * (x * 0.55 + y * 0.8) + 0.1 * Math.sin(TAU * (2 * t + q))), ed = ss(0.72, 1, v), b = (0.16 + 0.84 * ed) * (0.45 + 0.75 * L); c.fillStyle = `rgba(${Math.round(120 + 135 * b)},${Math.round(8 + 170 * ed * b * b)},${Math.round(44 + 120 * b * (0.5 + 0.5 * k))},${(0.42 + 0.58 * ed) * al})`; const s = 2 + 2.6 * ed * (0.5 + q); c.fillRect(X + x * S * 0.86 - s / 2, Y - 60 + y * S * 0.72 - s / 2, s, s); }
  for (let i = 0; i < 60; i++) { const k = fr(t + hs(i, 51)); c.fillStyle = `rgba(255,120,170,${0.5 * Math.sin(Math.PI * k)})`; c.beginPath(); c.arc(hs(i, 52) * W + 60 * k, hs(i, 53) * H - 120 * k, 1 + 2 * hs(i, 54), 0, TAU); c.fill(); }
};

/** bunga ros daripada partikel: kelopak berpusar, zarah terlepas. */
export const Z0904ParticleRose: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
