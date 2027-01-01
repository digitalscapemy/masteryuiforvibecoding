import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${Math.max(0, a).toFixed(3)})`;

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = '#fff7ef'; c.fillRect(0, 0, W, H); const N = 12, cx = 960, cy = 540, R = 1180, A = (r: number, k: number) => (k * TAU) / N + 1.5 * Math.log(1 + r / 150) + 0.2 * Math.sin(TAU * t) * Math.sin(r / 300) + (t * TAU * 2) / N;
  for (let i = 0; i < N; i++) { const band = (a: number, b: number, f: string | CanvasGradient) => { c.beginPath(); for (let r = 0; r <= R; r += 20) { const q = A(r, i + a); r ? c.lineTo(cx + Math.cos(q) * r, cy + Math.sin(q) * r) : c.moveTo(cx, cy); } for (let r = R; r >= 0; r -= 20) { const q = A(r, i + b); c.lineTo(cx + Math.cos(q) * r, cy + Math.sin(q) * r); } c.closePath(); c.fillStyle = f; c.fill(); }; const g = (a: string, b: string, d: string) => rad(c, cx, cy, R, [[0, a], [0.45, b], [1, d]]);
    band(0, 0.5, g('#ff5a66', '#e0222f', '#8f0d1e')); band(0.03, 0.1, 'rgba(255,255,255,0.28)'); band(0.4, 0.5, 'rgba(90,0,15,0.28)'); band(0.5, 0.58, 'rgba(160,90,90,0.22)'); band(0.72, 0.76, '#2f8f66'); band(0.9, 1, 'rgba(160,90,90,0.12)'); }
  const s = 0.5 + 0.5 * wave(t, 2); dot(c, cx, cy, 330, rad(c, cx, cy, 330, [[0, 'rgba(40,0,10,0.5)'], [0.84, 'rgba(40,0,10,0.4)'], [1, 'rgba(40,0,10,0)']])); dot(c, cx, cy, 262, rad(c, cx - 70, cy - 80, 420, [[0, '#ffffff'], [0.6, '#fff3ea'], [1, '#e9c9c2']])); c.strokeStyle = '#e0222f'; c.lineWidth = 9; c.beginPath(); c.arc(cx, cy, 236, 0, TAU); c.stroke(); c.strokeStyle = '#2f8f66'; c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, 222, 0, TAU); c.stroke();
  for (let i = 0; i < 36; i++) { const a = (i / 36) * TAU - (t * TAU * 3) / 36; dot(c, cx + Math.cos(a) * 250, cy + Math.sin(a) * 250, 4, i % 3 ? '#e0222f' : '#2f8f66'); }
  c.save(); c.translate(cx, cy); c.rotate(-0.6); c.scale(1, 0.42); dot(c, 0, -1350, 820, rad(c, 0, -1350, 820, [[0, `rgba(255,255,255,${0.35 + 0.12 * s})`], [1, 'rgba(255,255,255,0)']])); c.restore(); c.fillStyle = rad(c, cx, cy, 1180, [[0.5, 'rgba(50,0,10,0)'], [1, 'rgba(50,0,10,0.5)']]); c.fillRect(0, 0, W, H);
};
export const X0456PeppermintSpiral: React.FC = () => <Cv d={draw} />;
