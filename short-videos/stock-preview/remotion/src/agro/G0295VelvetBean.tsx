import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0295VelvetBean: React.FC = () => {
  const t = useT();
  const H2 = useMemo(() => { const r = mulberry32(14); return R(2600).map(() => [r(), r() * 2 - 1, r(), r()]); }, []);
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createRadialGradient(620, 360, 40, 760, 500, 1300); b.addColorStop(0, '#7a4a86'); b.addColorStop(0.45, '#3f2454'); b.addColorStop(1, '#150a22'); g.fillStyle = b; g.fillRect(0, 0, W, H); g.lineCap = 'round';
    const lf = (x: number, y: number, a: number, s: number, c1: string, c2: string) => { g.save(); g.translate(x, y); g.rotate(a + wave(t, 1, x / 800) * 0.05); g.scale(s, s); const q = g.createLinearGradient(-80, 0, 80, 0); q.addColorStop(0, c1); q.addColorStop(1, c2); g.fillStyle = q; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(110, -30, 110, -170, 0, -250); g.bezierCurveTo(-110, -170, -110, -30, 0, 0); g.fill(); g.strokeStyle = 'rgba(206,232,170,.45)'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -236); for (let i = 0; i < 5; i++) for (const m of [-1, 1]) { g.moveTo(0, -30 - i * 40); g.quadraticCurveTo(m * 40, -50 - i * 40, m * (70 - i * 7), -84 - i * 38); } g.stroke(); g.restore(); };
    for (let i = 0; i < 14; i++) lf(40 + i * 92, 60 + (i % 3) * 46, 2.4 + (i % 5) * 0.4, 0.8 + (i % 3) * 0.16, '#26503c', '#173628');
    g.strokeStyle = '#6b8a4a'; g.lineWidth = 15; g.beginPath(); g.moveTo(-20, 110); g.bezierCurveTo(300, 40, 700, 190, 1260, 70); g.stroke();
    const fl = (x: number, y: number, n: number, ph: number) => { let X = x, Y = y, a = Math.PI / 2; for (let i = 0; i < n; i++) { a = Math.PI / 2 + wave(t, 1, ph - i * 0.03) * 0.26 * (i / n); const nx = X + Math.cos(a) * 27, ny = Y + Math.sin(a) * 27; g.strokeStyle = '#8a9a5c'; g.lineWidth = 5; g.beginPath(); g.moveTo(X, Y); g.lineTo(nx, ny); g.stroke(); X = nx; Y = ny; for (const m of [-1, 1]) { const s = 1 - (i / n) * 0.55; g.save(); g.translate(X, Y); g.rotate(a - Math.PI / 2 + m * (0.9 - i * 0.02)); g.scale(s, s); const q = g.createLinearGradient(0, 0, 0, 64); q.addColorStop(0, '#f0c9ff'); q.addColorStop(0.35, '#a64fd6'); q.addColorStop(1, '#4c1680'); g.fillStyle = q; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(30, 6, 30, 50, 4, 70); g.bezierCurveTo(-22, 50, -26, 10, 0, 0); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(-5, 26, 4, 15, 0.1, 0, TAU); g.fill(); g.restore(); } } };
    fl(330, 100, 17, 0.1); fl(700, 130, 20, 0.4); fl(1040, 110, 15, 0.7);
    const pod = (x: number, y: number, L: number, w: number, a: number, ph: number, o: number) => { const sw = a + wave(t, 1, ph) * 0.07; g.save(); g.translate(x, y); g.rotate(sw); const C = (u: number) => Math.sin(u * 2.9) * 34 - Math.max(0, u - 0.8) * 110, wd = (u: number) => w * Math.pow(Math.sin(Math.PI * (0.05 + u * 0.92)), 0.45) * (1 + 0.1 * Math.cos(u * 5 * TAU)); g.beginPath(); for (let i = 0; i <= 50; i++) g.lineTo(C(i / 50) - wd(i / 50), L * i / 50); for (let i = 50; i >= 0; i--) g.lineTo(C(i / 50) + wd(i / 50), L * i / 50); g.closePath(); const q = g.createLinearGradient(-w, 0, w, 0); q.addColorStop(0, '#f2c56a'); q.addColorStop(0.45, '#a8702a'); q.addColorStop(1, '#4a2a12'); g.fillStyle = q; g.fill();
      for (let i = o; i < 2600; i += 3) { const [u, v, c, d] = H2[i], X = C(u) + v * wd(u), Y = u * L, l = 14 + c * 15, an = v * 1.25 + 0.5 + wave(t, 2, ph + u * 0.5 - v * 0.1) * 0.35; g.strokeStyle = v < -0.15 ? `rgba(255,${222 + d * 30},150,${0.5 + d * 0.4})` : v < 0.4 ? `rgba(226,160,74,${0.45 + d * 0.3})` : `rgba(140,82,36,${0.5 + d * 0.3})`; g.lineWidth = 1.5; g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X + Math.sin(an) * l * 0.5, Y + Math.cos(an) * l * 0.6, X + Math.sin(an) * l, Y + Math.cos(an) * l * 0.8); g.stroke(); } g.strokeStyle = '#6b8a4a'; g.lineWidth = 11; g.beginPath(); g.moveTo(0, 6); g.lineTo(0, -44); g.stroke(); g.restore(); };
    pod(190, 150, 430, 46, 0.1, 0.2, 0); pod(520, 170, 520, 52, 0.03, 0.5, 1); pod(880, 160, 470, 48, -0.06, 0.8, 2);
    lf(80, 90, 2.7, 1.0, '#5f9a50', '#2c6340'); lf(430, 90, 3.5, 0.84, '#6fae58', '#35714a'); lf(800, 130, 2.8, 0.9, '#5f9a50', '#2c6340'); lf(1180, 84, 3.6, 1.05, '#6fae58', '#2f6b46');
    const e = g.createLinearGradient(0, 900, 0, H); e.addColorStop(0, '#4a2c22'); e.addColorStop(1, '#1c0f0e'); g.fillStyle = e; g.beginPath(); g.moveTo(0, 940); g.quadraticCurveTo(900, 890, W, 950); g.lineTo(W, H); g.lineTo(0, H); g.fill(); for (let i = 0; i < 170; i++) { const [a, v, c, d] = H2[i]; g.strokeStyle = ['#8a6a3c', '#5f4a2c', '#a8854c', '#4f6b3a'][i % 4]; g.globalAlpha = 0.75; g.lineWidth = 4 + c * 5; const x = a * W, y = 950 + d * 125; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 20 + c * 46, y + v * 14); g.stroke(); } g.globalAlpha = 1;
    for (let i = 0; i < 24; i++) { const u = fr(t + i / 24), x = 100 + (i * 151) % 1700 + Math.sin(u * 7 + i) * 36; g.fillStyle = `rgba(255,220,150,${0.6 * Math.sin(u * Math.PI)})`; g.beginPath(); g.arc(x, 1000 - u * 950, 2 + (i % 3), 0, TAU); g.fill(); }
  };
  return <Cv draw={draw} />;
};
