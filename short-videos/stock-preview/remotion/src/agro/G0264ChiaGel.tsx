import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0264ChiaGel: React.FC = () => {
  const t = useT();
  const S = useMemo(() => { const r = mulberry32(52); return R(74).map((i) => ({x: r(), p: r(), s: 0.45 + Math.pow(r(), 1.6) * 1.35, k: r(), a: r() * TAU, d: r() < 0.5 ? 1 : -1})).sort((a, b) => a.s - b.s); }, []);
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createLinearGradient(0, 0, W * 0.4, H); b.addColorStop(0, '#f4fdfd'); b.addColorStop(0.5, '#c5ebee'); b.addColorStop(1, '#7cc4cf'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 6; i++) { const x = 300 + i * 320 + wave(t, 1, i * 0.17) * 90, q = g.createLinearGradient(x, 0, x - 200, H); q.addColorStop(0, `rgba(255,255,255,${0.35 + 0.12 * wave(t, 1, i * 0.3)})`); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 120, 0); g.lineTo(x - 100, H); g.lineTo(x - 340, H); g.fill(); }
    for (const q of S) { const u = fr(t + q.p), y = -190 + u * 1460, X = 150 + q.x * 1720, x = X + Math.sin(TAU * (u * 2 + q.k)) * 34, gr = ss(0.02, 0.75, u), hr = q.s * (34 + 72 * gr), blur = q.s < 0.62; if (x < 860 && y < 470) g.globalAlpha = 0.28; else g.globalAlpha = blur ? 0.5 : 1;
      const h = g.createRadialGradient(x - hr * 0.1, y - hr * 0.1, hr * 0.3, x, y, hr); h.addColorStop(0, 'rgba(255,255,255,.1)'); h.addColorStop(0.72, 'rgba(235,252,255,.28)'); h.addColorStop(0.9, 'rgba(90,170,186,.34)'); h.addColorStop(0.97, 'rgba(255,255,255,.75)'); h.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = h; g.beginPath(); g.arc(x, y, hr, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 5 * q.s; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, hr * 0.8, 3.5, 4.5); g.stroke();
      g.save(); g.translate(x, y); g.rotate(q.a + q.d * TAU * u); g.scale(q.s, q.s); g.fillStyle = 'rgba(30,70,80,.25)'; g.beginPath(); g.ellipse(4, 7, 37, 25, 0, 0, TAU); g.fill(); const wh = q.k > 0.8, m = g.createRadialGradient(-12, -9, 2, 0, 0, 38); m.addColorStop(0, wh ? '#ffffff' : '#a9a29c'); m.addColorStop(0.5, wh ? '#e0d8cc' : '#5c5450'); m.addColorStop(1, wh ? '#a39a8c' : '#211c1c'); g.fillStyle = m; g.beginPath(); g.moveTo(-36, 0); g.bezierCurveTo(-34, -24, 10, -30, 36, -4); g.bezierCurveTo(38, 4, 10, 28, -14, 23); g.bezierCurveTo(-28, 20, -36, 12, -36, 0); g.fill(); g.clip(); const r = mulberry32(Math.floor(q.k * 999)); g.strokeStyle = wh ? 'rgba(110,90,76,.6)' : 'rgba(14,10,10,.75)'; g.lineWidth = 2.6; for (let i = 0; i < 11; i++) { const X1 = r() * 64 - 32, Y1 = r() * 44 - 22; g.beginPath(); g.moveTo(X1, Y1); g.bezierCurveTo(X1 + 8, Y1 - 6, X1 + 10, Y1 + 8, X1 + 18 * r() + 6, Y1 + 2); g.stroke(); } g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(-12, -12, 11, 4, -0.3, 0, TAU); g.fill(); g.restore(); }
    g.globalAlpha = 1; for (let i = 0; i < 20; i++) { const u = fr(t * 2 + i / 20), x = 900 + (i * 173) % 980 + Math.sin(u * 8 + i) * 16; g.globalAlpha = Math.sin(u * Math.PI) * 0.8; g.strokeStyle = '#fff'; g.lineWidth = 2.4; g.beginPath(); g.arc(x, 1100 - u * 1150, 5 + (i % 4) * 3, 0, TAU); g.stroke(); } g.globalAlpha = 1;
  };
  return <Cv draw={draw} />;
};
