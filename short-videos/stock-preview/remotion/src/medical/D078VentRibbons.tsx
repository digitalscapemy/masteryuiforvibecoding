import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
/** Canvas deterministik 4K, unit lukisan 1920x1080. */
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c); c.restore(); });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};

/** Gelombang ventilator sebagai lapisan reben dalam ruang: setiap baris satu nafas yang bergerak ke belakang. */
const wv = (x: number) => { const p = mod(x); return p < 0.36 ? Math.pow(Math.sin((p / 0.36) * 1.5708), 0.7) : p < 0.44 ? 1 : Math.exp(-(p - 0.44) * 9) * (1 - Math.pow((p - 0.44) / 0.56, 6)); };
export const D078VentRibbons: React.FC = () => {
  const t = useT();
  const draw = (c: CanvasRenderingContext2D) => {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#070818'); g.addColorStop(0.45, '#1a1244'); g.addColorStop(1, '#05060f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const gl = c.createRadialGradient(960, 420, 0, 960, 420, 900); gl.addColorStop(0, 'rgba(180,70,220,.4)'); gl.addColorStop(1, 'rgba(60,60,200,0)'); c.fillStyle = gl; c.fillRect(0, 0, W, H);
    const n = 40, sh = mod(t * 8);
    for (let j = 0; j < n; j++) { const z = n - j - sh, d = 1 / (0.5 + z * 0.115), y0 = 330 + 330 * d * 1.02, f = Math.min(1, (n - z) / 8) * Math.min(1, z / 1.5 + 0.15), k = 1 - z / n, amp = (120 + 30 * Math.sin(TAU * (z / 8 + t * 0))) * d;
      const pt: [number, number][] = []; for (let i = 0; i <= 150; i++) { const u = (i / 150) * 2 - 1, x = 960 + u * 1350 * Math.max(0.55, d * 0.9), ph = u * 1.6 - t * 3 + z * 0.03; pt.push([x, y0 - wv(ph) * amp * (0.75 + 0.25 * Math.sin(TAU * (u * 0.5 + t)))]); }
      c.beginPath(); pt.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.lineTo(pt[150][0], y0 + 90 * d); c.lineTo(pt[0][0], y0 + 90 * d); c.closePath(); const fg = c.createLinearGradient(0, y0 - amp, 0, y0 + 60 * d); fg.addColorStop(0, `rgba(${Math.round(40 + 150 * (1 - k))},${Math.round(40 + 90 * k)},${Math.round(150 + 60 * k)},${0.55 * f})`); fg.addColorStop(1, `rgba(8,8,28,${0.95 * f})`); c.fillStyle = fg; c.fill();
      const lg = c.createLinearGradient(0, 0, W, 0); lg.addColorStop(0, `rgba(80,240,255,${f})`); lg.addColorStop(0.5, `rgba(190,150,255,${f})`); lg.addColorStop(1, `rgba(255,80,190,${f})`); c.beginPath(); pt.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.lineJoin = 'round'; c.globalAlpha = 0.22; c.strokeStyle = lg; c.lineWidth = 9 * d; c.stroke(); c.globalAlpha = 1; c.lineWidth = Math.max(1.2, 2.6 * d); c.stroke(); }
    const r = mulberry32(6); for (let i = 0; i < 110; i++) { const p = mod(r() + t * (1 + Math.floor(r() * 2))), x = r() * W, y = 560 - p * 560, s = 0.8 + r() * 2.2; c.fillStyle = `rgba(210,190,255,${0.65 * Math.sin(Math.PI * p)})`; c.beginPath(); c.arc(x + 24 * wave(t, 1, r()), y, s, 0, 7); c.fill(); }
  };
  return <AbsoluteFill style={{background: '#070818'}}><Cv draw={draw} /></AbsoluteFill>;
};
