import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const ball = (g: CanvasRenderingContext2D, x: number, y: number, r: number, hi: string, mid: string, lo: string) => { const q = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); q.addColorStop(0, hi); q.addColorStop(0.45, mid); q.addColorStop(1, lo); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };

export const G0251TeffSpill: React.FC = () => {
  const t = useT();
  const D = useMemo(() => { const r = mulberry32(7); return {eye: R(620).map(() => { const q = Math.sqrt(r()), a = r() * TAU; return [q * 395 * Math.cos(a), q * 395 * Math.sin(a), 3 + r() * 9 * (1 - q * 0.4), r()]; }), gr: R(900).map(() => [r(), r(), r(), r()]), pile: R(1700).map(() => { const q = Math.pow(r(), 0.7), a = r() * TAU; return [q * Math.cos(a), q * Math.sin(a), r()]; })}; }, []);
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createRadialGradient(640, 480, 200, 760, 540, 1300); b.addColorStop(0, '#54443c'); b.addColorStop(0.5, '#332824'); b.addColorStop(1, '#161110'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(0,0,0,.45)'; g.beginPath(); g.arc(700, 566, 492, 0, TAU); g.fill(); ball(g, 690, 545, 490, '#4a3b37', '#2e2422', '#1b1413'); g.strokeStyle = '#6b5750'; g.lineWidth = 9; g.beginPath(); g.arc(690, 545, 474, 0, TAU); g.stroke();
    const c = g.createRadialGradient(600, 440, 40, 690, 545, 430); c.addColorStop(0, '#dcae86'); c.addColorStop(0.7, '#c1875d'); c.addColorStop(1, '#8f5c3c'); g.fillStyle = c; g.beginPath(); for (let i = 0; i <= 80; i++) { const a = i / 80 * TAU, q = 424 + 7 * Math.sin(a * 7) + 5 * Math.sin(a * 13 + 1); g.lineTo(690 + Math.cos(a) * q, 545 + Math.sin(a) * q); } g.fill();
    for (const [x, y, s, k] of D.eye) { const u = fr(t * 2 + k), o = u < 0.6 ? ss(0, 0.5, u) : 1 - ss(0.75, 1, u), q = s * (0.55 + o * 0.6); g.fillStyle = 'rgba(96,54,32,.75)'; g.beginPath(); g.arc(690 + x, 545 + y, q, 0, TAU); g.fill(); g.strokeStyle = 'rgba(246,214,176,.6)'; g.lineWidth = 1.6; g.beginPath(); g.arc(690 + x + 0.8, 545 + y + 1, q, 0.2, 2.6); g.stroke(); if (o > 0.9) { g.fillStyle = 'rgba(255,230,200,.35)'; g.beginPath(); g.arc(690 + x - 1, 545 + y - 1, q * 0.7, 0, TAU); g.fill(); } }
    for (const [x, y, k] of D.pile) { const X = 1290 + x * 190, Y = 880 + y * 130; g.fillStyle = ['#7d3b22', '#a3552f', '#c77a48', '#e3ba8c'][Math.floor(k * 4)]; g.beginPath(); g.ellipse(X, Y - (1 - Math.hypot(x, y)) * 50, 6, 4, k * 6, 0, TAU); g.fill(); }
    for (const [a, c2, d, e] of D.gr) { const u = fr(t * (2 + Math.floor(d * 2)) + a), x0 = 420 + c2 * 560, y0 = 300 + e * 480, z = (1 - u) ** 1.6, x = x0 + (x0 - 690) * z * 0.9 + z * 120, y = y0 + (y0 - 545) * z * 0.9 - z * 260, s = 3.4 + z * 9; g.globalAlpha = Math.min(1, u * 5) * (1 - ss(0.94, 1, u)); g.fillStyle = 'rgba(40,16,8,.3)'; g.beginPath(); g.ellipse(x + 10 * z * 6, y + 14 * z * 6, s, s * 0.7, 0, 0, TAU); g.fill(); g.fillStyle = ['#7d3b22', '#a9582f', '#e9c79c'][Math.floor(d * 3)]; g.beginPath(); g.ellipse(x, y, s, s * 0.68, d * 6 + u * 9, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,240,215,.5)'; g.beginPath(); g.arc(x - s * 0.3, y - s * 0.25, s * 0.22, 0, TAU); g.fill(); } g.globalAlpha = 1;
  };
  return <Cv draw={draw} />;
};
