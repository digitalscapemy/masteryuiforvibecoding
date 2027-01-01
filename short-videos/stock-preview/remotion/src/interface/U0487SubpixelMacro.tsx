// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

/** subpiksel skrin dari dekat | piksel terpadam dan menyala membentuk lengkung | skrin | makro | makro mozek cahaya | merah, hijau, biru | penuh */
export const U0487SubpixelMacro: React.FC = () => {
  const t = useT();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    c.fillStyle = '#040406'; c.fillRect(0, 0, W, H); const PW = 80, PH = 80;
    for (let j = -1; j < 14; j++) for (let i = -1; i < 25; i++) { const x = i * PW, y = j * PH, u = i / 24, v = j / 13, cv = 0.5 + 0.26 * Math.sin(TAU * (u * 1 + t)) + 0.1 * Math.sin(TAU * (u * 2 - t)), d = v - cv, on = cl(0.5 + d * 7), ed = Math.exp(-((d * 9) ** 2)), hue = [0.55 + 0.45 * Math.sin(TAU * (u + t)), 0.5 + 0.45 * Math.sin(TAU * (v * 0.7 - t + 0.3)), 0.6 + 0.4 * Math.sin(TAU * (u * 0.8 + v * 0.5 + 0.6 + t))];
      [['255,64,52', 0], ['70,255,120', 1], ['70,120,255', 2]].forEach(([k, s]) => { const b = Math.min(1, on * hue[s] + ed * 0.9), X = x + 8 + s * 24, w = 17, h = 64; c.fillStyle = '#0d0d12'; c.beginPath(); c.roundRect(X, y + 8, w, h, 8); c.fill(); if (b > 0.03) { const g = c.createRadialGradient(X + w / 2, y + 40, 2, X + w / 2, y + 40, 46); g.addColorStop(0, `rgba(${k},${0.42 * b})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(X - 36, y - 6, w + 72, 92); c.fillStyle = `rgba(${k},${b})`; c.beginPath(); c.roundRect(X, y + 8, w, h, 8); c.fill(); c.fillStyle = `rgba(255,255,255,${0.5 * b})`; c.beginPath(); c.roundRect(X + 5, y + 16, 5, h - 22, 2.5); c.fill(); } }); }
  });
  return (
    <AbsoluteFill style={{background: '#040406'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
    </AbsoluteFill>
  );
};
