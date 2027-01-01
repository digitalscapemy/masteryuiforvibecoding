// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
/** Putar y (a) kemudian x (b). */
const R3 = (p: number[], a: number, b: number) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = p[2] * Math.cos(a) - p[0] * Math.sin(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const BASE = rg(5, (k) => rg([10, 16, 22, 16, 10][k], (i) => [Math.PI * (k + 1) / 6, i / [10, 16, 22, 16, 10][k], k])).flat();
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = rgr(c, 960, 540, 50, 1100, [[0, '#191338'], [1, '#04030c']]); c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
  const al = 0.5 + 0.34 * Math.sin(TAU * t), ca = Math.cos(al), sa = Math.sin(al);
  const fib = (th, ph) => rg(97, (j) => { const x = TAU * j / 96, A = Math.cos(th / 2), B = Math.sin(th / 2), p = [A * Math.cos(x + ph), A * Math.sin(x + ph), B * Math.cos(x), B * Math.sin(x)], y = p[1] * ca - p[3] * sa, w = p[1] * sa + p[3] * ca, d = 1 / (1.16 - w), q = R3([p[0] * d, p[2] * d, y * d], 0.5, 0.95); return [960 + q[0] * 190, 540 + q[1] * 190, q[2], d]; });
  for (const [th, u, k] of BASE) { const P = fib(th, TAU * (u + t * (k % 2 ? -1 : 1) * 1) ), h = (u + k * 0.13) % 1, col = [0, 1, 2].map((i) => Math.round(150 + 105 * Math.cos(TAU * (h + [0, 0.35, 0.67][i])))); 
    for (const [w, a] of [[9, 0.07], [2.4, 0.55]]) { c.lineWidth = w; for (let s = 0; s < 96; s += 8) { const z = P[s + 4][2], f = cl(0.55 + z * 0.16, 0.16, 1); c.strokeStyle = `rgba(${col.join(',')},${a * f})`; pth(c, P.slice(s, s + 9), false); c.stroke(); } }
    const j = Math.floor(fr(t * 2 + u * 3) * 96), e = P[j]; glow(c, e[0], e[1], 20, col.join(','), 0.8); }
};

/** gentian Hopf bulatan berkait pada torus: berputar empat dimensi. */
export const Z0831HopfFibers: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
