import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0210CrosneSpirals: React.FC = () => {
  const t = useT();
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createRadialGradient(960, 540, 60, 960, 540, 1120); b.addColorStop(0, '#15707a'); b.addColorStop(0.55, '#0b4652'); b.addColorStop(1, '#041d27'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 46; i++) { g.strokeStyle = `rgba(160,240,230,${0.025 + (i % 3) * 0.012})`; g.lineWidth = 5; g.beginPath(); g.arc(960, 540, i * 27 + 10, 0, TAU); g.stroke(); }
    const arms = 5, L: {x: number; y: number; s: number; a: number; roll: number}[] = [];
    for (let m = 0; m < arms; m++) for (let j = 0; j < 10; j++) { const u = (j + fr(t * 2)) / 10, rad = 46 + 1120 * Math.pow(u, 1.35), a = (m / arms) * TAU + 3.3 * Math.pow(u, 0.62) * 1.25; const u2 = u + 0.006, r2 = 46 + 1120 * Math.pow(u2, 1.35), a2 = (m / arms) * TAU + 3.3 * Math.pow(u2, 0.62) * 1.25; const x = 960 + rad * Math.cos(a), y = 540 + rad * Math.sin(a); L.push({x, y, s: (0.2 + 0.85 * Math.pow(u, 1.1)) * ss(0, 0.07, u), a: Math.atan2(540 + r2 * Math.sin(a2) - y, 960 + r2 * Math.cos(a2) - x), roll: u * 9}); }
    for (const q of L) { g.save(); g.translate(q.x + 16 * q.s, q.y + 24 * q.s); g.rotate(q.a); g.fillStyle = 'rgba(0,14,20,.42)'; g.beginPath(); g.ellipse(0, 0, 124 * q.s, 48 * q.s, 0, 0, TAU); g.fill(); g.restore(); }
    for (const q of L) { g.save(); g.translate(q.x, q.y); g.rotate(q.a); g.scale(q.s, q.s);
      g.strokeStyle = '#e9dcc4'; g.lineWidth = 5; g.beginPath(); g.moveTo(108, 0); g.quadraticCurveTo(140, 6, 158, -8); g.stroke();
      const rs = [18, 30, 40, 46, 47, 43, 34, 22], xs = [-104, -84, -56, -24, 10, 44, 74, 97];
      rs.forEach((v, i) => { const m = g.createRadialGradient(xs[i] - 6, -v * 0.5, 2, xs[i], 0, v * 1.15), h = 0.5 + 0.5 * Math.sin(q.roll + i * 0.8); m.addColorStop(0, '#ffffff'); m.addColorStop(0.35, h > 0.5 ? '#fff3e6' : '#f3f4ff'); m.addColorStop(0.75, '#d8c7bb'); m.addColorStop(1, '#8f7c83'); g.fillStyle = m; g.beginPath(); g.ellipse(xs[i], 0, 21, v, 0.16, 0, TAU); g.fill();
        g.strokeStyle = 'rgba(122,92,88,.5)'; g.lineWidth = 2.4; g.beginPath(); g.ellipse(xs[i] + 3, 0, 19, v * 0.96, 0.16, -1.3, 1.3); g.stroke(); const yy = Math.cos(q.roll + i * 1.1) * v * 0.7; if (Math.sin(q.roll + i * 1.1) > 0) { g.fillStyle = 'rgba(150,110,96,.55)'; g.beginPath(); g.ellipse(xs[i] + 8, yy, 3.2, 5, 0, 0, TAU); g.fill(); } });
      g.restore(); }
    const c = g.createRadialGradient(960, 540, 4, 960, 540, 70); c.addColorStop(0, '#fff6df'); c.addColorStop(0.3, '#d7b777'); c.addColorStop(1, 'rgba(215,183,119,0)'); g.fillStyle = c; g.fillRect(880, 460, 160, 160);
  };
  return <Cv draw={draw} />;
};
