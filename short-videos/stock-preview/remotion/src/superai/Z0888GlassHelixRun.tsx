// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const X = 1270, R = 235, TN = 5, TOP = 110, BOT = 950, NS = 420;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lgr(c, 0, 0, W, H, [[0, '#f3f6fb'], [0.6, '#dfe7f2'], [1, '#b9c8de']]); c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(70,95,140,.22)'; c.beginPath(); c.ellipse(X + 20, 1012, 330, 30, 0, 0, TAU); c.fill();
  const P = (u) => { const a = u * TN * TAU, y = lp(TOP, BOT, u); return [X + R * Math.cos(a), y + R * 0.27 * Math.sin(a), Math.sin(a)]; }, Q = [];
  for (let i = 0; i < NS; i++) { const p = P(i / NS), q = P((i + 1.2) / NS); Q.push([(p[2] + q[2]) / 2 * 100 - 1, 0, p, q]); }
  const MC = [['#ffd0a8', '#ff7a2c', '#a33c08'], ['#bfe0ff', '#2f7ff0', '#0d3a92'], ['#fff', '#eef2f8', '#8d9db8'], ['#ffd0a8', '#ff7a2c', '#a33c08'], ['#b8ffe9', '#25b893', '#0a5a48']]; for (let m = 0; m < 14; m++) { const u = fr(t + m / 14), p = P(u); Q.push([p[2] * 100, 1, p, MC[m % 5], u, m]); }
  c.fillStyle = lgr(c, X - 30, 0, X + 30, 0, [[0, '#ffffff'], [0.5, '#e3e9f3'], [1, '#9fb0cb']]); const pole = () => { c.beginPath(); c.roundRect(X - 20, 60, 40, 950, 20); c.fillStyle = lgr(c, X - 20, 0, X + 20, 0, [[0, '#ffffff'], [0.5, '#dfe6f1'], [1, '#98aac7']]); c.fill(); }; Q.sort((a, b) => a[0] - b[0]); let dn = false; c.lineCap = 'butt';
  for (const q of Q) { if (!dn && q[0] > 0) { pole(); dn = true; } const d = cl(0.5 + q[0] / 200);
    if (q[1] === 0) { const [, , p, s] = q, L = [[54, `rgba(90,140,210,${0.16 + 0.12 * d})`, 0], [46, `rgba(215,233,252,${0.3 + 0.2 * d})`, 0], [6, `rgba(255,255,255,${0.35 + 0.5 * d})`, -15], [4, `rgba(60,110,190,${0.2 + 0.25 * d})`, 21], [3, `rgba(255,255,255,${0.3 + 0.3 * d})`, 13]]; for (const [w, k, o] of L) { c.strokeStyle = k; c.lineWidth = w; c.beginPath(); c.moveTo(p[0], p[1] + o); c.lineTo(s[0], s[1] + o); c.stroke(); } }
    else { const [, , p, k, u, m] = q, r0 = 21 * Math.min(1, u * 18, (1 - u) * 18); if (r0 < 0.5) continue; c.fillStyle = rgr(c, p[0], p[1], 1, r0, [[0, k[0]], [0.45, k[1]], [1, k[2]]], p[0] - r0 * 0.35, p[1] - r0 * 0.4); c.beginPath(); c.arc(p[0], p[1], r0, 0, TAU); c.fill(); const sp = u * 90; c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 3; c.beginPath(); c.ellipse(p[0], p[1], r0 * 0.9 * Math.abs(Math.cos(sp)), r0 * 0.9, 0.5, 0, Math.PI); c.stroke(); c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.arc(p[0] - r0 * 0.36, p[1] - r0 * 0.42, r0 * 0.2, 0, TAU); c.fill(); } }
  for (const [u, s] of [[0, -1], [1, 1]]) { const p = P(u); c.fillStyle = '#ff7a2c'; c.beginPath(); c.roundRect(p[0] - 36, p[1] - 36, 72, 72, 20); c.fill(); c.fillStyle = '#a33c08'; c.beginPath(); c.arc(p[0], p[1], 22, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.roundRect(p[0] - 28, p[1] - 30, 56, 9, 4); c.fill(); }
};

/** guli menuruni tiub kaca heliks: guli berpusing turun. */
export const Z0888GlassHelixRun: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
