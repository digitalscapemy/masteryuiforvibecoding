import React, {useEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Harmonograf: lengkung pereda yang halus bermorf; titik pen beredar sepanjang garis pada kertas ivori. */
const N = 5200;
export const W467Harmonograph: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return; const c = cv.getContext('2d', {willReadFrequently: true}); if (!c) return; const K = cv.width / W; c.setTransform(K, 0, 0, K, 0, 0);
    c.fillStyle = '#f7f1e3'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(700, 540, 200, 900, 540, 1250); g.addColorStop(0, 'rgba(255,255,255,.7)'); g.addColorStop(1, 'rgba(190,170,130,.38)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(120,150,130,.13)'; c.lineWidth = 1.4; c.beginPath(); for (let x = 40; x < W; x += 40) { c.moveTo(x, 0); c.lineTo(x, H); } for (let y = 20; y < H; y += 40) { c.moveTo(0, y); c.lineTo(W, y); } c.stroke();
    const p1 = TAU * t, p2 = 0.9 * wave(t, 1, 0.2), p3 = 1.1 * wave(t, 1, 0.55), CX = 720, CY = 540;
    const f = (i: number) => { const s = (i / N) * TAU * 25, e = Math.exp(-s * 0.0125), x = Math.sin(s * 2.004 + p2 * 0.8) * 0.62 + Math.sin(s * 3.003 + p3 * 0.6) * 0.42, y = Math.sin(s * 3.001 + 1.57 - p3 * 0.6) * 0.62 + Math.cos(s * 2 - p2 * 0.7) * 0.42; void p1; return [CX + x * 500 * e, CY + y * 420 * e]; };
    const B = 65; c.lineJoin = 'round'; c.lineCap = 'round';
    for (let b = 0; b < B; b++) { const u = b / B; c.beginPath(); for (let i = Math.floor(u * N); i <= Math.floor(((b + 1) / B) * N); i++) { const q = f(i); c.lineTo(q[0], q[1]); } const m = 0.5 + 0.5 * Math.sin(TAU * (u * 1.5 - t)); c.strokeStyle = `rgba(${Math.round(18 + 84 * m)},${Math.round(92 - 48 * m)},${Math.round(74 + 62 * m)},${0.5 + 0.35 * (1 - u)})`; c.lineWidth = 2.5 - 1.1 * u; c.stroke(); }
    // pen: jejak menyala
    for (let k = 0; k < 3; k++) { const u = (t + k / 3) % 1, i0 = u * (N - 2), a = Math.sin(Math.PI * u); for (let j = 60; j >= 0; j--) { const q = f(Math.max(0, i0 - j * 1.5)); c.fillStyle = `rgba(214,60,52,${(1 - j / 60) * 0.7 * a})`; c.beginPath(); c.arc(q[0], q[1], 5 * (1 - j / 80), 0, TAU); c.fill(); } const q = f(i0); c.fillStyle = `rgba(214,60,52,${a})`; c.beginPath(); c.arc(q[0], q[1], 11, 0, TAU); c.fill(); c.fillStyle = `rgba(255,255,255,${0.85 * a})`; c.beginPath(); c.arc(q[0] - 3, q[1] - 3, 3.4, 0, TAU); c.fill(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#f7f1e3'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
