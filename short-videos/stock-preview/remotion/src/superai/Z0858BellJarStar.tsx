// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const vn = (x: number, y: number) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, p = u * u * (3 - 2 * u), q = v * v * (3 - 2 * v), A = hs(a, b), B = hs(a + 1, b), C = hs(a, b + 1), D = hs(a + 1, b + 1); return A + (B - A) * p + (C - A) * q + (A - B - C + D) * p * q; };
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const X = 640, Y = 590;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = rgr(c, X, Y, 40, 1400, [[0, '#4a2a1c'], [0.25, '#23161c'], [0.6, '#0e0c16'], [1, '#06060c']]); c.fillRect(0, 0, W, H); const fl = 1 + 0.06 * Math.sin(TAU * 3 * t) + 0.04 * Math.sin(TAU * 5 * t);
  c.fillStyle = lgr(c, 0, 830, 0, H, [[0, '#4a2c1a'], [1, '#170d09']]); c.fillRect(0, 830, W, 250); c.save(); c.beginPath(); c.rect(0, 830, W, 250); c.clip(); c.translate(X, 905); c.scale(1, 0.2); glow(c, 0, 0, 980 * fl, '255,170,80', 0.85); c.restore(); c.strokeStyle = 'rgba(20,10,5,.5)'; c.lineWidth = 4; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(0, 850 + i * 52); c.lineTo(W, 850 + i * 52); c.stroke(); }
  // tapak
  c.fillStyle = 'rgba(5,2,2,.5)'; c.beginPath(); c.ellipse(X + 30, 932, 330, 40, 0, 0, TAU); c.fill(); c.fillStyle = lgr(c, X - 300, 0, X + 300, 0, [[0, '#4d2a14'], [0.5, '#a8683a'], [1, '#3b1f0e']]); c.beginPath(); c.ellipse(X, 912, 300, 44, 0, 0, Math.PI); c.lineTo(X - 300, 880); c.ellipse(X, 880, 300, 44, 0, Math.PI, 0, true); c.fill(); c.fillStyle = rgr(c, X, 880, 10, 300, [[0, '#ffcf8a'], [0.6, '#b0693a'], [1, '#6b3a1c']]); c.beginPath(); c.ellipse(X, 880, 300, 44, 0, 0, TAU); c.fill();
  // bintang
  glow(c, X, Y, 620 * fl, '255,150,60', 0.5); glow(c, X, Y, 250 * fl, '255,214,130', 0.95); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
  for (let i = 0; i < 150; i++) { const a = i / 150 * TAU + 0.02 * Math.sin(TAU * (t + i * 0.1)), n = vn(Math.cos(a) * 3 + 5 + Math.cos(TAU * t), Math.sin(a) * 3 + 5 + Math.sin(TAU * t)), L = 66 + 120 * n * n + 24 * hs(i, 2) * (0.5 + 0.5 * Math.sin(TAU * (t * (1 + i % 3) + hs(i, 4)))), p = pol(X, Y, 60, a), q = pol(X, Y, 60 + L, a + 0.1 * Math.sin(TAU * (t + hs(i, 7)))); const g = c.createLinearGradient(p[0], p[1], q[0], q[1]); g.addColorStop(0, 'rgba(255,200,110,.5)'); g.addColorStop(1, 'rgba(255,90,30,0)'); c.strokeStyle = g; c.lineWidth = 7; pth(c, [p, q], false); c.stroke(); }
  for (let i = 0; i < 4; i++) { const a = i * 1.7 + 0.4, k = fr(t + i * 0.27), h = 92 * Math.sin(Math.PI * k), p = pol(X, Y, 66, a - 0.28), q = pol(X, Y, 66, a + 0.28), m = pol(X, Y, 66 + h * 1.7, a); c.strokeStyle = `rgba(255,140,60,${0.9 * Math.sin(Math.PI * k)})`; c.lineWidth = 7; c.beginPath(); c.moveTo(p[0], p[1]); c.quadraticCurveTo(m[0], m[1], q[0], q[1]); c.stroke(); }
  c.globalCompositeOperation = 'source-over'; c.fillStyle = rgr(c, X, Y, 4, 72, [[0, '#fffdf2'], [0.6, '#ffe7a0'], [0.9, '#ffb04a'], [1, '#ff8a2c']]); c.beginPath(); c.arc(X, Y, 70, 0, TAU); c.fill(); for (let i = 0; i < 16; i++) { const a = hs(i, 1) * TAU + TAU * t * (i % 2 ? 1 : -1) , R = 54 * Math.sqrt(hs(i, 2)), p = pol(X, Y, R, a); c.fillStyle = `rgba(255,${140 + 60 * hs(i, 5)},50,.28)`; c.beginPath(); c.ellipse(p[0], p[1], 12, 7, a, 0, TAU); c.fill(); }
  for (let i = 0; i < 46; i++) { const k = fr(t * (1 + i % 2) + hs(i, 3)), a = hs(i, 6) * TAU + k * 2, R = 80 + 150 * k, p = pol(X, Y, R, a); c.fillStyle = `rgba(255,220,150,${Math.sin(Math.PI * k)})`; c.beginPath(); c.arc(p[0], p[1] - 20 * k, 1.6 + 2.6 * hs(i, 8), 0, TAU); c.fill(); }
  // kubah
  const dome = () => { c.beginPath(); c.moveTo(X - 250, 880); c.lineTo(X - 250, 440); c.bezierCurveTo(X - 250, 250, X - 130, 190, X, 190); c.bezierCurveTo(X + 130, 190, X + 250, 250, X + 250, 440); c.lineTo(X + 250, 880); }; dome(); c.ellipse(X, 880, 250, 36, 0, 0, Math.PI); c.fillStyle = lgr(c, X - 250, 0, X + 250, 0, [[0, 'rgba(255,214,170,.34)'], [0.1, 'rgba(255,230,200,.07)'], [0.9, 'rgba(255,230,200,.05)'], [1, 'rgba(255,200,150,.3)']]); c.fill(); c.strokeStyle = 'rgba(255,232,206,.75)'; c.lineWidth = 4; dome(); c.stroke(); c.beginPath(); c.ellipse(X, 880, 250, 36, 0, 0, Math.PI); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 15; c.beginPath(); c.moveTo(X - 214, 800); c.lineTo(X - 214, 450); c.quadraticCurveTo(X - 210, 300, X - 112, 246); c.stroke(); c.lineWidth = 6; c.strokeStyle = 'rgba(255,214,150,.5)'; c.beginPath(); c.moveTo(X + 222, 760); c.lineTo(X + 222, 470); c.stroke(); c.fillStyle = rgr(c, X, 160, 2, 32, [[0, '#fff'], [0.5, '#e6c3a0'], [1, '#7a5138']], X - 9, 150); c.beginPath(); c.arc(X, 162, 30, 0, TAU); c.fill();
};

/** bintang kecil dalam kubah kaca: korona bernafas, percik. */
export const Z0858BellJarStar: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
