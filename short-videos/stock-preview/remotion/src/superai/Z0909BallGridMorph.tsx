// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
/** Putar y (a) kemudian x (b). */
const R3 = (p: number[], a: number, b: number) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = p[2] * Math.cos(a) - p[0] * Math.sin(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const N = 512, B = 46, CB = rg(N, (i) => [i % 8 - 3.5, Math.floor(i / 8) % 8 - 3.5, Math.floor(i / 64) - 3.5].map((v) => v * B)), TO = rg(N, (i) => { const a = Math.floor(i / 8) / 64 * TAU, b = (i % 8) / 8 * TAU + Math.floor(i / 8) * 0.3927, q = 330 + 62 * Math.cos(b); return [q * Math.cos(a), 62 * Math.sin(b), q * Math.sin(a)]; }), SP = rg(N, (i) => { const y = 1 - 2 * (i + 0.5) / N, q = Math.sqrt(1 - y * y), a = i * 2.39996; return [255 * q * Math.cos(a), 255 * y, 255 * q * Math.sin(a)]; }), SH = [CB, TO, SP], DL = rg(N, (i) => hs(i, 3));
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lgr(c, 0, 0, 0, H, [[0, '#dfe8f3'], [0.62, '#b9c8db'], [0.63, '#9fb1c8'], [1, '#7d90aa']]); c.fillRect(0, 0, W, H); const u = fr(t + 0.1) * 3, k = Math.floor(u), f = u - k, A = SH[k], D = SH[(k + 1) % 3], a = TAU * t, O = [];
  for (let i = 0; i < N; i++) { const e = ss(0.28 + 0.34 * DL[i], 0.66 + 0.34 * DL[i], f), h = Math.sin(Math.PI * e), p = [0, 1, 2].map((q) => lp(A[i][q], D[i][q], e)), l = Math.hypot(...p) || 1, o = 1 + 0.42 * h; const q = R3([p[0] * o, p[1] * o - 26 * h, p[2] * o], a + h * 0.6, -0.42), g = 1500 / (1500 - q[2]); O.push([q[2], 960 + q[0] * g, 520 + q[1] * g, 22.4 * g]); }
  c.fillStyle = 'rgba(30,48,80,.03)'; for (const o of O) { c.beginPath(); c.ellipse(o[1] + 20, 930 + (o[0]) * 0.18, 44, 11, 0, 0, TAU); c.fill(); }
  O.sort((m, n) => m[0] - n[0]); for (const [z, x, y, q] of O) { const d = cl(0.5 + z / 760); c.fillStyle = rgr(c, x, y, 0, q, [[0, mix('#c3d2e6', '#ffffff', d)], [0.3, mix('#7f93ae', '#c9d6e6', d)], [0.58, mix('#33445c', '#54687f', d)], [0.72, mix('#4b5f7a', '#8ea3bd', d)], [1, mix('#1b2738', '#2b3b52', d)]], x - q * 0.34, y - q * 0.42); c.beginPath(); c.arc(x, y, q, 0, TAU); c.fill(); c.fillStyle = `rgba(120,190,255,${0.35 * d})`; c.beginPath(); c.ellipse(x + q * 0.22, y + q * 0.55, q * 0.46, q * 0.2, -0.3, 0, TAU); c.fill(); }
};

/** bola keluli bermagnet menyusun semula dari kubus ke gelang: bola bergerak serentak. */
export const Z0909BallGridMorph: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
