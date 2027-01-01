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
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const GA = Math.PI * (3 - Math.sqrt(5)), M = 89, RES = M * GA - Math.round(M * GA / TAU) * TAU;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = rgr(c, 960, 540, 60, 1150, [[0, '#fff3e6'], [0.55, '#ffe2cf'], [1, '#f6c9b6']]); c.fillRect(0, 0, W, H); 
  for (let n = 760; n > -M; n--) { const k = n + M * t; if (k < 0 || k > 700) continue; const R = 19.4 * Math.sqrt(k), A = n * GA + RES * t, p = pol(960, 540, R, A), g = R / 520, e = ss(0, 0.16, g) * (1 - ss(0.93, 1, k / 700)), pu = 0.5 + 0.5 * Math.sin(TAU * (2 * t - g * 2.2)), z = (6 + 11.5 * Math.sqrt(g)) * e * (0.72 + 0.42 * pu);
    const col = mix(mix('#ffb59a', '#f2604f', pu), mix('#2c2a78', '#6a4fc0', pu), ss(0.28, 0.9, g + 0.1 * Math.sin(8 * A + TAU * t)));
    c.fillStyle = 'rgba(90,30,50,.16)'; c.beginPath(); c.arc(p[0] + 4, p[1] + 7, z, 0, TAU); c.fill(); c.fillStyle = col; c.beginPath(); c.arc(p[0], p[1], z, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.arc(p[0] - z * 0.3, p[1] - z * 0.32, z * 0.26, 0, TAU); c.fill(); }
};

/** titik filotaksis mengalir keluar sudut emas: titik lahir di pusat dan membesar. */
export const Z0826PhyllotaxisBloom: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
