// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';


/** panel berlubang dengan cahaya bergerak | cahaya menyapu belakang lubang | muka rak | makro | op art | jingga, hitam | penuh */
export const U0532VentPerforation: React.FC = () => {
  const t = useT();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    c.fillStyle = '#0d0b0a'; c.fillRect(0, 0, W, H); const s = 44, hx3 = s * 0.866;
    const l1 = [960 + 820 * Math.cos(TAU * t), 540 + 360 * Math.sin(TAU * t * 2)], l2 = [960 - 760 * Math.cos(TAU * t + 0.9), 540 + 420 * Math.sin(TAU * t + 2)];
    for (let j = -1; j < 30; j++) for (let i = -1; i < 46; i++) { const x = i * s + (j % 2 ? s / 2 : 0), y = j * hx3 + 6, d1 = Math.hypot(x - l1[0], y - l1[1]), d2 = Math.hypot(x - l2[0], y - l2[1]), rp = Math.sin(TAU * (Math.hypot(x - 960, y - 540) / 520 - t * 2)), v = Math.min(1, 1.25 * Math.exp(-d1 * d1 / 130000) + 0.85 * Math.exp(-d2 * d2 / 90000) + 0.1 + 0.07 * rp), r = 6.5 + 12 * (0.5 + 0.5 * Math.sin(TAU * (x / 1500 + y / 1900 - t))) * 0.45 + 6 * v;
      c.fillStyle = '#2b2522'; c.beginPath(); c.arc(x, y - 1.6, r + 2.4, 0, TAU); c.fill(); c.fillStyle = '#000'; c.beginPath(); c.arc(x, y + 1.2, r + 1, 0, TAU); c.fill(); c.fillStyle = `rgb(${Math.round(36 + 219 * v)},${Math.round(14 + 150 * v * v)},${Math.round(8 + 70 * v * v * v)})`; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); if (v > 0.55) { const dx = (x - l1[0]) / 60, dy = (y - l1[1]) / 60; c.fillStyle = `rgba(255,240,200,${(v - 0.55) * 1.4})`; c.beginPath(); c.arc(x - Math.max(-3, Math.min(3, dx)), y - Math.max(-3, Math.min(3, dy)), r * 0.5, 0, TAU); c.fill(); } }
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(0,0,0,0.35)'); g.addColorStop(0.3, 'rgba(0,0,0,0)'); g.addColorStop(0.7, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.45)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  });
  return (
    <AbsoluteFill style={{background: '#0b0908'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
    </AbsoluteFill>
  );
};
