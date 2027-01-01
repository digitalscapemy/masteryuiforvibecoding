import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0240IcePlantSalt: React.FC = () => {
  const t = useT();
  const B = useMemo(() => { const r = mulberry32(33), Ls = [[150, 900, 560, 190, -0.9], [420, 1010, 640, 210, -1.25], [760, 1060, 720, 230, -1.62], [1120, 1060, 560, 200, -2.0], [1420, 1040, 420, 170, -2.35], [90, 1120, 420, 170, -0.45]]; return Ls.map(([x, y, l, w, a]) => ({x, y, l, w, a, b: R(430).map(() => { const u = Math.pow(r(), 0.8), e = r() < 0.34, v = e ? (r() < 0.5 ? -1 : 1) * (0.94 + r() * 0.12) : (r() * 2 - 1) * 0.94; return {u, v, s: (e ? 5 : 3.5) + Math.pow(r(), 3) * 15, p: r()}; })})); }, []);
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createRadialGradient(700, 900, 40, 760, 800, 1200); b.addColorStop(0, '#12382e'); b.addColorStop(0.55, '#071613'); b.addColorStop(1, '#020505'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    const r = mulberry32(5); for (let i = 0; i < 24; i++) { const x = r() * W + wave(t, 1, r()) * 30, y = r() * 700, R0 = 20 + r() * 70, c = g.createRadialGradient(x, y, 0, x, y, R0); c.addColorStop(0, `rgba(150,240,220,${0.05 + 0.05 * wave(t, 1, r())})`); c.addColorStop(0.9, 'rgba(150,240,220,.03)'); c.addColorStop(1, 'rgba(150,240,220,0)'); g.fillStyle = c; g.beginPath(); g.arc(x, y, R0, 0, TAU); g.fill(); }
    const sw = -300 + fr(t * 2) * 2500;
    [0, 5, 4, 1, 3, 2].forEach((n) => { const L = B[n], wd = (u: number) => L.w * Math.pow(Math.sin(Math.PI * Math.min(1, 0.08 + u * 0.9)), 0.7); g.save(); g.translate(L.x, L.y); g.rotate(L.a + Math.PI / 2 + wave(t, 1, n * 0.16) * 0.025); const path = () => { g.beginPath(); for (let i = 0; i <= 30; i++) g.lineTo(-wd(i / 30) * (1 + 0.05 * Math.sin(i * 1.3)), -L.l * i / 30); for (let i = 30; i >= 0; i--) g.lineTo(wd(i / 30) * (1 + 0.05 * Math.sin(i * 1.7)), -L.l * i / 30); g.closePath(); }; path(); const q = g.createLinearGradient(-L.w, 0, L.w, 0); q.addColorStop(0, '#8fd68a'); q.addColorStop(0.45, '#2f8a55'); q.addColorStop(0.55, '#256f49'); q.addColorStop(1, '#0c3a2c'); g.fillStyle = q; g.fill(); g.strokeStyle = 'rgba(190,255,200,.4)'; g.lineWidth = 7; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -L.l * 0.93); g.stroke();
      const ca = Math.cos(L.a + Math.PI / 2), sa = Math.sin(L.a + Math.PI / 2);
      for (const d of L.b) { const X = d.v * wd(d.u), Y = -d.u * L.l, gx = L.x + X * ca - Y * sa, sp = Math.exp(-(((gx - sw) / 190) ** 2)), tw = Math.max(0, wave(t, 2 + Math.floor(d.p * 3), d.p)) ** 6, k = Math.min(1, 0.28 + sp * 0.8 + tw * 0.45); g.fillStyle = `rgba(190,240,232,${0.16 + 0.25 * k})`; g.beginPath(); g.arc(X, Y, d.s, 0, TAU); g.fill(); g.strokeStyle = `rgba(225,255,250,${0.35 * k + 0.1})`; g.lineWidth = 1.2; g.beginPath(); g.arc(X, Y, d.s * 0.9, 0.4, 2.2); g.stroke(); g.fillStyle = `rgba(255,255,255,${k})`; g.beginPath(); g.arc(X - d.s * 0.34, Y - d.s * 0.36, d.s * 0.27, 0, TAU); g.fill(); if (k > 0.9 && d.s > 8) { const S = d.s * 2.6 * (k - 0.5) * 1.6; g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(X - S, Y); g.lineTo(X + S, Y); g.moveTo(X, Y - S); g.lineTo(X, Y + S); g.stroke(); } }
      g.restore(); });
  };
  return <Cv draw={draw} />;
};
