import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0335CocoaNibs: React.FC = () => {
  const t = useT();
  const N = useMemo(() => { const r = mulberry32(81); return {n: R(250).map(() => ({x: r(), p: r(), z: r(), k: r(), s: R(7).map(() => 0.6 + r() * 0.5)})), h: R(190).map(() => ({x: r(), p: r(), z: r(), k: r()})), pile: R(620).map(() => [(r() + r() - 1), r(), r(), R(7).map(() => 0.6 + r() * 0.5)] as [number, number, number, number[]])}; }, []);
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createRadialGradient(560, 420, 20, 700, 540, 1200); b.addColorStop(0, '#4a2a14'); b.addColorStop(0.4, '#1f110a'); b.addColorStop(1, '#050302'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    const nib = (x: number, y: number, s: number, a: number, sh: number[], l: number) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); sh.forEach((q, i) => { const n = (i / sh.length) * TAU; g.lineTo(Math.cos(n) * s * q * 1.2, Math.sin(n) * s * q); }); g.closePath(); const q = g.createLinearGradient(-s, -s, s, s); q.addColorStop(0, mix('#3a1a0c', '#c9804a', l)); q.addColorStop(0.5, mix('#1c0c06', '#6b3318', l)); q.addColorStop(1, '#160803'); g.fillStyle = q; g.fill(); g.beginPath(); g.moveTo(Math.cos(3.6) * s * 0.7, Math.sin(3.6) * s * 0.6); g.lineTo(s * 0.1, -s * 0.1); g.lineTo(Math.cos(5) * s * 0.7, Math.sin(5) * s * 0.7); g.closePath(); g.fillStyle = `rgba(255,206,150,${0.34 * l})`; g.fill(); g.restore(); };
    for (let i = 0; i < 9; i++) { const u = fr(t * 2 + i / 9); g.strokeStyle = `rgba(255,206,140,${0.09 * Math.sin(u * Math.PI)})`; g.lineWidth = 26; g.lineCap = 'round'; g.beginPath(); for (let j = 0; j <= 20; j++) { const q = j / 20, x = 340 + q * 1300 + u * 160; g.lineTo(x, 660 - i * 34 - q * q * 360 + Math.sin(q * 6 + i) * 30); } g.stroke(); }
    const H2 = [...N.h].sort((p, q) => p.z - q.z); for (const h of H2) { const u = fr(t * (1 + Math.floor(h.k * 2)) + h.p), y0 = -60 + u * 640, lift = ss(0.28, 1, u), x = 420 + h.x * 330 + lift * lift * 1250 + Math.sin(u * 12 + h.k * 9) * 26, y = y0 - lift * lift * 560 + Math.sin(u * 15 + h.x * 9) * 18, s = (9 + h.z * 19), fl = Math.cos(u * 30 + h.k * 20), a = u * 10 + h.k * 6; g.save(); g.globalAlpha = Math.min(1, u * 10, (1 - u) * 5) * (0.5 + h.z * 0.5); g.translate(x, y); g.rotate(a); g.scale(1, Math.max(0.16, Math.abs(fl))); const q = g.createLinearGradient(0, -s, 0, s); q.addColorStop(0, fl > 0 ? '#ffdca0' : '#b9763c'); q.addColorStop(1, fl > 0 ? '#c98544' : '#6b3c1c'); g.fillStyle = q; g.beginPath(); g.moveTo(-s, 0); g.bezierCurveTo(-s * 0.5, -s * 0.9, s * 0.6, -s * 0.7, s, 0.1 * s); g.bezierCurveTo(s * 0.5, s * 0.5, -s * 0.4, s * 0.4, -s, 0); g.fill(); g.strokeStyle = 'rgba(255,240,206,.5)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(-s * 0.7, 0); g.quadraticCurveTo(0, -s * 0.3, s * 0.8, 0); g.stroke(); g.restore(); }
    g.globalAlpha = 1; const P = [...N.pile].sort((p, q) => q[1] - p[1]); for (const [x, q, k, s] of P) { const X = 585 + x * 560, top = 1000 - 210 * Math.exp(-((x / 0.42) ** 2)), Y = lerp(1090, top, q) + 14; nib(X, Y, 15 + k * 11, k * 9, s, 0.35 + 0.6 * (1 - Math.abs(x + 0.25)) * (0.4 + k * 0.6)); }
    const S = [...N.n].sort((p, q) => p.z - q.z); for (const n of S) { const sp = 3 + Math.floor(n.k * 2), u = fr(t * sp + n.p), x = 585 + (n.x - 0.5) * 300 * (0.65 + 0.35 * u) + (n.x - 0.5) * 120 * u, end = 1000 - 200 * Math.exp(-(((x - 585) / 235) ** 2)), y = -50 + u * u * 0.55 * (end + 50) + u * 0.45 * (end + 50), s = 9 + n.z * 17; g.globalAlpha = Math.min(1, (1 - u) * 26); nib(x, y, s, u * 14 * (n.k - 0.5) * 2 + n.k * 6, n.s, 0.45 + n.z * 0.55); } g.globalAlpha = 1;
    for (let i = 0; i < 110; i++) { const u = fr(t + i * 0.0731), x = 300 + (i * 131) % 1500 + Math.sin(u * 9 + i) * 40, y = 1060 - u * 1000; g.fillStyle = `rgba(255,214,150,${0.5 * Math.sin(u * Math.PI)})`; g.beginPath(); g.arc(x, y, 1 + (i % 3), 0, TAU); g.fill(); }
  };
  return <Cv draw={draw} />;
};
