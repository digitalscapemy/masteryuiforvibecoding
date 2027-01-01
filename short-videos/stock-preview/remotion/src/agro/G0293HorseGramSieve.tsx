import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0293HorseGramSieve: React.FC = () => {
  const t = useT();
  const D = useMemo(() => { const r = mulberry32(25); return R(4).map((l) => R([64, 54, 46, 90][l]).map(() => { const q = Math.sqrt(r()), a = r() * TAU; return [q * Math.cos(a), q * Math.sin(a), r(), r()]; })); }, []);
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createRadialGradient(1300, 420, 60, 1200, 540, 1300); b.addColorStop(0, '#3a8c8a'); b.addColorStop(0.5, '#175654'); b.addColorStop(1, '#072c2e'); g.fillStyle = b; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(0,18,20,.45)'; g.beginPath(); g.ellipse(1300, 1000, 440, 46, 0, 0, TAU); g.fill();
    const Y = [200, 430, 660, 900], RX = [330, 312, 294, 340], sz = [15, 11.5, 8.5, 7], cx = (l: number) => 1300 + (l < 3 ? Math.sin(TAU * (t * 4) + l * Math.PI * 0.6) * 34 : 0), C = [['#c98a5c', '#7a4526'], ['#b5734a', '#5f3320'], ['#d9a878', '#8a5a38'], ['#8f5a3c', '#45241a']];
    const br = (x0: number, x1: number) => { const q = g.createLinearGradient(x0, 0, x1, 0); [['#6b4410', 0], ['#f8dc8c', 0.16], ['#b9822c', 0.34], ['#ffeeb8', 0.56], ['#a8701e', 0.76], ['#e9bd5c', 0.9], ['#5f3a0c', 1]].forEach(([c, o]) => q.addColorStop(+o, c as string)); return q; };
    for (let l = 3; l >= 0; l--) { const x = cx(l), y = Y[l], rx = RX[l], ry = rx * 0.24, h = l === 3 ? 74 : 92; g.fillStyle = '#4a2f0c'; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); g.save(); g.beginPath(); g.ellipse(x, y + 26, rx * 0.97, ry * 0.97, 0, 0, TAU); g.clip(); g.fillStyle = l === 3 ? '#8a5f20' : '#1c3a38'; g.fillRect(x - rx, y - ry, rx * 2, ry * 2 + 40); if (l < 3) { g.strokeStyle = '#d9ac54'; g.lineWidth = 2; const st = [24, 18, 13][l]; g.beginPath(); for (let i = -rx; i < rx; i += st) { g.moveTo(x + i, y - ry); g.lineTo(x + i, y + ry + 30); } for (let i = -ry; i < ry + 30; i += st * 0.36) { g.moveTo(x - rx, y + i); g.lineTo(x + rx, y + i); } g.stroke(); }
      const S = [...D[l]].sort((p, q) => p[1] - q[1]); for (const [a, c, k, e] of S) { const jx = Math.sin(TAU * (t * 4 + k * 0.3) + l * Math.PI * 0.6 + 2) * 20, hop = l < 3 ? Math.abs(Math.sin(TAU * t * 8 + k * 6)) * 9 : 0, X = x + a * rx * 0.86 + (l < 3 ? jx : 0), Yy = y + 24 + c * ry * 0.8 - hop - (l === 3 ? (1 - Math.hypot(a, c)) * 34 : 0), s = sz[l] * (0.85 + e * 0.3); g.fillStyle = 'rgba(20,10,0,.35)'; g.beginPath(); g.ellipse(X + 3, Yy + 5, s, s * 0.6, 0, 0, TAU); g.fill(); const m = g.createRadialGradient(X - s * 0.3, Yy - s * 0.35, 1, X, Yy, s); m.addColorStop(0, '#ffe3c0'); m.addColorStop(0.4, C[Math.floor(k * 4)][0]); m.addColorStop(1, C[Math.floor(k * 4)][1]); g.fillStyle = m; g.beginPath(); g.ellipse(X, Yy, s, s * 0.74, k * 3, 0, TAU); g.fill(); } g.restore();
      g.fillStyle = br(x - rx, x + rx); g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI); g.lineTo(x - rx * 0.97, y + h); g.ellipse(x, y + h, rx * 0.97, ry, 0, Math.PI, 0, true); g.closePath(); g.fill(); g.strokeStyle = 'rgba(80,46,6,.6)'; g.lineWidth = 3; for (const o of [18, h - 16]) { g.beginPath(); g.ellipse(x, y + o, rx * 0.99, ry, 0, 0.02, Math.PI - 0.02); g.stroke(); } for (let i = 1; i < 16; i++) { const a = (i / 16) * Math.PI; g.fillStyle = 'rgba(96,58,10,.55)'; g.beginPath(); g.ellipse(x + Math.cos(a) * rx * 0.985, y + h * 0.52 + Math.sin(a) * ry, 8 * Math.sin(a) + 1, 12, 0, 0, TAU); g.fill(); } g.strokeStyle = '#fff0bf'; g.lineWidth = 7; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.stroke(); g.strokeStyle = '#a8701e'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y + 3, rx * 0.985, ry * 0.97, 0, 0, TAU); g.stroke();
      if (l < 3) { const r = mulberry32(l + 70), gap0 = y + h + ry * 0.7, gap1 = Y[l + 1] + 20; for (let i = 0; i < 34; i++) { const q = fr(t * 6 + r()), a = r() * 2 - 1, X = lerp(x, cx(l + 1), q) + a * rx * 0.72, s = sz[l + 1] * 0.95, yy = gap0 - 60 * (1 - Math.abs(a)) * 0 + q * q * (gap1 - gap0 + 20); g.fillStyle = C[i % 4][0]; g.globalAlpha = Math.min(1, (1 - q) * 6, q * 8); g.beginPath(); g.ellipse(X, yy, s, s * 0.76, i, 0, TAU); g.fill(); } g.globalAlpha = 1; } }
    for (let i = 0; i < 9; i++) { const q = fr(t * 5 + i / 9); g.fillStyle = C[i % 4][0]; g.beginPath(); g.ellipse(1300 + Math.sin(i * 4) * 110, -20 + q * q * 230, 13, 10, i + q * 4, 0, TAU); g.fill(); }
  };
  return <Cv draw={draw} />;
};
