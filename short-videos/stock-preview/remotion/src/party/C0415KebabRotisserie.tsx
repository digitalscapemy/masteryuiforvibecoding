import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const mk = (f: (c: C) => void, w = W, h = H, s = 2) => { const k = document.createElement('canvas'); k.width = w * s; k.height = h * s; const c = k.getContext('2d', {willReadFrequently: true})!; c.scale(s, s); f(c); return k; };
const Cv: React.FC<{draw: (c: C, t: number) => void; bg?: (c: C) => void}> = ({draw, bg}) => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), base = useMemo(() => (bg ? mk(bg) : null), [bg]);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true, alpha: false})! as C;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    if (base) c.drawImage(base, 0, 0);
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.save(); draw(c, t); c.restore();
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k: number) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** Cetakan kayu: tiga cucuk kebab berputar atas bara, api berukir menjilat ke atas. */
const K = '#1d1512', RD = '#b5402a', CR = '#f1e4c9';
const bg = (c: C) => { full(c, CR); grain(c, 0.12, 3, 36000, '#7a5a3a'); for (let i = 0; i < 70; i++) { const y = 34 + i * 4.6; ln(c, arr(25, (k) => [k * 80, y + Math.sin(k * 0.7 + i * 0.35) * 2]), ca('#b5402a', 0.05), 2); } rs(c, 34, 34, W - 68, H - 68, 4, K, 9); rs(c, 52, 52, W - 104, H - 104, 2, K, 3); };
const chunk = (c: C, x: number, y: number, w: number, h: number, p: number, k: number) => {
  const col = [RD, K, '#8a2f1f', RD, '#d98a3a'][k % 5], r = h / 2; c.save(); c.beginPath(); c.roundRect(x - w / 2, y - r, w, h, [26, 22, 28, 20]); c.fillStyle = col === K ? CR : col; c.fill(); c.clip();
  for (let j = 0; j < 4; j++) { const a = TAU * (p + j / 4), z = Math.cos(a), y0 = y + Math.sin(a) * r; if (z > -0.1) { ln(c, [[x - w, y0], [x + w, y0 + 6]], K, 3 + 5 * Math.max(0, z)); for (let i = 0; i < 9; i++) ln(c, [[x - w / 2 + 6 + i * (w / 9), y0 + 5], [x - w / 2 + 14 + i * (w / 9), y0 + 5 + 30 * Math.max(0, z)]], K, 1 + 4 * Math.max(0, z)); } }
  for (let i = 0; i < 7; i++) ln(c, [[x - w / 2, y + r - 5 - i * 6], [x + w / 2 - i * 9, y + r - 5 - i * 6]], K, 4 - i * 0.5); for (let i = 0; i < 3; i++) ln(c, [[x - w * 0.34, y - r + 10 + i * 7], [x + w * (0.3 - i * 0.12), y - r + 10 + i * 7]], CR, 3.4); c.restore(); c.beginPath(); c.roundRect(x - w / 2, y - r, w, h, [26, 22, 28, 20]); c.strokeStyle = K; c.lineWidth = 7; c.stroke();
};
const draw = (c: C, t: number) => {
  // bara dan api
  for (let i = 0; i < 30; i++) { const x = 150 + i * 56, h = 120 + 70 * Math.abs(Math.sin(i * 1.3)) + 34 * wave(t, 3 + (i % 3), i * 0.29), l = 16 * wave(t, 2, i * 0.17); pf(c, `M${x - 42} 930C${x - 44} ${930 - h * 0.5} ${x - 12 + l} ${930 - h * 0.6} ${x + l} ${930 - h}C${x + 18 + l} ${930 - h * 0.55} ${x + 46} ${930 - h * 0.5} ${x + 42} 930Z`, i % 2 ? RD : K); pf(c, `M${x - 20} 930C${x - 22} ${930 - h * 0.35} ${x - 4 + l} ${930 - h * 0.42} ${x + l * 0.8} ${930 - h * 0.66}C${x + 10} ${930 - h * 0.35} ${x + 24} ${930 - h * 0.3} ${x + 20} 930Z`, i % 2 ? '#e9b15a' : RD); }
  rr(c, 110, 920, 1700, 92, 8, K); for (let i = 0; i < 42; i++) { const g = 0.5 + 0.5 * wave(t, 2, i * 0.37); pg(c, [[130 + i * 40, 948 + (i % 3) * 6], [150 + i * 40, 930 + (i % 2) * 8], [166 + i * 40, 950], [152 + i * 40, 968]], mx(RD, '#e9b15a', g)); } for (let i = 0; i < 4; i++) ln(c, [[130, 980 + i * 7], [1790, 980 + i * 7]], CR, 1.6);
  for (const x of [150, 1750]) { rr(c, x - 16, 470, 32, 460, 4, K); for (let i = 0; i < 22; i++) ln(c, [[x - 9, 484 + i * 20], [x + 4, 492 + i * 20]], CR, 2.4); }
  [520, 660, 800].forEach((y, r) => { const p = t * (r === 1 ? -1 : 1) + r * 0.13, a = TAU * p; ln(c, [[120, y], [1800, y]], K, 13); ln(c, [[120, y - 2], [1800, y - 2]], CR, 3.5); pg(c, [[1800, y - 7], [1838, y], [1800, y + 7]], K); const hy = Math.sin(a) * 42; ln(c, [[118, y], [86, y + hy], [66, y + hy]], K, 12); el(c, 74, y + hy, 20, 11, RD); es(c, 74, y + hy, 20, 11, K, 5); for (let i = 0; i < 11; i++) { const wob = Math.abs(Math.cos(a * 2 + i)) * 9; chunk(c, 262 + i * 139 + (r % 2) * 10, y, 116 - (i % 3) * 14, 92 + wob - (i % 4 === 3 ? 22 : 0), p + i * 0.07, i + r * 2); } });
  for (let i = 0; i < 9; i++) { const u = fr(t * 2 + i / 9), x = 280 + i * 170; pf(c, `M${x} ${860 + u * 60 - 16}C${x + 9} ${860 + u * 60} ${x + 7} ${872 + u * 60} ${x} ${872 + u * 60}C${x - 7} ${872 + u * 60} ${x - 9} ${860 + u * 60} ${x} ${860 + u * 60 - 16}Z`, ca(K, 1 - u)); }
  for (let i = 0; i < 6; i++) { const u = fr(t + i / 6), x = 380 + i * 230; c.globalAlpha = Math.sin(Math.PI * u) * 0.8; for (let k = 0; k < 3; k++) ps(c, `M${x + k * 15} ${440 - u * 150}c-34 -34 34 -60 0 -96c-22 -26 10 -44 6 -62`, K, 5 - k * 1.3); } c.globalAlpha = 1;
};
export const C0415KebabRotisserie: React.FC = () => <Cv draw={draw} bg={bg} />;
