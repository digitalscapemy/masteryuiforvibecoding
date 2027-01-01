import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Digit bitmap 5×7. */
const BM: Record<number, string[]> = {2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Sel "2028": [lajur 0..22, baris 0..6, digit]. */
const CELLS = [2, 0, 2, 8].flatMap((d, n) => BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[n * 6 + i, j, n]] : []))));
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), s = Math.max(1, useVideoConfig().width / W) * 2;
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(s, 0, 0, s, 0, 0); c.clearRect(0, 0, W, H); draw(c); });
  return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const ON = (() => { const s = new Set<string>(); CELLS.forEach(([i, j]) => { s.add(`${i + 5},${j + 7}`); }); return s; })();
/** Medan kiub isometrik naik turun dalam ombak membentuk 2028. */
export const N0786VoxelWaves: React.FC = () => {
  const t = useT();
  const draw = (c: CanvasRenderingContext2D) => { const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#4a2490'); g.addColorStop(1, '#1c0d3c'); c.fillStyle = g; c.fillRect(0, 0, W, H); const w = 57, h = 32, NX = 46, NY = 44;
    for (let s = 0; s < NX + NY; s++) for (let i = Math.max(0, s - NY + 1); i <= Math.min(NX - 1, s); i++) { const j = s - i, X = i - 7, Y = j - 12; const px = 960 + (X - Y - 6) * w, py = 540 + (X + Y - 26) * h + 20; if (px < -90 || px > W + 90 || py < -60 || py > H + 260) continue; const on = ON.has(`${X},${Y}`), v = 0.5 + 0.5 * Math.sin(TAU * (t * 2 - (X + Y) / 22)), z = on ? 58 + v * 30 : 2 + v * 30, x = px, y = py - z; const T = on ? [255, 206 + v * 30, 160 + v * 40] : [84 + v * 60, 44 + v * 26, 170 + v * 44]; const f = (m: number) => `rgb(${T.map((q) => (q * m) | 0).join(',')})`; const D = on ? 130 : 110; c.fillStyle = f(on ? 0.42 : 0.5); c.beginPath(); c.moveTo(x - w, y); c.lineTo(x, y + h); c.lineTo(x, y + h + D); c.lineTo(x - w, y + D); c.fill(); c.fillStyle = f(0.72); c.beginPath(); c.moveTo(x + w, y); c.lineTo(x, y + h); c.lineTo(x, y + h + D); c.lineTo(x + w, y + D); c.fill(); c.fillStyle = f(1); c.beginPath(); c.moveTo(x, y - h); c.lineTo(x + w, y); c.lineTo(x, y + h); c.lineTo(x - w, y); c.fill(); c.strokeStyle = on ? 'rgba(255,255,235,0.8)' : 'rgba(220,180,255,0.22)'; c.lineWidth = 2; c.stroke(); } };
  return (
    <AbsoluteFill style={{background: '#2a1550'}}>
<Cv draw={draw} />
    </AbsoluteFill>
  );
};
