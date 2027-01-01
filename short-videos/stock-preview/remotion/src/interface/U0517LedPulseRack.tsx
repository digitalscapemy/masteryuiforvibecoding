// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;

/** lampu rak membentuk denyut garis | denyut berlari merentas lampu | rak gelap | depan | matriks titik | hijau, hitam | bawah */
export const U0517LedPulseRack: React.FC = () => {
  const t = useT();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    c.fillStyle = '#060a0c'; c.fillRect(0, 0, W, H);
    const RW = 384, pf = (u) => { const q = fr(u * 2) ; const g = (a, w, h) => h * Math.exp(-(((q - a) / w) ** 2)); return g(0.3, 0.035, 0.1) - g(0.43, 0.014, 0.14) + g(0.47, 0.016, 0.56) - g(0.51, 0.016, 0.3) + g(0.68, 0.05, 0.16); };
    for (let r = 0; r < 5; r++) { const x = r * RW; const g = c.createLinearGradient(x, 0, x + RW, 0); g.addColorStop(0, '#10171b'); g.addColorStop(0.5, '#182127'); g.addColorStop(1, '#0c1215'); c.fillStyle = g; c.fillRect(x + 7, 0, RW - 14, H); c.fillStyle = '#04070899'; c.fillRect(x, 0, 7, H); for (let j = 0; j < 9; j++) { c.fillStyle = '#05080a'; c.fillRect(x + 18, j * 120 + 112, RW - 36, 7); c.fillStyle = '#26323a'; c.fillRect(x + 18, j * 120 + 2, RW - 36, 2); } }
    for (let j = 0; j < 45; j++) { if (j % 5 === 4) continue; for (let i = 0; i < 80; i++) { const ic = i % 16; if (ic === 0 || ic === 15) continue; const x = i * 24 + 12, y = j * 24 + 18, u = x / W, v = 0.6 - y / H, h = pf(u), h2 = pf(u + 0.012), d = Math.min(Math.abs(v - h), Math.abs(v - h2), (v - h) * (v - h2) < 0 ? 0 : 9), hd = fr(t * 2 - u), tr = Math.exp(-hd * 2.6), on = Math.exp(-((d / 0.017) ** 2)) * (0.1 + 0.9 * tr), rn = mulberry32(i * 31 + j * 7)(), id = 0.1 + 0.12 * (Math.sin(TAU * (t * (2 + Math.floor(rn * 4)) + rn * 7)) > 0.5 ? 1 : 0), b = Math.min(1, Math.max(on, id));
      if (on > 0.25) { const g = c.createRadialGradient(x, y, 1, x, y, 26); g.addColorStop(0, `rgba(80,255,160,${0.55 * on})`); g.addColorStop(1, 'rgba(80,255,160,0)'); c.fillStyle = g; c.fillRect(x - 26, y - 26, 52, 52); } c.fillStyle = on > 0.25 ? `rgb(${Math.round(90 + 150 * on)},255,${Math.round(150 + 80 * on)})` : rn > 0.86 ? `rgba(255,180,70,${b + 0.12})` : `rgba(70,220,150,${b})`; c.beginPath(); c.arc(x, y, 4.2 + 3.4 * on, 0, TAU); c.fill(); } }
  });
  return (
    <AbsoluteFill style={{background: '#060a0c'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
    </AbsoluteFill>
  );
};
