import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0206UllucoGems: React.FC = () => {
  const t = useT();
  const items = useMemo(() => { const r = mulberry32(21); return R(26).map((i) => ({a: i * 2.39996, d: 60 + 330 * Math.sqrt((i + 0.5) / 26), s: 50 + r() * 34, e: 1.2 + r() * 0.7, c: i % 5, o: r() * TAU, k: 1 + (i % 2), h: i % 7 === 0 ? 1 : 0})); }, []);
  const C = [['#ffd0ec', '#f0379b', '#7d0b55'], ['#fffbc0', '#f4cb2a', '#a86a08'], ['#eaffb4', '#9ccb2e', '#476f10'], ['#fff3e4', '#f3b98e', '#a9603a'], ['#ffc9b8', '#ec4a3c', '#7d120f']];
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createRadialGradient(1260, 420, 50, 1100, 540, 1250); b.addColorStop(0, '#fbf3ea'); b.addColorStop(0.5, '#e7cfd3'); b.addColorStop(1, '#a98aa8'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    const cx = 1270, cy = 640;
    const disc = (y: number, rx: number, f: string) => { g.fillStyle = f; g.beginPath(); g.ellipse(cx, y, rx, rx * 0.42, 0, 0, TAU); g.fill(); };
    const sh = g.createRadialGradient(cx, cy + 90, 200, cx, cy + 90, 640); sh.addColorStop(0, 'rgba(70,30,70,.55)'); sh.addColorStop(1, 'rgba(70,30,70,0)'); g.save(); g.translate(0, 410); g.scale(1, 0.45); g.fillStyle = sh; g.fillRect(500, 0, 1420, 1600); g.restore();
    disc(cy + 46, 520, '#8f6b8d'); const e = g.createLinearGradient(750, 0, 1790, 0); e.addColorStop(0, '#fff'); e.addColorStop(0.3, '#d9c1d3'); e.addColorStop(0.55, '#fff'); e.addColorStop(1, '#b896b3'); g.fillStyle = e; g.beginPath(); g.ellipse(cx, cy + 20, 520, 218, 0, 0, Math.PI); g.ellipse(cx, cy, 520, 218, 0, Math.PI, 0, true); g.fill(); disc(cy, 520, '#f7e8f0');
    const L = items.map((q) => { const a = q.a + t * TAU, X = Math.cos(a) * q.d, Z = Math.sin(a) * q.d; return {...q, X, Z, a}; }).sort((p, q) => p.Z - q.Z);
    for (const q of L) { const x = cx + X(q), y = cy + q.Z * 0.42; g.fillStyle = 'rgba(90,30,80,.28)'; g.beginPath(); g.ellipse(x + 14, y + q.s * 0.25, q.s * 1.25, q.s * 0.42, 0, 0, TAU); g.fill(); }
    for (const q of L) {
      const hop = Math.abs(Math.sin(Math.PI * (t * 2 * q.k + q.o))) * 34, x = cx + X(q), y = cy + q.Z * 0.42 - q.s * 0.62 - hop, th = Math.sin(q.a + q.o) * 0.7, len = q.s * (1 + (q.e - 1) * Math.abs(Math.cos(q.a + q.o)));
      g.save(); g.translate(x, y); g.rotate(th); g.beginPath(); g.ellipse(0, 0, len, q.s * 0.78, 0, 0, TAU); g.clip();
      const c = C[q.c], m = g.createRadialGradient(-len * 0.3, -q.s * 0.42, 4, 0, 0, len * 1.08); m.addColorStop(0, c[0]); m.addColorStop(0.4, c[1]); m.addColorStop(0.92, c[2]); m.addColorStop(1, c[1]); g.fillStyle = m; g.fillRect(-140, -140, 280, 280);
      for (let j = 0; j < 9; j++) { const u = fr(j * 0.37 + t * q.k + q.o), v = Math.sin(j * 2.4) * q.s * 0.5, X2 = (u * 2 - 1) * len, f = Math.sqrt(Math.max(0, 1 - (X2 / len) ** 2)); g.fillStyle = q.c === 1 ? 'rgba(240,55,155,.75)' : q.c === 2 ? 'rgba(255,255,255,.35)' : 'rgba(255,235,160,.5)'; g.beginPath(); g.ellipse(X2, v * f, 9 * f, 4 + (j % 3) * 2, 0.3, 0, TAU); g.fill(); }
      g.restore(); g.save(); g.translate(x, y); g.rotate(th); g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.ellipse(-len * 0.32, -q.s * 0.42, len * 0.22, q.s * 0.09, -0.25, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; g.beginPath(); g.ellipse(0, 0, len * 0.9, q.s * 0.68, 0, 0.5, 1.9); g.stroke(); g.restore();
    }
    function X(q: {X: number}) { return q.X; }
  };
  return <Cv draw={draw} />;
};
