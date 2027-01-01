// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const n0 = 24, q = Math.pow(3.2, -1 / n0), CX = 960, CY = 540;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = '#3a3330'; c.fillRect(0, 0, W, H); const tt = 24 * t, g = TAU / n0;
  const P = (r, a) => pol(CX, CY, r, a);
  for (let k = -6; k < 96; k++) { const s = 1500 * Math.pow(q, k - tt), a = k * g, s1 = s * q; if (s < 7) break; if (k - tt < -7) continue;
    const dp = cl((k - tt) / 88), L = 0.5 + 0.5 * Math.cos(a + 0.9), fog = ss(0.25, 1, dp);
    // dinding menegak anak tangga
    pth(c, [P(s * 1.02, a), P(s * 0.52, a), P(s1 * 0.5, a + 0.02), P(s1 * 1.0, a + 0.02)]); c.fillStyle = mix('#1d1715', '#d98a32', fog); c.fill();
    c.beginPath(); c.arc(CX, CY, s * 1.03, a, a + g * 1.08); c.arc(CX, CY, s * 0.5, a + g * 1.08, a, true); c.closePath();
    c.fillStyle = rgr(c, CX, CY, s * 0.5, s * 1.03, [[0, mix(mix('#8d7c6c', '#efe2cf', L), '#ffcf7a', fog)], [1, mix(mix('#4f4640', '#c9bba8', L), '#f0a53e', fog)]]); c.fill();
    c.strokeStyle = mix(mix('#f6ecdc', '#fffaf0', L), '#fff0c0', fog); c.lineWidth = Math.max(0.6, s * 0.008); pth(c, [P(s * 0.5, a + 0.004), P(s * 1.03, a + 0.004)], false); c.stroke();
    c.fillStyle = `rgba(20,12,8,${0.34 * (1 - fog)})`; pth(c, [P(s * 1.03, a + g * 0.72), P(s * 0.5, a + g * 0.72), P(s * 0.5, a + g * 1.08), P(s * 1.03, a + g * 1.08)]); c.fill();
    // dinding luar
    c.beginPath(); c.arc(CX, CY, s * 1.22, a, a + g * 1.06); c.arc(CX, CY, s * 1.03, a + g * 1.06, a, true); c.closePath(); c.fillStyle = mix(mix('#2b2422', '#8f7f70', L), '#c9772a', fog); c.fill();
    // jeriji dan pemegang
    const p0 = P(s * 0.52, a + g * 0.5), p1 = P(s * 0.4, a + g * 0.5); c.strokeStyle = mix('#2a1d12', '#8a4d12', fog); c.lineWidth = Math.max(0.7, s * 0.012); pth(c, [p0, p1], false); c.stroke();
    c.beginPath(); for (let j = 0; j <= 6; j++) { const aa = a + g * (j / 6) * 1.15, rr = 1500 * Math.pow(q, k + j / 6 * 1.15 - tt) * 0.4, p = P(rr, aa); j ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.lineWidth = Math.max(1.4, s * 0.036); c.lineCap = 'round'; c.strokeStyle = mix('#3c2413', '#9a5414', fog); c.stroke(); c.lineWidth *= 0.45; c.strokeStyle = mix('#c08a4a', '#ffdf9a', Math.max(fog, L * 0.8)); c.stroke(); }
  glow(c, CX, CY, 330 + 20 * Math.sin(TAU * t * 2), '255,206,120', 0.95);
  c.fillStyle = rgr(c, CX, CY, 480, 1150, [[0, 'rgba(18,10,8,0)'], [1, 'rgba(18,10,8,.72)']]); c.fillRect(0, 0, W, H);
};

/** lubang tangga pusar dilihat dari atas: pusaran turun tanpa henti. */
export const Z0821SpiralStairwell: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
