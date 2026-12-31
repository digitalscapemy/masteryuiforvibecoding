import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Ladang solar gurun dalam perspektif: panel padam dalam riak dan hidup semula; jejak merah dari penyongsang. */
const RND = (() => { const r = mulberry32(6); return Array.from({length: 4000}, () => r()); })();
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

export const Y357SolarFieldDropout: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0);
    const HZ = 380; let g = c.createLinearGradient(0, 0, 0, HZ); g.addColorStop(0, '#16315e'); g.addColorStop(0.6, '#c2718a'); g.addColorStop(1, '#ffc27a'); c.fillStyle = g; c.fillRect(0, 0, W, HZ);
    const sx = 1390, sy = 330; g = c.createRadialGradient(sx, sy, 10, sx, sy, 520); g.addColorStop(0, 'rgba(255,248,214,1)'); g.addColorStop(0.1, 'rgba(255,232,160,0.9)'); g.addColorStop(0.35, 'rgba(255,196,110,0.35)'); g.addColorStop(1, 'rgba(255,180,100,0)'); c.fillStyle = g; c.fillRect(0, 0, W, HZ + 200);
    for (let i = 0; i < 7; i++) { c.fillStyle = `rgba(255,214,190,${0.12 + 0.05 * Math.sin(TAU * (t + i * 0.2))})`; const y = 90 + i * 32, x = 200 + ((i * 377) % 1200) + 40 * Math.sin(TAU * (t + i * 0.13)); c.beginPath(); c.ellipse(x, y, 330 - i * 22, 9 + i, 0, 0, TAU); c.fill(); }
    c.fillStyle = '#7a4a6e'; c.beginPath(); c.moveTo(0, HZ); for (let i = 0; i <= 24; i++) c.lineTo(i * 80, HZ - 20 - 70 * Math.abs(Math.sin(i * 0.7) * Math.sin(i * 0.31 + 1))); c.lineTo(W, HZ); c.fill();
    c.fillStyle = '#5a3658'; c.beginPath(); c.moveTo(0, HZ); for (let i = 0; i <= 30; i++) c.lineTo(i * 64, HZ - 8 - 34 * Math.abs(Math.sin(i * 0.93 + 2))); c.lineTo(W, HZ); c.fill();
    g = c.createLinearGradient(0, HZ, 0, H); g.addColorStop(0, '#e8a06a'); g.addColorStop(0.3, '#b86f4a'); g.addColorStop(1, '#5d3330'); c.fillStyle = g; c.fillRect(0, HZ, W, H - HZ);
    for (let i = 0; i < 900; i++) { const z = 1 + 9 * RND[i], x = (RND[i + 900] - 0.5) * 5200, X = 960 + x / z, Y = HZ + 720 / z; if (X > 0 && X < W) { c.fillStyle = RND[i + 1800] > 0.5 ? 'rgba(255,214,160,0.35)' : 'rgba(80,40,40,0.3)'; c.fillRect(X, Y, 7 / z + 1, 3 / z + 1); } }
    const P = (x: number, z: number, h: number): [number, number] => [960 + x / z, HZ + (720 - h) / z];
    const pan = 0.9; // medan panel tetap; cahaya menyapu
    const rows = 13, cols = 14, w = 330, gap = 40;
    for (let r = rows - 1; r >= 0; r--) {
      const z = pan + r * 0.62 + r * r * 0.035;
      for (let q = 0; q < cols; q++) {
        const x = (q - cols / 2) * (w + gap) + 20, road = q === 6; if (road) continue;
        const d = Math.hypot((q - 6) * 1.1, r - 1) / 13, off = ss(0.1 + d * 0.34, 0.15 + d * 0.34, t) * (1 - ss(0.62 + d * 0.24, 0.68 + d * 0.24, t)), edge = Math.max(0, 1 - Math.abs(t - (0.125 + d * 0.34)) * 26), back = Math.max(0, 1 - Math.abs(t - (0.65 + d * 0.24)) * 22);
        const a = P(x, z, 60), b = P(x + w, z, 60), e = P(x + w, z + 0.36, 240), f = P(x, z + 0.36, 240); if (b[0] < -10 || a[0] > W + 10) continue;
        const s1 = P(x, z + 0.05, 0), s2 = P(x + w + 60, z + 0.05, 0), s3 = P(x + w + 60, z + 0.36, 0), s4 = P(x, z + 0.36, 0); c.fillStyle = 'rgba(50,22,34,0.42)'; c.beginPath(); c.moveTo(...s1); c.lineTo(...s2); c.lineTo(...s3); c.lineTo(...s4); c.fill();
        c.strokeStyle = '#3d2a3a'; c.lineWidth = 11 / z; for (const k of [0.2, 0.8]) { const u = P(x + w * k, z + 0.18, 150), v = P(x + w * k, z + 0.18, 0); c.beginPath(); c.moveTo(...u); c.lineTo(...v); c.stroke(); }
        const lt = 0.5 + 0.5 * Math.sin(TAU * (t * 2 - (q + r * 0.7) * 0.09)), G = c.createLinearGradient(f[0], f[1], b[0], b[1]); const on = 1 - off;
        G.addColorStop(0, `rgb(${40 + 150 * on * lt | 0},${54 + 110 * on * lt | 0},${88 + 90 * on | 0})`); G.addColorStop(0.5, `rgb(${22 + 14 * on | 0},${34 + 50 * on | 0},${58 + 110 * on | 0})`); G.addColorStop(1, `rgb(${16 + 14 * on | 0},${22 + 34 * on | 0},${42 + 80 * on | 0})`); c.fillStyle = G; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.lineTo(...e); c.lineTo(...f); c.fill();
        if (edge > 0) { c.fillStyle = `rgba(255,60,60,${edge * 0.85})`; c.fill(); } if (back > 0) { c.fillStyle = `rgba(120,255,214,${back * 0.75})`; c.fill(); }
        c.strokeStyle = `rgba(200,224,255,${0.2 + 0.3 * on})`; c.lineWidth = Math.max(0.7, 2.6 / z); c.beginPath(); for (let k = 1; k < 6; k++) { const m = k / 6; c.moveTo(a[0] + (b[0] - a[0]) * m, a[1]); c.lineTo(f[0] + (e[0] - f[0]) * m, f[1]); } for (let k = 1; k < 3; k++) { const m = k / 3; c.moveTo(a[0] + (f[0] - a[0]) * m, a[1] + (f[1] - a[1]) * m); c.lineTo(b[0] + (e[0] - b[0]) * m, b[1] + (e[1] - b[1]) * m); } c.stroke();
        c.strokeStyle = '#e9eef6'; c.lineWidth = Math.max(1, 6 / z); c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.lineTo(...e); c.lineTo(...f); c.closePath(); c.stroke();
      }
      // kotak penyongsang di lorong tengah
      if (r % 3 === 1) { const a = P(-110, z, 0), b = P(90, z, 260), hot = Math.max(0, Math.sin(TAU * t * 6)) * ss(0.06, 0.12, t) * (1 - ss(0.6, 0.66, t)); c.fillStyle = '#efe6da'; c.fillRect(a[0], b[1], b[0] - a[0], a[1] - b[1]); c.fillStyle = '#b9a999'; c.fillRect(a[0] + (b[0] - a[0]) * 0.7, b[1], (b[0] - a[0]) * 0.3, a[1] - b[1]); c.fillStyle = '#3d2a3a'; c.fillRect(a[0] + 18 / z, b[1] + 40 / z, 90 / z, 60 / z); const X = a[0] + 62 / z, Y = b[1] + 150 / z, q = c.createRadialGradient(X, Y, 0, X, Y, 170 / z), k = ss(0.06, 0.12, t) * (1 - ss(0.6, 0.66, t)); q.addColorStop(0, k > 0.5 ? `rgba(255,50,50,${0.4 + 0.6 * hot})` : 'rgba(90,255,180,0.8)'); q.addColorStop(1, 'rgba(255,50,50,0)'); c.fillStyle = q; c.fillRect(X - 170 / z, Y - 170 / z, 340 / z, 340 / z); }
    }
  }, [t]);
  return <AbsoluteFill style={{background: '#16315e'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
