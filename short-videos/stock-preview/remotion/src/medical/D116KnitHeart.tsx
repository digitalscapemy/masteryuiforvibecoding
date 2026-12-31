import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kain kait: jahitan V oat dengan hati merah yang membonjol ikut degup, barisan bunga salji kecil di tepi. */
const SW = 48, SH = 38, C = 44, RW = 34, R = mulberry32(116);
const TONE = Array.from({length: C * RW}, () => R());
const heart = (x: number, y: number) => { const a = Math.abs(x) / 4.1, b = -(y + 3.2) / 4.3; return a < 2 && b < Math.sqrt(1 - (a - 1) ** 2) && b > -2.7 * Math.sqrt(1 - Math.sqrt(a / 2)); };
const beat = (x: number) => { const u = ((x % 1) + 1) % 1; return Math.exp(-(((u - 0.3) / 0.11) ** 2)) + 0.5 * Math.exp(-(((u - 0.54) / 0.1) ** 2)); };
export const D116KnitHeart: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round';
    g.fillStyle = '#7d6a58'; g.fillRect(0, 0, W, H);
    const b = beat(t * 6);
    const warp = (x: number, y: number) => { // bonjolan denyut + kain beralun
      const dx = x - W / 2, dy = y - H / 2, r = Math.hypot(dx, dy), k = 0.11 * beat(t * 6 - r / 3200) * Math.exp(-((r / 430) ** 2));
      return [x + dx * k + 6 * Math.sin(TAU * (y / 700 + t)), y + dy * k + 5 * Math.sin(TAU * (x / 900 - t)), k];
    };
    for (let r = 0; r < RW; r++) for (let c = 0; c < C; c++) {
      const x = (c - C / 2 + 0.5) * SW + W / 2, y = (r - RW / 2 + 0.5) * SH + H / 2, gx = c - C / 2 + 0.5, gy = (r - RW / 2 + 0.5) * (SH / SW), h = heart(gx, gy), n = TONE[r * C + c];
      const band = Math.abs(gx) > 14.4 && Math.abs(gx) < 20.6, mot = band && (() => { const m = Math.abs(Math.round(Math.abs(gx) - 17.5)), k = (r + 3) % 10; return m + Math.abs(k - 5) === 3 || (k === 5 && m < 2) || (k === 0 && m % 2 === 0); })();
      const edge = h ? Math.max(0, 1 - Math.hypot(gx / 8, gy / 7.4)) : 0;
      const [px, py, k] = warp(x, y), z = 1 + k * 1.1, lit = 1 + 0.5 * k * 6 * (gx < 0 ? 0.5 : 0) + 0.05 * Math.sin(TAU * (x / 900 - t));
      const base = h ? [206, 38, 54] : mot ? [196, 92, 88] : [236, 222, 200];
      const col = (f: number) => `rgb(${base.map((v) => Math.round(Math.min(255, v * f * lit * (0.93 + 0.1 * n) + edge * 12))).join()})`;
      for (const s of [-1, 1]) {
        g.save(); g.translate(px + s * SW * 0.235 * z, py); g.rotate(s * -0.52 + (n - 0.5) * 0.08); g.scale(z, z);
        g.fillStyle = 'rgba(40,20,16,0.42)'; g.beginPath(); g.ellipse(2, 5, 12.5, 26, 0, 0, TAU); g.fill();
        g.fillStyle = col(0.72); g.beginPath(); g.ellipse(0, 0, 12.5, 26, 0, 0, TAU); g.fill();
        g.fillStyle = col(0.96); g.beginPath(); g.ellipse(-1.6, -1.5, 9.4, 23, 0, 0, TAU); g.fill();
        g.strokeStyle = col(0.66); g.lineWidth = 1.7; g.beginPath(); for (let i = -2; i <= 2; i++) { g.moveTo(-8, i * 9 + 3); g.quadraticCurveTo(0, i * 9 - 5, 8, i * 9 - 6); } g.stroke();
        g.strokeStyle = col(1.2); g.lineWidth = 2; g.beginPath(); g.moveTo(-5.5, -14); g.quadraticCurveTo(-7.5, 0, -5, 13); g.stroke();
        g.restore();
      }
    }
    let q = g.createRadialGradient(W / 2 - 160, H / 2 - 190, 60, W / 2, H / 2, 1120); q.addColorStop(0, `rgba(255,236,206,${0.2 + 0.1 * b})`); q.addColorStop(0.45, 'rgba(255,236,206,0)'); q.addColorStop(1, 'rgba(52,26,20,0.55)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#7d6a58'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
