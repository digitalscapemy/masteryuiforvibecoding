// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Putar y (a) kemudian x (b). */
const R3 = (p: number[], a: number, b: number) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = p[2] * Math.cos(a) - p[0] * Math.sin(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const M = 19, PT = (() => { const O = []; for (let i = 0; i < M; i++) for (let j = 0; j < M; j++) for (let k = 0; k < M; k++) if (i % (M - 1) === 0 || j % (M - 1) === 0 || k % (M - 1) === 0 || (i * 7 + j * 3 + k * 5) % 9 === 0) { const n = O.length, a = hs(n, 1) * TAU, q = Math.sqrt(hs(n, 2)); O.push([(i / (M - 1) - 0.5) * 420, j / (M - 1) * 420, (k / (M - 1) - 0.5) * 420, a, q, hs(n, 3), hs(n, 4)]); } return O; })();
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lgr(c, 0, 0, 0, H, [[0, '#0d0a0e'], [0.6, '#1a1014'], [1, '#090607']]); c.fillRect(0, 0, W, H); const X = 1230, Y = 800, u = fr(t + 0.3), dn = ss(0.1, 0.5, u) - ss(0.62, 0.98, u), a = 0.55 + 0.25 * Math.sin(TAU * t), pj = (x, y, z) => { const q = R3([x, -y, z], a, 0.42), f = 1900 / (1900 - q[2]); return [X + q[0] * f, Y + q[1] * f, q[2], f]; };
  c.save(); c.translate(X, Y + 20); c.scale(1, 0.36); glow(c, 0, 0, 660, '255,120,40', 0.3 + 0.3 * dn); c.restore(); const D = [];
  for (const [x, y, z, b, q, h, g] of PT) { const hy = y / 420, dl = 0.35 * (1 - hy) + 0.1 * h, m = ss(dl * 0.9, 0.55 + dl, dn), fall = Math.pow(m, 1.6), R = 430 * q * (1 + 0.05 * Math.sin(b * 3 + TAU * t)), px = R * Math.cos(b), pz = R * Math.sin(b), py = 5 + 14 * (1 - q) + 6 * Math.sin(q * 16 - TAU * 3 * t), sg = Math.sin(Math.PI * m), xx = lp(x, px, ss(0.35, 1, m)) * (1 + 0.1 * sg * (1 - hy)), zz = lp(z, pz, ss(0.35, 1, m)) * (1 + 0.1 * sg * (1 - hy)), yy = lp(y, py, fall) + 6 * sg * Math.sin(h * 30 + TAU * 2 * t); D.push([...pj(xx, yy, zz), m, h, hy]); }
  c.fillStyle = 'rgba(0,0,0,.25)'; D.sort((m, n) => m[2] - n[2]); for (const [x, y, z, f, m, h, hy] of D) { const d = cl(0.55 + z / 700), s = (3.2 + 2.2 * d) * f, w = m * (0.5 + 0.5 * h); c.fillStyle = `rgba(255,${Math.round(lp(90 + 120 * d * (0.5 + 0.5 * hy), 150 + 90 * h, w))},${Math.round(lp(20 + 110 * d * hy, 70 + 120 * h * h, w))},${0.28 + 0.68 * d})`; c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); }
  for (let i = 0; i < 40; i++) { const k = fr(t * 2 + hs(i, 11)), q = hs(i, 12) * TAU, R = 430 * hs(i, 13), p = pj(R * Math.cos(q), 20 + 330 * k, R * Math.sin(q)); c.fillStyle = `rgba(255,190,110,${0.75 * Math.sin(Math.PI * k) * dn})`; c.beginPath(); c.arc(p[0], p[1], 2.4, 0, TAU); c.fill(); }
};

/** kubus partikel melebur menjadi lopak dan terbentuk semula: zarah jatuh dan naik. */
export const Z0939MeltingCube: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
