import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = useRef<HTMLCanvasElement>(null), d = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); draw(c, t);
  });
  return <canvas ref={ref} width={W * d} height={H * d} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

type T = {x: number; y: number; a: number; L: number; k: number; b: number; c: number};
const B3 = [{y: 200, am: 90, k: 1, ph: 0, c: 0, w: 130}, {y: 560, am: 110, k: 1, ph: 0.42, c: 1, w: 170}, {y: 900, am: 80, k: 1, ph: 0.8, c: 0, w: 150}, {y: 380, am: 70, k: 2, ph: 0.2, c: 1, w: 90}, {y: 760, am: 70, k: 2, ph: 0.65, c: 0, w: 100}];
const TS: T[] = rg(14, 5200, (r, i) => ({x: r(), y: (r() + r() - 1), a: (r() - 0.5) * 2.2, L: 0.7 + r() * 0.7, k: r(), b: [1, 0, 2, 3, 4][i % 5], c: r()}));
const PAL = [['#39424f', '#8f9bab', '#f6fbff'], ['#4a0610', '#c21a2c', '#ffc2b8']];
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#2a0509'); g.addColorStop(0.5, '#4d0a14'); g.addColorStop(1, '#180306'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.lineCap = 'butt';
  const f = (b: typeof B3[0], u: number) => b.y + b.am * Math.sin(TAU * (b.k * u - t * 1 + b.ph)) + 26 * Math.sin(TAU * (3 * u + 2 * t + b.ph));
  for (let q = 0; q < 5; q++) { const b = B3[q]; c.strokeStyle = 'rgba(10,1,3,.35)'; c.lineWidth = b.w * 1.3; c.beginPath(); for (let i = 0; i <= 48; i++) { const u = i / 48, y = f(b, u) + 30; if (i) c.lineTo(u * (W + 80) - 40, y); else c.moveTo(-40, y); } c.stroke();
    for (const s of TS) { if (s.b !== q) continue; const u = s.x, d = 0.004, y0 = f(b, u), sl = Math.atan2(f(b, u + d) - y0, d * (W + 80)), px = u * (W + 80) - 40, off = s.y * b.w * 0.3, a = sl + (s.y > 0 ? 1 : -1) * (0.9 + Math.abs(s.a) * 0.5) + 0.16 * wave(t, 2, s.k), L = b.w * 0.62 * s.L, gl = Math.max(0, Math.sin(TAU * (u * 3 + s.k * 1.0 - 2 * t))) ** 6 + 0.5 * Math.max(0, wave(t, 3, s.c)) ** 8, P = PAL[b.c], col = gl > 0.5 ? mix(P[1], P[2], Math.min(1, gl)) : mix(P[0], P[1], 0.35 + 0.65 * s.c + gl * 0.3); const x0 = px - Math.sin(sl) * off, yy = y0 + Math.cos(sl) * off; c.strokeStyle = col; c.lineWidth = 2.2 + s.c * 2.6; c.beginPath(); c.moveTo(x0, yy); c.quadraticCurveTo(x0 + Math.cos(a) * L * 0.6, yy + Math.sin(a) * L * 0.6, x0 + Math.cos(a + 0.35) * L, yy + Math.sin(a + 0.35) * L); c.stroke(); } }
  for (let i = 0; i < 90; i++) { const s = TS[i * 31], b = B3[s.b], u = s.x, k = Math.max(0, wave(t, 3, s.k)) ** 5; if (k < 0.08) continue; const x = u * (W + 80) - 40, y = f(b, u) + s.y * b.w * 0.6, R = 34 * k; c.fillStyle = `rgba(255,255,255,${k})`; c.beginPath(); for (let j = 0; j < 8; j++) { const q = j % 2 ? R * 0.08 : R; c.lineTo(x + Math.cos((j * Math.PI) / 4) * q, y + Math.sin((j * Math.PI) / 4) * q); } c.fill(); }
};
export const X0091TinselStream: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#2a0509'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
