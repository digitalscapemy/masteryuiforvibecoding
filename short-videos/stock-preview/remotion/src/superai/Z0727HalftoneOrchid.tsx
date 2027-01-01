import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** orkid terbentuk daripada titik membesar | titik berombak */
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

const draw0 = (c: CanvasRenderingContext2D, t: number) => {
c.fillStyle = '#fbeef2'; c.fillRect(0, 0, W, H); const CX = 1290, CY = 480, br = 1 + 0.03 * wave(t, 2), sw = 0.05 * wave(t, 1);
const pet = (x: number, y: number, a: number, l: number, w: number, o = 0) => { const X = x * Math.cos(a) + y * Math.sin(a), Y = -x * Math.sin(a) + y * Math.cos(a), u = (X - o) / l; if (u < 0 || u > 1) return [-1, 0]; const h = w * Math.sin(Math.PI * u ** 0.75) ** 0.8; return [1 - Math.abs(Y) / h, u]; };
const S0 = 17; for (let j = -4; j < 92; j++) for (let i = -40; i < 130; i++) { const a = 0.35, gx = i * S0, gy = j * S0, X = gx * Math.cos(a) - gy * Math.sin(a) + 300, Y = gx * Math.sin(a) + gy * Math.cos(a) - 300; if (X < -20 || X > W + 20 || Y < -20 || Y > H + 20) continue;
  const x0 = (X - CX) / br, y0 = (Y - CY) / br, x = x0 * Math.cos(sw) + y0 * Math.sin(sw), y = -x0 * Math.sin(sw) + y0 * Math.cos(sw); let v = 0.1 + 0.05 * Math.sin((X + Y) / 160 - TAU * t), col = '#f2b6cb', wv = 0.9 + 0.13 * Math.cos(Math.hypot(x, y) / 46 - TAU * t * 3);
  for (const q of [-Math.PI / 2, 0.66, Math.PI - 0.66]) { const [e, u] = pet(x, y, q, 330, 112); if (e > 0) { v = (0.42 + 0.42 * u) * Math.min(1, e * 5); col = '#e0448a'; } } for (const q of [-0.16, Math.PI + 0.16]) { const [e, u] = pet(x, y, q, 360, 205); if (e > 0) { v = (0.95 - 0.5 * Math.min(1, e * 1.3) + 0.2 * Math.sin(e * 16)) * Math.min(1, e * 7) + 0.06 * u; col = '#c21b6e'; } }
  const [e, u] = pet(x, y, Math.PI / 2, 215, 100); if (e > 0) { v = 1.02 - e * 0.3; col = u < 0.3 ? '#f0a51f' : '#5a0f3a'; if (Math.sin(x / 9) * Math.sin(y / 9) > 0.5) col = '#ffb9d3'; } if (Math.hypot(x, y - 8) < 46) { v = 0.9; col = Math.hypot(x, y - 8) < 22 ? '#fbeef2' : '#f0a51f'; }
  const sx = CX + 90 * Math.sin((Y - CY) / 420) - 20; if (Y > CY + 210 && Math.abs(X - sx) < 24) { v = 0.85; col = '#3f7a4a'; } const [b1] = pet(X - (sx + 10), Y - (CY + 470), -0.5, 250, 46), [b2] = pet(X - (sx - 10), Y - (CY + 500), Math.PI + 0.45, 260, 46); if (b1 > 0 || b2 > 0) { v = 0.55 + 0.35 * Math.max(b1, b2); col = '#3f7a4a'; }
  c.fillStyle = col; c.beginPath(); c.arc(X, Y, Math.max(0.5, S0 * 0.62 * Math.sqrt(Math.max(0, v)) * wv), 0, TAU); c.fill(); }
};

export const Z0727HalftoneOrchid: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
