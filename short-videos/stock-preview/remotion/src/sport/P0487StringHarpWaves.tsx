import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, W} from '../lib';
import {mod, lerp, clamp, ss, mix, rgba, arr, pts, Cv, glow, vig, strokeP} from './bm';

export const P0487StringHarpWaves: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = '#020a05'; c.fillRect(0, 0, W, H); glow(c, 960, 480, 1100, '#0c5a2c', 0.45); c.strokeStyle = 'rgba(70,255,140,.12)'; c.lineWidth = 2; for (let i = 0; i <= 16; i++) { c.beginPath(); c.moveTo(i * 120, 0); c.lineTo(i * 120, H); c.stroke(); } for (let i = 0; i <= 9; i++) { c.beginPath(); c.moveTo(0, i * 120); c.lineTo(W, i * 120); c.stroke(); } for (let i = 0; i < 96; i++) { c.fillStyle = 'rgba(70,255,140,.25)'; c.fillRect(i * 20, 596, 2, 9); }
    c.globalCompositeOperation = 'lighter'; const X = 960, Y = 455, RXx = 830, RYy = 330, N = 11; const gl = (d: string, col: string, a: number, w: number) => { strokeP(c, d, rgba(col, 0.07 * a), w * 8); strokeP(c, d, rgba(col, 0.2 * a), w * 3.4); strokeP(c, d, rgba(mix(col, '#ffffff', 0.4), 0.95 * a), w); };
    const ho = (k: number) => pts(arr(90, (i) => { const a = (i / 90) * TAU; return [X + Math.cos(a) * RXx * k * (1 - 0.06 * Math.cos(a)), Y + Math.sin(a) * RYy * k]; })); gl(ho(1.045), '#3dff8a', 1, 9); gl(ho(1), '#3dff8a', 0.5, 2.5);
    for (let i = 0; i < N; i++) { const v = ((i + 0.5) / N - 0.5) * 2 * 0.93, w = Math.sqrt(1 - v * v) * RXx * 0.985, y = Y + v * RYy, m = 1 + (i % 6), fq = 6 + ((i * 5) % 7) * 2, pk = pulse(mod(t * 2), mod(i / N * 0.9), 0.16) + 0.45 * pulse(mod(t * 2 + 0.5), mod(i / N * 0.9), 0.3), A = 36 * pk, col = mix('#3dff8a', '#d6ff5a', i / N); for (let g = 0; g < 5; g++) { const ph = Math.cos(TAU * (fq * t * 2 + g * 0.1)); gl(pts(arr(80, (j) => [X - w + (j / 79) * 2 * w, y + A * ph * Math.sin((j / 79) * Math.PI * m)]), false), col, g ? 0.1 + 0.12 * pk : 0.45 + 0.55 * clamp(pk), g ? 1.5 : 3); } }
    const k = mod(t * 2 + 0.0), sy = Y + (mod(k / 0.9) < 1 ? lerp(-1, 1, clamp(k / 0.82)) : 1) * RYy * 0.93; glow(c, X - 320, sy, 110, '#eaffc0', 0.85 * (1 - ss(0.82, 0.92, k)) * ss(0, 0.04, k)); const sc = mod(t * 2) * (W + 300); const g = c.createLinearGradient(sc - 300, 0, sc, 0); g.addColorStop(0, 'rgba(80,255,150,0)'); g.addColorStop(1, 'rgba(80,255,150,.12)'); c.fillStyle = g; c.fillRect(sc - 300, 0, 300, H); c.globalCompositeOperation = 'source-over'; for (let i = 0; i < 270; i++) { c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(0, i * 4, W, 1.5); } vig(c, 0.6);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
