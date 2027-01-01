// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const N = 11, X = 960, BY = 900;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lgr(c, 0, 0, 0, H, [[0, '#0a0620'], [0.8, '#1a0f3a'], [1, '#06040f']]); c.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) glow(c, 960 + 800 * Math.sin(TAU * (t + i / 9)) * (0.4 + 0.6 * hs(i, 1)), 500 + 320 * Math.cos(TAU * (t + hs(i, 2))), 420, i % 2 ? '110,70,220' : '40,140,110', 0.13);
  c.fillStyle = '#05030d'; c.fillRect(0, 930, W, 150); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
  for (let i = 0; i < N; i++) { const q = i / (N - 1), x0 = X + (q - 0.5) * 560, x1 = X + (q - 0.5) * 1420, y1 = -20, col = [0, 1, 2].map((k) => Math.round(lp([70, 255, 150][k], [190, 90, 255][k], q))).join(','), on = Math.pow(Math.max(0, Math.sin(TAU * (2 * t - q * 1.5 + 0.13 * Math.sin(i * 2.4)))), 5), am = 26 * on, P = (o) => rg(41, (j) => { const v = j / 40, y = lp(BY - 30, y1, v); return [lp(x0, x1, v) + o + am * Math.sin(Math.PI * v * 3) * Math.sin(TAU * (12 * t + i * 0.3)), y]; });
    for (const [w, a] of [[46, 0.045], [20, 0.1], [7, 0.4 + 0.45 * on]]) { c.strokeStyle = `rgba(${col},${a})`; c.lineWidth = w; pth(c, P(0), false); c.stroke(); } c.strokeStyle = `rgba(255,255,255,${0.35 + 0.6 * on})`; c.lineWidth = 2.4; pth(c, P(0), false); c.stroke();
    for (let m = 0; m < 2; m++) { const k = fr(2 * t - q * 1.5 + 0.13 * Math.sin(i * 2.4) - 0.25 + m * 0) , x = lp(x0, x1, k), y = lp(BY - 30, y1, k); if (m === 0) { glow(c, x, y, 110 * (1 - k * 0.4), col, 0.9 * (1 - k)); c.fillStyle = `rgba(255,255,255,${1 - k})`; c.beginPath(); c.arc(x, y, 9 * (1 - k * 0.5), 0, TAU); c.fill(); } } glow(c, x0, BY - 30, 70 + 60 * on, col, 0.55 + 0.45 * on); }
  for (let i = 0; i < 150; i++) { const k = fr(t * (1 + i % 2) + hs(i, 11)); c.fillStyle = `rgba(210,220,255,${0.35 * Math.sin(Math.PI * k)})`; c.beginPath(); c.arc(hs(i, 12) * W + 30 * Math.sin(TAU * (t + hs(i, 13))), 940 - 900 * k, 0.9 + 1.7 * hs(i, 14), 0, TAU); c.fill(); } c.globalCompositeOperation = 'source-over';
  c.fillStyle = lgr(c, 0, 850, 0, 960, [[0, '#4a4470'], [0.2, '#242040'], [1, '#0c0a1a']]); c.beginPath(); c.moveTo(620, 950); c.lineTo(650, 872); c.quadraticCurveTo(654, 862, 666, 862); c.lineTo(1254, 862); c.quadraticCurveTo(1266, 862, 1270, 872); c.lineTo(1300, 950); c.fill(); c.fillStyle = '#8a80c0'; c.fillRect(664, 862, 592, 5); for (let i = 0; i < N; i++) { const q = i / (N - 1), x = X + (q - 0.5) * 560; c.fillStyle = '#0c0a1a'; c.beginPath(); c.ellipse(x, 872, 18, 7, 0, 0, TAU); c.fill(); c.fillStyle = `rgba(255,255,255,.9)`; c.beginPath(); c.ellipse(x, 871, 8, 3, 0, 0, TAU); c.fill(); } for (let i = 0; i < 16; i++) { const k = 0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(TAU * (4 * t - i / 16)), 3); c.fillStyle = `rgba(160,255,210,${k})`; c.fillRect(700 + i * 33, 914, 20, 8); } c.fillStyle = 'rgba(70,255,170,.14)'; c.fillRect(0, 950, W, 3);
};

/** harpa laser dengan denyut pada alur: alur bergetar, nota cahaya naik. */
export const Z0933LaserHarp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
