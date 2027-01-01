import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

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
type Stop = string | [number, string];
const st = (g: CanvasGradient, s: Stop[]) => { s.forEach((q, i) => (typeof q === 'string' ? g.addColorStop(s.length > 1 ? i / (s.length - 1) : 0, q) : g.addColorStop(q[0], q[1]))); return g; };
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: Stop[]) => st(c.createLinearGradient(x0, y0, x1, y1), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(3)})`; };
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });

/** Poster perjalanan retro: minuman kelapa berpayung kertas berputar di pantai, nyiur dan ombak bergerak. */
const bg = (c: C) => {
  full(c, '#f9dfae'); for (let i = 0; i < 9; i++) el(c, 560, 560, 620 - i * 52, 620 - i * 52, ['#f8d497', '#f7c77f', '#f6b96b', '#f4a95d', '#f29a55', '#ef8a50', '#f9c96b', '#fbd980', '#fdeaa8'][i]);
  pf(c, 'M0 640L0 560C160 500 260 520 360 560C470 520 620 540 700 600C760 590 820 610 860 640Z', '#3c8d8a'); pf(c, 'M0 640L0 600C120 560 260 570 420 610C560 590 660 610 720 640Z', '#2a6d70');
};
const palm = (c: C, x: number, y: number, s: number, t: number, ph: number, b: number) => at(c, x, y, 0, [s, Math.abs(s)], () => { const sw = wave(t, 1, ph) * 10; pf(c, `M-26 0C-16 -220 ${b * 0.4} -430 ${b - 8 + sw} -620L${b + 12 + sw} -618C${b * 0.5 + 24} -430 20 -220 26 0Z`, '#8a4f3a'); for (let i = 1; i < 12; i++) { const u = i / 12, q = b * u ** 1.6 + sw * u; ln(c, [[q - 20 + u * 12, -u * 610], [q + 22 - u * 10, -u * 610 + 8]], '#6a382c', 6); } at(c, b + sw, -622, 0, 1, () => [-3.05, -2.6, -2.1, -1.5, -0.95, -0.45, 0.05, 0.5, 2.75].forEach((a, i) => at(c, 0, 0, a + wave(t, 2, ph + i * 0.11) * 0.07, 1, () => { pf(c, 'M0 0C90 -62 220 -56 300 40C210 2 100 10 0 22Z', i % 2 ? '#1f7a62' : '#2f9a72'); for (let k = 1; k < 7; k++) pg(c, [[k * 42, -26 + k * 5], [k * 42 + 34, 30 + k * 7], [k * 42 + 10, -20 + k * 6]], i % 2 ? '#1f7a62' : '#2f9a72'); ps(c, 'M0 8C100 -24 220 -18 296 38', '#8fcf8c', 3); }))); for (const q of [-16, 14, 0]) el(c, b + sw + q, -606 + (q ? 0 : 16), 20, 20, '#7a4230'); });
const draw = (c: C, t: number) => {
  const sea = ['#1c8f97', '#2aa6a8', '#47bdb5', '#77d3c3', '#b5e8d4']; sea.forEach((h, k) => { const y = 640 + k * 48; c.fillStyle = h; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 24) c.lineTo(x, y + Math.sin((x / W) * TAU * (3 + k) + (k % 2 ? 1 : -1) * TAU * t + k) * (5 + k * 2.4)); c.lineTo(W, H); c.fill(); });
  for (let i = 0; i < 16; i++) { const a = 0.5 + 0.5 * wave(t, 2, i * 0.31); rr(c, 480 + Math.sin(i * 9) * 150 - 50 * a, 655 + i * 11, 100 * a, 5, 3, '#ffe7a0'); }
  const fo = wave(t, 1) * 20; pf(c, `M0 ${900 + fo}C300 ${860 + fo} 620 ${930 + fo} 960 ${880 + fo}S1600 ${850 + fo} 1920 ${900 + fo}L1920 1080L0 1080Z`, '#eefaf0'); pf(c, 'M0 935C300 895 640 965 980 915S1600 885 1920 930L1920 1080L0 1080Z', '#f3cf92'); pf(c, 'M0 1000C400 950 900 1030 1920 980L1920 1080L0 1080Z', '#e8b877');
  palm(c, 1810, 1010, -1, t, 0.1, 190); palm(c, 1660, 980, -0.72, t, 0.5, -120);
  el(c, 1290, 985, 260, 30, '#c98f58');
  // payung berputar
  at(c, 1390, 420, 0.42 + wave(t, 1) * 0.02, 1, () => { rr(c, -5, -20, 10, 340, 4, '#c79a5a'); const n = 12; for (let i = 0; i < n; i++) { const a = (i / n + t / 2) * TAU, b = ((i + 1) / n + t / 2) * TAU, R = 190, q = 62, m = (a + b) / 2; c.beginPath(); c.moveTo(0, -78); c.lineTo(Math.cos(a) * R, Math.sin(a) * q); c.quadraticCurveTo(Math.cos(m) * R * 1.04, Math.sin(m) * q * 1.04 + 6, Math.cos(b) * R, Math.sin(b) * q); c.closePath(); if (Math.sin(m) > -0.35) { c.fillStyle = ['#e8503f', '#fdf0cf'][i % 2]; c.fill(); c.fillStyle = `rgba(60,10,10,${0.16 * (1 - Math.cos(m - 2.4)) * 0.8})`; c.fill(); if (i % 2) { const u = 0.7; el(c, Math.cos(m) * R * u, -78 * (1 - u) + Math.sin(m) * q * u, 9, 7, '#2a9a90'); } } } el(c, 0, -80, 9, 9, '#e8b23f'); });
  at(c, 1225, 700, -0.26, 1, () => { rr(c, -11, -330, 22, 330, 9, '#fdf6e2'); for (let i = 0; i < 11; i++) pg(c, [[-11, -318 + i * 30], [11, -328 + i * 30], [11, -314 + i * 30], [-11, -304 + i * 30]], '#1d8f95'); });
  // kelapa
  pf(c, 'M1060 690C1050 860 1130 985 1290 985C1450 985 1530 860 1520 690Z', lg(c, 1050, 0, 1530, 0, '#6f3e2b', '#9a5b3c', '#7c452f', '#4f2a20')); for (let i = 0; i < 46; i++) { const u = i / 46, x = 1075 + u * 430; ps(c, `M${x} ${730 + ((i * 37) % 50)}Q${1290 + (x - 1290) * 0.9} 850 ${1290 + (x - 1290) * 0.68} ${920 + ((i * 23) % 30)}`, i % 2 ? '#b97b52' : '#593022', 3.5); }
  el(c, 1290, 690, 232, 62, '#5b3123'); el(c, 1290, 688, 218, 54, '#fffaf0'); el(c, 1290, 694, 176, 38, '#bfe9e0'); es(c, 1290, 694, 60 + 110 * fr(t * 2), 12 + 24 * fr(t * 2), ca('#ffffff', 0.9 * (1 - fr(t * 2))), 4);
  at(c, 1110, 700, -0.3 + wave(t, 1, 0.3) * 0.05, 1, () => { for (let i = 0; i < 5; i++) leaf(c, 0, 0, (i / 5) * TAU, 92, 44, i % 2 ? '#f0647a' : '#e8503f', '#b02a48'); ln(c, [[0, 0], [46, -42]], '#ffd35c', 7); el(c, 48, -44, 9, 9, '#ffb02e'); });
  for (let i = 0; i < 3; i++) { const u = fr(t + i / 3), x = -80 + 2080 * u, y = 210 + i * 60 + 24 * Math.sin(u * 9), f = 20 + 15 * wave(t, 6, i * 0.3); ps(c, `M${x - 42} ${y - f}Q${x - 18} ${y - f * 0.9} ${x} ${y}Q${x + 18} ${y - f * 0.9} ${x + 42} ${y - f}`, '#3a3f58', 6); }
};
export const C0408CoconutUmbrella: React.FC = () => <Cv draw={draw} bg={bg} />;
