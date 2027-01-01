// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

const draw = (c: CanvasRenderingContext2D, t: number) => {
  const X = 560, Y = 540, bt = 1 + 0.06 * Math.sin(TAU * 4 * t), IN = '#14111c'; c.fillStyle = '#2a6fe0'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#1a4fb8'; for (let i = 0; i < 24; i++) { const a = i / 24 * TAU + TAU * t / 12; c.beginPath(); c.moveTo(X, Y); c.lineTo(X + 2200 * Math.cos(a), Y + 2200 * Math.sin(a)); c.lineTo(X + 2200 * Math.cos(a + TAU / 48), Y + 2200 * Math.sin(a + TAU / 48)); c.fill(); }
  c.fillStyle = '#bfe4ff'; const s = 30, off = fr(t * 4) * 0; for (let i = -1; i < 66; i++) for (let j = -1; j < 44; j++) { const x = i * s + (j & 1) * s / 2 + off, y = j * s * 0.86, d = Math.hypot(x - X, y - Y), v = cl((d - 560) / 1150) * (0.66 + 0.34 * Math.sin(d * 0.013 - TAU * 3 * t)); if (v > 0.03) { c.beginPath(); c.arc(x, y, 14.5 * Math.sqrt(v), 0, TAU); c.fill(); } }
  const bur = (n, R, r, k, rt, w) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const q = (i % 2 ? r : R * (1 + 0.1 * Math.sin(i * 2.4) + 0.05 * Math.sin(TAU * 3 * t + i * 1.7))) * bt, p = pol(X, Y, q, i * Math.PI / n + rt); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.closePath(); c.fillStyle = k; c.fill(); if (w) { c.strokeStyle = IN; c.lineWidth = w; c.lineJoin = 'miter'; c.stroke(); } };
  c.save(); c.translate(20, 26); bur(18, 520, 350, IN, 0.1, 0); c.restore(); bur(18, 520, 350, '#e8302c', 0.1, 13); bur(16, 430, 290, '#fff', 0.3, 0); bur(16, 410, 280, '#ffd61f', 0.3, 10);
  c.save(); c.beginPath(); c.arc(X, Y, 300, 0, TAU); c.clip(); c.fillStyle = '#f58a1f'; for (let i = -14; i < 15; i++) for (let j = -16; j < 17; j++) { const x = X + i * 24 + (j & 1) * 12, y = Y + j * 21, d = Math.hypot(x - X, y - Y), v = cl((d - 120) / 200) * (0.7 + 0.3 * Math.sin(d * 0.03 - TAU * 3 * t)); c.beginPath(); c.arc(x, y, 11 * Math.sqrt(v), 0, TAU); c.fill(); } c.restore();
  // orb
  c.fillStyle = IN; c.beginPath(); c.arc(X + 10, Y + 14, 196 * bt, 0, TAU); c.fill(); c.fillStyle = '#4fc4ff'; c.strokeStyle = IN; c.lineWidth = 13; c.beginPath(); c.arc(X, Y, 190 * bt, 0, TAU); c.fill(); c.stroke(); c.save(); c.clip(); c.fillStyle = '#1a4fb8'; for (let i = -12; i < 13; i++) for (let j = -13; j < 14; j++) { const x = X + i * 19 + (j & 1) * 9.5, y = Y + j * 16.5, v = cl(0.1 + ((x - X) * 0.6 + (y - Y) * 0.8) / 200); c.beginPath(); c.arc(x, y, 10.5 * Math.sqrt(v), 0, TAU); c.fill(); } c.restore(); c.strokeStyle = '#fff'; c.lineWidth = 20; c.lineCap = 'round'; c.beginPath(); c.arc(X, Y, 148 * bt, 3.5, 4.3); c.stroke(); c.beginPath(); c.arc(X, Y, 148 * bt, 4.55, 4.62); c.stroke(); c.lineCap = 'butt';
  // kilat
  const jt = 7 * Math.sin(TAU * 6 * t), BL = [[90, -430], [-120, 40], [0, 20], [-90, 400], [190, -90], [50, -60], [210, -430]].map(([x, y], i) => [X + 70 + x * 1.02 + (i % 2 ? jt : -jt) * 0.5, Y + y + jt * 0.4]); const pb = (dx, dy) => { c.beginPath(); BL.forEach((p, i) => i ? c.lineTo(p[0] + dx, p[1] + dy) : c.moveTo(p[0] + dx, p[1] + dy)); c.closePath(); }; pb(18, 20); c.fillStyle = IN; c.fill(); pb(0, 0); c.fillStyle = '#ffe94a'; c.fill(); c.strokeStyle = IN; c.lineWidth = 14; c.lineJoin = 'round'; c.stroke(); c.save(); pb(0, 0); c.clip(); pb(-34, 0); c.fillStyle = '#fff'; c.globalAlpha = 0.85; c.fill(); pb(-50, -4); c.fillStyle = '#ffe94a'; c.globalAlpha = 1; c.fill(); c.restore();
  for (let i = 0; i < 14; i++) { const k = fr(t * 2 + hs(i, 1)), a = i / 14 * TAU + 0.3 * hs(i, 2), d = lp(330, 800, k), p = pol(X, Y, d, a), q = 26 * (1 - k) * ss(0, 0.15, k) * (0.7 + hs(i, 3)); c.save(); c.translate(p[0], p[1]); c.rotate(a + 3 * k); c.fillStyle = ['#ffd61f', '#e8302c', '#fff'][i % 3]; c.strokeStyle = IN; c.lineWidth = 5; c.beginPath(); for (let j = 0; j < 8; j++) { const r = j % 2 ? q * 0.4 : q; c.lineTo(r * Math.cos(j * TAU / 8), r * Math.sin(j * TAU / 8)); } c.closePath(); if (q > 2) { c.fill(); c.stroke(); } c.restore(); }
};

/** petir dan orb komik separa ton: letusan berdenyut, titik mengalir. */
export const Z0985HalftoneBolt: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
