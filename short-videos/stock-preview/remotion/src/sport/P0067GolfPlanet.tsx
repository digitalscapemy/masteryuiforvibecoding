import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Bola golf planet: cincin 260 tee mengorbit dengan kedalaman betul (belakang/hadapan), bulan dan nebula. Kanvas + unjuran. */
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
const TE = (() => { const r = mulberry32(19); return A(300, (i) => ({a: r() * TAU, d: 1.55 + Math.pow(r(), 0.8) * 0.75, y: (r() - 0.5) * 0.05, s: 0.7 + r() * 0.6, c: i % 6, p: r() * TAU, k: r() > 0.5 ? 1 : 2})); })();
const TC = [['#fff3d6', '#d9b98a'], ['#ff7b6b', '#b93a44'], ['#7fd6ff', '#3a86c9'], ['#ffd65a', '#d1922a'], ['#c79bff', '#7a4fd0'], ['#ffffff', '#b9bede']];

export const P0067GolfPlanet: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#0b0620'}}>
      <Cv d={(c) => {
        const g = c.createRadialGradient(1150, 500, 60, 1000, 540, 1300); g.addColorStop(0, '#3a1f78'); g.addColorStop(0.5, '#1a0d44'); g.addColorStop(1, '#070316'); c.fillStyle = g; c.fillRect(0, 0, W, H);
        for (const [x, y, R, q] of [[420, 260, 620, '214,80,190'], [1600, 860, 700, '70,110,255'], [900, 980, 520, '150,70,240']] as [number, number, number, string][]) { const f = c.createRadialGradient(x + 40 * Math.sin(TAU * t), y, 10, x, y, R); f.addColorStop(0, `rgba(${q},0.28)`); f.addColorStop(1, `rgba(${q},0)`); c.fillStyle = f; c.fillRect(0, 0, W, H); }
        const r = mulberry32(2); for (let i = 0; i < 420; i++) { const x = r() * W, y = r() * H, s = r(), p = r(); c.globalAlpha = 0.35 + 0.5 * s * (0.5 + 0.5 * Math.sin(TAU * (t * (1 + Math.floor(p * 3)) + p))); c.fillStyle = s > 0.9 ? '#ffd9a0' : '#fff'; c.beginPath(); c.arc(x, y, 0.7 + s * s * 2.2, 0, TAU); c.fill(); } c.globalAlpha = 1;
        const X = 1120, Y = 540, R = 250, tl = 0.36, rl = -0.3, pr = (x: number, y: number, z: number) => { const y1 = y * Math.cos(tl) - z * Math.sin(tl), z1 = y * Math.sin(tl) + z * Math.cos(tl), k = 5 / (5 - z1); return [X + (x * Math.cos(rl) - y1 * Math.sin(rl)) * R * k, Y + (x * Math.sin(rl) + y1 * Math.cos(rl)) * R * k, z1, k]; };
        const tee = (o: typeof TE[0]) => { const a = o.a + TAU * t * (o.d < 1.85 ? 1 : 1), q = o.p + TAU * o.k * t, [x, y, , k] = pr(Math.cos(a) * o.d, o.y, Math.sin(a) * o.d), s = o.s * k * 0.9; c.save(); c.translate(x, y); c.rotate(q); c.scale(s, s); c.fillStyle = TC[o.c][0]; c.beginPath(); c.moveTo(-9, -20); c.quadraticCurveTo(0, -16, 9, -20); c.lineTo(3, -9); c.lineTo(1, 22); c.lineTo(-1, 22); c.lineTo(-3, -9); c.fill(); c.fillStyle = TC[o.c][1]; c.beginPath(); c.moveTo(1, -18); c.lineTo(9, -20); c.lineTo(3, -9); c.lineTo(1, 22); c.fill(); c.restore(); };
        const moon = (a: number, d: number, s: number, c0: string, c1: string) => { const [x, y, z, k] = pr(Math.cos(a) * d, 0.5 * Math.sin(a + 1), Math.sin(a) * d); return {z, f: () => { const q = c.createRadialGradient(x - s * k * 0.35, y - s * k * 0.35, 1, x, y, s * k); q.addColorStop(0, c0); q.addColorStop(1, c1); c.fillStyle = q; c.beginPath(); c.arc(x, y, s * k, 0, TAU); c.fill(); }}; };
        const M = [moon(TAU * t + 1, 2.75, 34, '#ffe9c4', '#8a4f3a'), moon(TAU * 2 * t + 4, 2.45, 18, '#bfe6ff', '#2f4f8a')]; M.filter((m) => m.z < 0).forEach((m) => m.f()); TE.filter((o) => Math.sin(o.a + TAU * t) < 0).forEach(tee);
        const at = c.createRadialGradient(X, Y, R * 0.96, X, Y, R * 1.25); at.addColorStop(0, 'rgba(190,170,255,0.55)'); at.addColorStop(1, 'rgba(150,120,255,0)'); c.fillStyle = at; c.beginPath(); c.arc(X, Y, R * 1.25, 0, TAU); c.fill(); const b = c.createRadialGradient(X - 90, Y - 110, 20, X, Y, R * 1.06); b.addColorStop(0, '#ffffff'); b.addColorStop(0.45, '#e6e2fb'); b.addColorStop(0.8, '#8f84c9'); b.addColorStop(1, '#2c1f63'); c.fillStyle = b; c.beginPath(); c.arc(X, Y, R, 0, TAU); c.fill(); c.save(); c.translate(X, Y); const d = new Path2D(dimples(R, TAU * t, rl, 300)); c.fillStyle = 'rgba(255,255,255,0.5)'; c.save(); c.translate(4, 5); c.fill(d); c.restore(); c.fillStyle = 'rgba(58,42,120,0.4)'; c.fill(d); c.restore();
        TE.filter((o) => Math.sin(o.a + TAU * t) >= 0).forEach(tee); M.filter((m) => m.z >= 0).forEach((m) => m.f());
      }} />
    </AbsoluteFill>
  );
};
