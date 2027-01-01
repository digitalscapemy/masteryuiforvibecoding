import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), s = Math.max(1, useVideoConfig().width / W) * 2;
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(s, 0, 0, s, 0, 0); c.clearRect(0, 0, W, H); draw(c); });
  return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const r = mulberry32(768);
const gs = () => Math.sqrt(-2 * Math.log(1 - r() * 0.999)) * Math.cos(TAU * r());
const LB = (n: number, k: number) => { const v = [[[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], [[0.7, 0.7, 0], [-0.7, 0.7, 0], [0.7, -0.7, 0], [-0.7, -0.7, 0]], [[0, 1, 0], [0, -1, 0]], [[0.58, 0.58, 0.58], [-0.58, -0.58, 0.58], [-0.58, 0.58, -0.58], [0.58, -0.58, -0.58]]][n]; return v[k % v.length]; };
const PTS = Array.from({length: 1700}, (_, i) => { const q = [0, 1, 2, 3].map((n) => { if (n === 2 && i % 3 === 0) { const a = r() * TAU, R = 190 + gs() * 24; return [Math.cos(a) * R, gs() * 20, Math.sin(a) * R]; } const u = LB(n, i), l = 60 + Math.abs(r()) * 290, w = 74 * Math.sin(Math.PI * Math.min(1, (l - 40) / 330)); return [u[0] * l + gs() * w * 0.62, u[1] * l + gs() * w * 0.62, u[2] * l + gs() * w * 0.62]; }); return {q, p: r(), s: 1.6 + r() * 3.2, g: i % 2}; });
/** Lobus orbital elektron bertukar bentuk mengelilingi nukleus, awan zarah. */
export const N0768OrbitalClouds: React.FC = () => {
  const t = useT();
  const draw = (c: CanvasRenderingContext2D) => { const g = c.createRadialGradient(960, 540, 30, 960, 540, 1100); g.addColorStop(0, '#3a1f7a'); g.addColorStop(0.5, '#170d3c'); g.addColorStop(1, '#080418'); c.fillStyle = g; c.fillRect(0, 0, W, H); for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(220,200,255,${0.2 + 0.15 * Math.sin(TAU * (t * 2 + i * 0.3))})`; c.beginPath(); c.arc((i * 397) % W, (i * 241) % H, 1.5 + (i % 3), 0, TAU); c.fill(); }
    const ph = md(t) * 4, n = Math.floor(ph), k = ss(0.45, 1, ph - n), a = TAU * t, ca = Math.cos(a), sa = Math.sin(a), tl = 0.42, ct = Math.cos(tl), st = Math.sin(tl);
    const L = PTS.map((o) => { const A = o.q[n], B = o.q[(n + 1) % 4], e = Math.sin(Math.PI * k) * 0.25 * Math.sin(o.p * 40), x = (A[0] + (B[0] - A[0]) * k) * (1 + e), y = (A[1] + (B[1] - A[1]) * k) * (1 + e), z = (A[2] + (B[2] - A[2]) * k) * (1 + e), X = x * ca + z * sa, Z0 = -x * sa + z * ca, Y = y * ct - Z0 * st, Z = y * st + Z0 * ct, s = 1000 / (1000 + Z); return {x: 960 + X * s * 1.3, y: 540 + Y * s * 1.3, z: Z, s: s * o.s, o}; }).sort((p, q) => q.z - p.z);
    let nu = false; const core = () => { const cg = c.createRadialGradient(960, 540, 0, 960, 540, 120); cg.addColorStop(0, 'rgba(255,250,225,1)'); cg.addColorStop(0.18, 'rgba(255,200,110,0.95)'); cg.addColorStop(1, 'rgba(255,150,80,0)'); c.fillStyle = cg; c.beginPath(); c.arc(960, 540, 120, 0, TAU); c.fill(); };
    L.forEach((p) => { if (!nu && p.z < 0) { core(); nu = true; } const b = 0.45 + 0.4 * (1 - (p.z + 400) / 800) + 0.15 * Math.sin(TAU * (t * 4 + p.o.p)), col = p.o.g ? '120,215,255' : '255,140,225'; c.fillStyle = `rgba(${col},${0.1 * b})`; c.beginPath(); c.arc(p.x, p.y, p.s * 4.2, 0, TAU); c.fill(); c.fillStyle = `rgba(${col},${b})`; c.beginPath(); c.arc(p.x, p.y, p.s, 0, TAU); c.fill(); });
    c.lineWidth = 3; for (let i = 0; i < 3; i++) { c.strokeStyle = 'rgba(200,180,255,0.16)'; c.beginPath(); c.ellipse(960, 540, 640 + i * 90, 170 + i * 46, (i * 60 + 20) / 57.3, 0, TAU); c.stroke(); const q = TAU * (t * (2 + i) + i * 0.3), X = Math.cos(q) * (640 + i * 90), Y = Math.sin(q) * (170 + i * 46), w = (i * 60 + 20) / 57.3; c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(960 + X * Math.cos(w) - Y * Math.sin(w), 540 + X * Math.sin(w) + Y * Math.cos(w), 9, 0, TAU); c.fill(); } };
  return (
    <AbsoluteFill style={{background: '#0d0822'}}>
<Cv draw={draw} />
    </AbsoluteFill>
  );
};
