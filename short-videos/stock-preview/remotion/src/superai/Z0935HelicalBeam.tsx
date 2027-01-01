// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lgr(c, 0, 0, 0, H, [[0, '#0a0c22'], [0.62, '#171a42'], [0.63, '#23264a'], [1, '#0c0d1e']]); c.fillRect(0, 0, W, H); for (let j = 0; j < 9; j++) for (let i = -12; i < 13; i++) { const z = j / 8, y = 700 + z * z * 360, k = 0.5 + z * 1.1; c.fillStyle = 'rgba(8,9,26,.9)'; c.beginPath(); c.ellipse(960 + i * 100 * k + (j % 2) * 0, y, 7 * k, 3 * k, 0, 0, TAU); c.fill(); }
  const Y = 560, X0 = 150, X1 = 1770, rd = (x) => 78 + 44 * Math.cos(TAU * (x - 330) / 630), ph = (x) => TAU * ((x - X0) / 330 - 2 * t); c.save(); c.translate(0, 860); c.scale(1, 0.13); for (let i = 0; i < 9; i++) glow(c, 200 + i * 190, 0, 300, i % 2 ? '255,110,190' : '90,150,255', 0.3); c.restore();
  const lens = (x, h, half) => { c.fillStyle = '#3a3f66'; if (half === 0) { c.fillRect(x - 11, Y + h, 22, 840 - Y - h); c.fillRect(x - 60, 836, 120, 20); c.fillStyle = '#59608f'; c.fillRect(x - 60, 836, 120, 5); c.fillRect(x - 11, Y + h, 6, 840 - Y - h); } c.strokeStyle = '#59608f'; c.lineWidth = 15; c.beginPath(); c.ellipse(x, Y, 42, h, 0, half === 0 ? Math.PI / 2 : -Math.PI / 2, half === 0 ? Math.PI * 1.5 : Math.PI / 2); c.stroke(); if (half === 0) { c.fillStyle = lgr(c, x - 40, 0, x + 40, 0, [[0, 'rgba(190,220,255,.3)'], [0.5, 'rgba(190,220,255,.06)'], [1, 'rgba(190,220,255,.28)']]); c.beginPath(); c.ellipse(x, Y, 40, h - 5, 0, 0, TAU); c.fill(); } else { c.strokeStyle = 'rgba(230,240,255,.5)'; c.lineWidth = 4; c.beginPath(); c.ellipse(x, Y, 34, h - 16, 0, -1.2, -0.2); c.stroke(); } }, LS = [[330, 168], [960, 168], [1590, 168]]; LS.forEach(([x, h]) => lens(x, h, 0));
  c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; const S = []; for (let k = 0; k < 3; k++) for (let x = X0; x < X1; x += 9) { const a = ph(x) + k * TAU / 3, b = ph(x + 10) + k * TAU / 3; S.push([Math.sin(a), x, Y - Math.cos(a) * rd(x), x + 10, Y - Math.cos(b) * rd(x + 10), k]); } S.sort((m, n) => m[0] - n[0]);
  for (const [z, x, y, x2, y2, k] of S) { const d = 0.5 + 0.5 * z, col = [[90, 160, 255], [255, 110, 190], [190, 140, 255]][k], e = Math.min(1, (x - X0) / 120, (X1 - x) / 120); for (const [w, a] of [[26, 0.05], [9 + 5 * d, 0.22 + 0.4 * d], [3, 0.35 + 0.65 * d]]) { c.strokeStyle = w === 3 ? `rgba(255,255,255,${a * e * (0.4 + 0.6 * d)})` : `rgba(${col.join(',')},${a * e})`; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke(); } }
  for (let i = 0; i < 15; i++) { const u = fr(t * 2 + i / 15), x = lp(X0, X1, u), k = i % 3, a = ph(x) + k * TAU / 3, y = Y - Math.cos(a) * rd(x), d = 0.5 + 0.5 * Math.sin(a), e = Math.sin(Math.PI * u); glow(c, x, y, 50 + 34 * d, ['90,160,255', '255,110,190', '190,140,255'][k], 0.9 * e); c.fillStyle = `rgba(255,255,255,${e})`; c.beginPath(); c.arc(x, y, 6 + 5 * d, 0, TAU); c.fill(); } c.strokeStyle = 'rgba(190,200,255,.25)'; c.lineWidth = 3; c.beginPath(); c.moveTo(X0, Y); c.lineTo(X1, Y); c.stroke(); c.globalCompositeOperation = 'source-over'; LS.forEach(([x, h]) => lens(x, h, 1));
  for (const [x, s] of [[X0 - 30, 1], [X1 + 30, -1]]) { c.fillStyle = lgr(c, 0, Y - 90, 0, Y + 90, [[0, '#7d86b8'], [0.3, '#454c78'], [1, '#1d2142']]); c.fillRect(s > 0 ? -20 : x - 20, Y - 84, s > 0 ? x + 40 : W - x + 60, 168); c.fillStyle = '#14172f'; c.fillRect(s > 0 ? x + 12 : x - 30, Y - 66, 18, 132); c.fillStyle = '#9aa4dc'; c.fillRect(s > 0 ? -20 : x - 20, Y - 84, s > 0 ? x + 40 : W - x + 60, 6); c.fillRect(s > 0 ? 60 : x + 20, Y + 84, 40, 190); }
};

/** alur laser berpilin dengan tompok cahaya: pilinan berputar maju. */
export const Z0935HelicalBeam: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
