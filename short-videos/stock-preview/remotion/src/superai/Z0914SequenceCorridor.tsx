// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = '#0b0718'; c.fillRect(0, 0, W, H); const N = 17, F = 520, HY = 560, pz = (z) => F / (120 + z * 92), A = (z, w, h) => { const k = pz(z), P = []; P.push([960 - w * k, HY + 210 * k]); for (let i = 0; i <= 24; i++) { const a = Math.PI + i / 24 * Math.PI; P.push([960 + w * k * Math.cos(a), HY + (-h + 190 * Math.sin(a)) * k]); } P.push([960 + w * k, HY + 210 * k]); return P; };
  const lit = (i) => { const u = fr(t * 3 - i / N * 1.0); return 0.26 + 0.74 * Math.pow(Math.max(0, 1 - u * 1.5), 1.5) * ss(0, 0.05, u); }, mixc = (i, l) => { const q = i / N; return [lp(150, 70, q) + 90 * l, lp(60, 190, q) + 50 * l, 255]; };
  for (let i = N - 1; i >= 0; i--) { const l = lit(i), C = mixc(i, l), o = A(i, 360, 130), n = A(i + 1, 360, 130), k = pz(i), sh = (v) => `rgb(${C.map((q) => Math.round(q * v)).join(',')})`;
    for (let j = 0; j < o.length - 1; j++) { const a = (j / (o.length - 2)) * Math.PI, d = 0.07 + 0.24 * l * (0.6 + 0.4 * Math.sin(a)); pth(c, [o[j], o[j + 1], n[j + 1], n[j]]); c.fillStyle = sh(d); c.fill(); c.strokeStyle = sh(d); c.lineWidth = 1; c.stroke(); }
    const f0 = [960 - 360 * k, HY + 210 * k], f1 = [960 + 360 * k, HY + 210 * k], k2 = pz(i + 1), g0 = [960 - 360 * k2, HY + 210 * k2], g1 = [960 + 360 * k2, HY + 210 * k2]; pth(c, [f0, f1, g1, g0]); c.fillStyle = lgr(c, f0[0], 0, f1[0], 0, [[0, sh(0.1 + 0.34 * l)], [0.5, sh(0.05 + 0.13 * l)], [1, sh(0.1 + 0.34 * l)]]); c.fill(); c.strokeStyle = `rgba(190,170,255,${0.12 + 0.25 * l})`; c.lineWidth = 2; c.stroke();
    // gerbang
    const ot = A(i, 360, 130), inn = A(i, 300, 110); c.beginPath(); ot.forEach((p, j) => (j ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); inn.slice().reverse().forEach((p) => c.lineTo(p[0], p[1])); c.closePath(); c.fillStyle = sh(0.14 + 0.2 * l); c.fill(); c.lineJoin = c.lineCap = 'round'; for (const [w, a] of [[40, 0.1], [20, 0.2], [8, 0.95]]) { c.strokeStyle = `rgba(${Math.round(Math.min(255, C[0] + (w < 10 ? 60 * l : 0)))},${Math.round(Math.min(255, C[1] + (w < 10 ? 60 * l : 0)))},255,${a * (0.12 + 0.88 * l)})`; c.lineWidth = w * k * 0.62; pth(c, inn, false); c.stroke(); } if (l > 0.4) { c.strokeStyle = `rgba(255,255,255,${(l - 0.4) * 1.2})`; c.lineWidth = 3 * k * 0.6; c.stroke(); }
    c.fillStyle = `rgba(${Math.round(C[0])},${Math.round(C[1])},255,${0.35 * l})`; c.beginPath(); c.ellipse(960, HY + 210 * k, 120 * k, 9 * k, 0, 0, TAU); c.fill(); }
  glow(c, 960, HY - 8, 220, '170,235,255', 0.55 + 0.35 * lit(N - 1)); c.fillStyle = rgr(c, 960, 540, 420, 1180, [[0, 'rgba(5,3,14,0)'], [1, 'rgba(5,3,14,.7)']]); c.fillRect(0, 0, W, H);
};

/** lorong gerbang menyala berturutan: cahaya merambat ke hujung. */
export const Z0914SequenceCorridor: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
