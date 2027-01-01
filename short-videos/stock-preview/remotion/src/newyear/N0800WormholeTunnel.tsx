import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), s = Math.max(1, useVideoConfig().width / W) * 2;
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(s, 0, 0, s, 0, 0); c.clearRect(0, 0, W, H); draw(c); });
  return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const r = mulberry32(800);
const ST = Array.from({length: 1500}, () => ({a: r() * 6.28, z: r(), R: 0.86 + r() * 0.4, p: r(), s: 1 + r() * 2.2}));
/** Terowong lubang cacing: cincin bintang menghampiri menuju cahaya jauh. */
export const N0800WormholeTunnel: React.FC = () => {
  const t = useT();
  const draw = (c: CanvasRenderingContext2D) => { c.fillStyle = '#050214'; c.fillRect(0, 0, W, H); const P = (z: number) => { const d = 1 - z, k = d * d; return [960 + Math.sin(TAU * t + d * 3) * 58 * k, 540 + Math.cos(TAU * t + d * 2.4) * 36 * k]; }; const N = 34; c.lineCap = 'round';
    for (let i = N - 1; i >= 0; i--) { const z = 1 - md(i / N + t * 4 / 1 * (1 / 1) * (N / N) * 0.5 * 2 / 2 * 1, 1); const q = 1 - z, sc = 34 / (0.03 + z * 1.1), [x, y] = P(q > 0.999 ? 0.999 : q), al = Math.min(1, z * 6) * Math.min(1, q * 2.4 + 0.08); const h = 0.5 + 0.5 * Math.sin(TAU * (i / N * 3)); const m = Math.round; c.strokeStyle = `rgba(${m(60 + h * 190)},${m(120 - h * 60)},255,${al * 0.16})`; c.lineWidth = sc * 0.3; const seg = 40; const pth = () => { c.beginPath(); for (let k = 0; k <= seg; k++) { const a = (k / seg) * TAU, rr = sc * (1 + 0.05 * Math.sin(a * 5 + TAU * t * 2 + i * 0.37)) * 1.05; const X = x + Math.cos(a) * rr * 1.15, Y = y + Math.sin(a) * rr; k ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke(); }; pth(); c.strokeStyle = `rgba(${m(110 + h * 145)},${m(190 - h * 70)},255,${al * 0.75})`; c.lineWidth = Math.max(1.2, sc * 0.018); pth(); }
    ST.forEach((o) => { const q = md(o.z + t * 2), z = 1 - q, q2 = Math.max(0, q - 0.022), sc = 34 / (0.03 + z * 1.1), s2 = 34 / (0.03 + (1 - q2) * 1.1), [x, y] = P(q), [x2, y2] = P(q2), a = o.a + TAU * t * 0 + q * 0.9, a2 = o.a + q2 * 0.9; const X = x + Math.cos(a) * sc * o.R * 1.15, Y = y + Math.sin(a) * sc * o.R; if (X < -300 || X > W + 300 || Y < -300 || Y > H + 300) return; const al = Math.min(1, q * 3) * Math.min(1, z * 8 + 0.1); c.strokeStyle = o.p < 0.45 ? `rgba(150,225,255,${al})` : o.p < 0.8 ? `rgba(255,140,240,${al})` : `rgba(255,255,255,${al})`; c.lineWidth = Math.min(9, o.s * (0.5 + sc * 0.007)); c.beginPath(); c.moveTo(x2 + Math.cos(a2) * s2 * o.R * 1.15, y2 + Math.sin(a2) * s2 * o.R); c.lineTo(X, Y); c.stroke(); });
    const [x, y] = P(0), b = 1 + 0.08 * Math.sin(TAU * t * 3), g = c.createRadialGradient(x, y, 0, x, y, 330 * b); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.08, 'rgba(235,245,255,0.95)'); g.addColorStop(0.25, 'rgba(150,190,255,0.45)'); g.addColorStop(0.6, 'rgba(190,90,255,0.14)'); g.addColorStop(1, 'rgba(120,60,255,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); };
  return (
    <AbsoluteFill style={{background: '#06031a'}}>
<Cv draw={draw} />
    </AbsoluteFill>
  );
};
