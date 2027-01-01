import React, {useLayoutEffect, useRef} from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0261PearlMilletSpike: React.FC = () => {
  const t = useT();
  const draw = (g: CanvasRenderingContext2D) => {
    g.fillStyle = '#cfc2f0'; g.fillRect(0, 0, W, H); for (let j = 0; j < 41; j++) for (let i = 0; i < 72; i++) { const x = i * 27 + (j % 2) * 13.5, y = j * 27, d = Math.hypot(x - 1340, y - 560) / 900, s = 11 * Math.max(0, d * 0.95 - 0.12 + 0.12 * Math.sin(TAU * (d * 2 - t))); if (s > 0.5) { g.fillStyle = '#b3a0e6'; g.beginPath(); g.arc(x, y, Math.min(12, s), 0, TAU); g.fill(); } }
    const sp = (x: number, y: number, L: number, w: number, a: number, ph: number, C: string[]) => { g.save(); g.translate(x + 26, y + 20); g.rotate(a + wave(t, 1, ph) * 0.03); g.fillStyle = 'rgba(70,50,120,.32)'; g.beginPath(); g.roundRect(-w, -L, w * 2, L, w); g.fill(); g.restore(); g.save(); g.translate(x, y); g.rotate(a + wave(t, 1, ph) * 0.03); g.strokeStyle = '#4f8f5c'; g.lineWidth = 20; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 20); g.lineTo(-Math.sin(a) * 40, 700); g.stroke(); g.fillStyle = C[2]; g.beginPath(); g.roundRect(-w * 0.9, -L, w * 1.8, L, w); g.fill();
      const rows = Math.floor(L / 21), n = 18; for (let j = 0; j < rows; j++) { const v = (j + 0.5) / rows, rr = w * Math.min(1, (v * 9) ** 0.5, ((1 - v) * 9) ** 0.5); for (const th of R(n).map((i) => ((i + (j % 2) * 0.5) / n + t / n * 4) * TAU).sort((p, q) => Math.cos(p) - Math.cos(q))) { const z = Math.cos(th); if (z < 0.02) continue; const X = Math.sin(th) * rr, Y = -L + v * L, wv = pulse(t * 2, v + ph + Math.sin(th) * 0.08, 0.11), R0 = 15 * (0.55 + 0.45 * z) * (1 + wv * 0.25); g.fillStyle = C[3]; g.beginPath(); g.ellipse(X + 2, Y + 3, R0 * (0.4 + 0.6 * z), R0, 0, 0, TAU); g.fill(); g.fillStyle = mix(z * 0.5 - Math.sin(th) * 0.5 > 0.25 ? C[0] : C[1], '#fff6b0', wv); g.beginPath(); g.ellipse(X, Y, R0 * (0.38 + 0.56 * z), R0 * 0.9, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.arc(X - R0 * 0.25, Y - R0 * 0.35, R0 * 0.2 * z + 0.4, 0, TAU); g.fill(); } } g.restore(); };
    const B = ['#8fa6e8', '#5f76c9', '#34407f', '#2a3168'], Y = ['#ffe27a', '#f0bd3c', '#a8741a', '#8a5a12'];
    const lf = (x: number, y: number, a: number, L: number, c: string) => { g.save(); g.translate(x, y); g.rotate(a + wave(t, 1, x / 700) * 0.05); g.fillStyle = c; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(50, -L * 0.5, 0, -L); g.quadraticCurveTo(-30, -L * 0.5, 0, 0); g.fill(); g.restore(); };
    lf(1010, 1100, -0.7, 560, '#3f8a5a'); lf(1400, 1110, -0.5, 480, '#5fab6c'); lf(1660, 1110, 0.7, 600, '#3f8a5a');
    sp(1060, 760, 560, 62, -0.16, 0.2, Y); sp(1660, 800, 600, 62, 0.15, 0.6, Y); sp(1370, 880, 790, 78, 0, 0, B); lf(1260, 1120, -0.3, 420, '#5fab6c'); lf(1500, 1120, 0.34, 440, '#4a9a62');
  };
  return <Cv draw={draw} />;
};
