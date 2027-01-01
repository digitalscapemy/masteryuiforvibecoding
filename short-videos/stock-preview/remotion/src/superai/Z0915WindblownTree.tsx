// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const r = mulberry32(91), BR = [], TP = []; const gw = (x, y, a, l, w, d) => { const x2 = x + l * Math.cos(a), y2 = y + l * Math.sin(a); BR.push([x, y, x2, y2, w, d]); if (d > 3) TP.push([x2, y2]); if (d > 8) return; const n = d < 2 ? 3 : 2; for (let i = 0; i < n; i++) gw(x2, y2, a + (i - (n - 1) / 2) * (0.72 - d * 0.02) + (r() - 0.5) * 0.36, l * (0.74 + r() * 0.1), w * 0.66, d + 1); }; gw(0, 0, -Math.PI / 2 + 0.05, 172, 34, 0);
const LV = rg(4200, (i) => { const p = TP[Math.floor(hs(i, 1) * TP.length)], a = hs(i, 2) * TAU, q = 34 * Math.sqrt(hs(i, 3)); return [p[0] + q * Math.cos(a), p[1] + q * Math.sin(a), hs(i, 4), hs(i, 5), hs(i, 6), i % 9 < 3]; });
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lgr(c, 0, 0, 0, H, [[0, '#f9ead6'], [0.7, '#fbdcc0'], [1, '#f3c7a6']]); c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.arc(620, 420, 330, 0, TAU); c.fill();
  c.fillStyle = '#e2a98a'; c.beginPath(); c.moveTo(0, 900); c.bezierCurveTo(500, 830, 1100, 960, W, 850); c.lineTo(W, H); c.lineTo(0, H); c.fill(); c.fillStyle = '#b06a58'; c.beginPath(); c.moveTo(0, 1010); c.bezierCurveTo(360, 850, 860, 870, 1180, 985); c.bezierCurveTo(1500, 1060, 1700, 1000, W, 1010); c.lineTo(W, H); c.lineTo(0, H); c.fill();
  const X = 620, Y = 920, sw = (y) => { const h = -y / 760; return h * h * (16 * Math.sin(TAU * (2 * t - h * 0.3)) + 12); }; c.lineCap = 'round'; for (const [x, y, x2, y2, w] of BR) { c.strokeStyle = w > 8 ? '#3d1f26' : '#5a2a30'; c.lineWidth = w; c.beginPath(); c.moveTo(X + x + sw(y), Y + y); c.lineTo(X + x2 + sw(y2), Y + y2); c.stroke(); } c.fillStyle = '#3d1f26'; c.beginPath(); c.moveTo(X - 46, Y + 20); c.quadraticCurveTo(X - 18, Y - 20, X - 16, Y - 60); c.lineTo(X + 18, Y - 60); c.quadraticCurveTo(X + 22, Y - 20, X + 54, Y + 22); c.fill();
  const CO = ['#d9303a', '#ef5a44', '#b01e3c', '#ff8a5c', '#8f1434']; for (let i = 0; i < LV.length; i++) { const [x, y, p, q, s, fl] = LV[i]; let px = X + x + sw(y) + 3 * Math.sin(TAU * (3 * t + p)), py = Y + y + 3 * Math.cos(TAU * (2 * t + q)), al = 0.9, z = 3.4 + 4 * s; if (fl) { const u = fr(t * (1 + (i % 2)) + p); const g = ss(0.42, 1, u), e = g * g; if (u < 0.3) z *= ss(0, 0.3, u); px += e * (900 + 620 * q) + 60 * g * Math.sin(TAU * (u * 2 + q)); py += e * (-120 + 330 * s) + 50 * g * Math.sin(TAU * (u * 3 + s)) - 90 * g * (1 - g); al *= 1 - ss(0.82, 1, u); } c.globalAlpha = al; c.fillStyle = CO[i % 5]; c.beginPath(); c.ellipse(px, py, z, z * 0.62, p * 6 + TAU * (fl ? t * 2 : 0), 0, TAU); c.fill(); } c.globalAlpha = 1;
  for (let i = 0; i < 60; i++) { c.fillStyle = CO[i % 5]; c.globalAlpha = 0.6; c.beginPath(); c.ellipse(X - 260 + hs(i, 21) * 760, 948 + 46 * hs(i, 22) + Math.abs(hs(i, 21) - 0.35) * 50, 6, 3, hs(i, 23) * 6, 0, TAU); c.fill(); } c.globalAlpha = 1;
};

/** pokok yang daunnya partikel ditiup angin: zarah terbang dan tumbuh semula. */
export const Z0915WindblownTree: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
