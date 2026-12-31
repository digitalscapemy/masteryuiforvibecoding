import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const Cv: React.FC<{draw: (c: C) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; draw(c); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
const lin = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rad = (c: C, x: number, y: number, r: number, ...s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const poly = (c: C, f: string | CanvasGradient, ...p: number[][]) => { c.fillStyle = f; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Papan hijau sekolah: garis kapur melukis masjid kemudian dipadam jalur demi jalur. */
type P2 = [number, number];
const DU = (() => { const r = mulberry32(29); return Array.from({length: 5200}, () => [r(), r(), r()]); })();
const arch = (x: number, y: number, w: number, h: number): P2[] => { const o: P2[] = [[x - w, y], [x - w, y - h * 0.58]]; for (let i = 1; i <= 8; i++) o.push([x - w * (1 - (i / 8) ** 1.7), y - h * 0.58 - h * 0.42 * Math.sin((i / 8) * Math.PI / 2)]); for (let i = 7; i >= 0; i--) o.push([x + w * (1 - (i / 8) ** 1.7), y - h * 0.58 - h * 0.42 * Math.sin((i / 8) * Math.PI / 2)]); o.push([x + w, y]); return o; };
const dome = (x: number, y: number, w: number, h: number): P2[] => Array.from({length: 41}, (_, i) => { const u = i / 20 - 1, v = 1 - Math.abs(u); return [x + Math.sign(u) * w * Math.pow(Math.cos(v * Math.PI / 2), 0.85) * (1 + 0.3 * Math.sin(Math.PI * Math.pow(v, 0.8))), y - h * (0.8 * v + 0.2 * v ** 5)] as P2; });
/** [titik, warna, tebal] mengikut turutan lukisan. */
const ST: [P2[], string, number][] = (() => {
  const o: [P2[], string, number][] = []; const w = '#f4f6ee', y = '#f7d774', b = '#9fd8ee', p = '#f5a8b4';
  o.push([[[150, 860], [1290, 860]], w, 8]); o.push([[[210, 830], [1230, 830]], w, 6]); o.push([[[380, 830], [380, 560], [1060, 560], [1060, 830]], w, 8]); o.push([Array.from({length: 35}, (_, i) => [380 + i * 20, 560 - (i % 4 < 2 ? 0 : 24)] as P2), w, 5]);
  for (let i = 0; i < 5; i++) o.push([arch(484 + i * 118, 830, i === 2 ? 46 : 38, i === 2 ? 190 : 156), i === 2 ? y : w, 7]);
  o.push([[[560, 536], [560, 490], [880, 490], [880, 536]], w, 7]); o.push([dome(720, 490, 150, 250), y, 9]); o.push([dome(720, 488, 96, 236), y, 4.5]); o.push([dome(720, 488, 38, 226), y, 4.5]); o.push([[[720, 240], [720, 196]], y, 7]); o.push([Array.from({length: 19}, (_, i) => { const a = -0.75 + (i / 18) * (Math.PI + 1.5); return [720 + Math.cos(a) * 21, 170 + Math.sin(a) * 21] as P2; }), y, 7]);
  for (const x of [280, 1160]) { o.push([[[x - 34, 830], [x - 30, 440], [x - 48, 424], [x - 48, 402], [x + 48, 402], [x + 48, 424], [x + 30, 440], [x + 34, 830]], w, 8]); o.push([[[x - 26, 402], [x - 26, 300], [x + 26, 300], [x + 26, 402]], w, 7]); o.push([[[x - 38, 300], [x, 196], [x + 38, 300], [x - 38, 300]], b, 8]); for (const q of [500, 590, 680]) o.push([arch(x, q + 44, 11, 46), b, 5]); }
  for (const x of [470, 970]) o.push([dome(x, 536, 48, 84), b, 7]);
  for (const [x, s] of [[128, 1], [1310, 1]]) { o.push([[[x, 858], [x + 4, 760], [x, 690]], '#a6e0a0', 8]); for (let i = 0; i < 6; i++) { const a = -2.9 + i * 0.53; o.push([Array.from({length: 9}, (_, k) => [x + Math.cos(a) * k * 9 * s, 690 + Math.sin(a) * k * 8 + k * k * 0.85] as P2), '#a6e0a0', 6]); } }
  o.push([Array.from({length: 40}, (_, i) => [150 + i * 29.2, 900 + 9 * Math.sin(i * 0.9)] as P2), b, 5]); o.push([Array.from({length: 30}, (_, i) => [250 + i * 32, 936 + 8 * Math.sin(i * 0.9 + 1)] as P2), b, 5]);
  for (const [x, y0, r] of [[150, 260, 16], [470, 190, 13], [980, 170, 15], [1310, 300, 13]]) for (let k = 0; k < 2; k++) { const a = k * TAU / 8; o.push([[[x - Math.cos(a) * r, y0 - Math.sin(a) * r], [x + Math.cos(a) * r, y0 + Math.sin(a) * r]], p, 5]); o.push([[[x + Math.sin(a) * r, y0 - Math.cos(a) * r], [x - Math.sin(a) * r, y0 + Math.cos(a) * r]], p, 5]); }
  return o;
})();
const LEN = ST.map(([p]) => p.reduce((s, q, i) => (i ? s + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0), 0)); const TOT = LEN.reduce((a, b) => a + b, 0);

export const K191ChalkMosque: React.FC = () => {
  const t = useT(); const h = fr(t + 0.5), dr = Math.min(1, h / 0.62), er = Math.max(0, Math.min(1, (h - 0.76) / 0.2));
  // laluan pemadam: 5 jalur mendatar berliku
  const rows = 5, er2 = er * rows, row = Math.min(rows - 1, Math.floor(er2)), u = Math.min(1, er2 - row), RH = 172, ex = row % 2 ? 1400 - u * 1340 : 60 + u * 1340, ey = 210 + row * RH;
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, W, H, [0, '#2f6650'], [1, '#1f4a3c']); c.fillRect(0, 0, W, H); for (let i = 0; i < 46; i++) { const q = DU[i]; c.save(); c.translate(q[0] * W, q[1] * H); c.rotate(-0.3 + q[2] * 0.6); c.scale(1, 0.24); c.fillStyle = rad(c, 0, 0, 300, [0, 'rgba(236,246,236,0.085)'], [1, 'rgba(236,246,236,0)']); c.beginPath(); c.arc(0, 0, 300, 0, TAU); c.fill(); c.restore(); }
    // kapur
    c.save(); if (er > 0) { c.beginPath(); c.rect(0, 126 + (row + 1) * RH, W, H); if (row % 2) c.rect(0, 124 + row * RH, ex, RH + 4); else c.rect(ex, 124 + row * RH, W, RH + 4); if (er >= 1) { c.beginPath(); c.rect(0, 0, 0, 0); } c.clip(); }
    let left = dr * TOT, tip: P2 = [150, 860]; for (let i = 0; i < ST.length && left > 0; i++) { const [p, k, w] = ST[i]; c.strokeStyle = k; c.lineCap = 'round'; c.lineJoin = 'round'; const pts: P2[] = [p[0]]; let L = left; for (let j = 1; j < p.length; j++) { const d = Math.hypot(p[j][0] - p[j - 1][0], p[j][1] - p[j - 1][1]); if (L >= d) { pts.push(p[j]); L -= d; } else { const v = L / d; pts.push([p[j - 1][0] + (p[j][0] - p[j - 1][0]) * v, p[j - 1][1] + (p[j][1] - p[j - 1][1]) * v]); break; } } tip = pts[pts.length - 1]; for (const [a, lw, dx] of [[0.2, w * 2, 1], [0.85, w * 0.8, 0], [0.5, w * 0.45, -2.2]]) { c.globalAlpha = a; c.lineWidth = lw; c.beginPath(); pts.forEach(([x, y], j) => (j ? c.lineTo(x + dx, y + dx) : c.moveTo(x + dx, y + dx))); c.stroke(); } c.globalAlpha = 1; left -= LEN[i]; }
    // lubang butiran papan pada kapur
    c.fillStyle = 'rgba(38,86,68,0.85)'; c.beginPath(); for (const [x, y, a] of DU) c.rect(90 + x * 1270, 140 + y * 820, 2 + a * 3.4, 1.6 + a * 2.2); c.fill(); c.restore();
    // bekas sapuan dan debu
    if (er > 0) { const k = Math.min(1, er * 8, (1 - er) * 6); c.save(); c.globalAlpha = k * 0.2; for (let r = 0; r <= row; r++) { const a = r % 2 ? (r === row ? ex : 60) : 60, b = r % 2 ? 1400 : r === row ? ex : 1400; for (let j = 0; j < 6; j++) { c.strokeStyle = '#e9f3ea'; c.lineWidth = 7 + (j % 3) * 7; c.beginPath(); c.moveTo(a, 150 + r * RH + j * 25); c.lineTo(b, 150 + r * RH + j * 25); c.stroke(); } } c.restore(); }
    // batang kapur mengikut hujung garis
    { const k = Math.min(1, h * 30, Math.max(0, (0.645 - h) * 40)); if (k > 0) { c.save(); c.globalAlpha = k; c.translate(tip[0], tip[1]); for (let i = 0; i < 12; i++) { const q = DU[i + 60], v = fr(q[0] + t * 14); c.fillStyle = `rgba(250,252,244,${0.7 * (1 - v)})`; c.beginPath(); c.arc((q[1] - 0.5) * 34, v * 62, 2.4 + q[2] * 2, 0, TAU); c.fill(); } c.rotate(-0.85); c.fillStyle = 'rgba(6,24,18,0.4)'; c.beginPath(); c.roundRect(6, -2, 104, 26, 8); c.fill(); c.fillStyle = lin(c, 0, -13, 0, 13, [0, '#ffffff'], [0.6, '#eef0e6'], [1, '#b8bfb2']); c.beginPath(); c.roundRect(-3, -13, 104, 26, 8); c.fill(); c.restore(); } }
    // pemadam kayu berbulu
    { const k = er > 0 && er < 1 ? Math.min(1, er * 22, (1 - er) * 22) : 0; if (k > 0) { c.save(); c.globalAlpha = k; c.translate(ex, ey + 9 * Math.sin(er * TAU * 14)); c.fillStyle = 'rgba(6,24,18,0.42)'; c.beginPath(); c.roundRect(-34, -76, 96, 180, 14); c.fill(); c.fillStyle = '#e8e4d8'; c.beginPath(); c.roundRect(-46, -88, 92, 176, 12); c.fill(); c.fillStyle = lin(c, -38, 0, 38, 0, [0, '#d99a5a'], [0.5, '#c07c3e'], [1, '#93582a']); c.beginPath(); c.roundRect(-38, -82, 76, 164, 12); c.fill(); c.strokeStyle = 'rgba(90,44,14,0.35)'; c.lineWidth = 2.6; for (const x of [-18, 0, 18]) { c.beginPath(); c.moveTo(x, -76); c.quadraticCurveTo(x + 7, 0, x, 76); c.stroke(); } c.restore(); } }
    // bingkai kayu dan rak
    c.strokeStyle = '#b3743c'; c.lineWidth = 56; c.strokeRect(14, 14, W - 28, H - 40); c.strokeStyle = 'rgba(60,28,8,0.45)'; c.lineWidth = 5; c.strokeRect(43, 43, W - 86, H - 98); c.strokeStyle = 'rgba(255,220,170,0.55)'; c.lineWidth = 4; c.strokeRect(3, 3, W - 6, H - 6); c.fillStyle = lin(c, 0, 1010, 0, H, [0, '#d2935a'], [0.3, '#b3743c'], [1, '#7c4a22']); c.fillRect(0, 1012, W, 68); c.fillStyle = 'rgba(255,230,190,0.6)'; c.fillRect(0, 1012, W, 5); for (const [x, k, L, a] of [[1500, '#f7d774', 84, 0], [1604, '#9fd8ee', 66, 0.02], [1690, '#f5a8b4', 90, -0.02], [1330, '#f4f6ee', 74, 0.01]] as [number, string, number, number][]) { c.save(); c.translate(x, 1002); c.rotate(a); c.fillStyle = 'rgba(50,22,6,0.4)'; c.fillRect(-L / 2 + 5, 6, L, 12); c.fillStyle = k; c.beginPath(); c.roundRect(-L / 2, -11, L, 22, 7); c.fill(); c.fillStyle = 'rgba(0,0,0,0.14)'; c.fillRect(-L / 2, 3, L, 8); c.restore(); }
    // cahaya tingkap menyerong
    c.fillStyle = `rgba(255,246,200,${0.075 + 0.02 * wave(t, 1)})`; for (const x of [1330, 1610]) { const d = 26 * wave(t, 1); poly(c, c.fillStyle as string, [x + d, 0], [x + 210 + d, 0], [x - 190 + d, 1012], [x - 400 + d, 1012]); }
  }} /></AbsoluteFill>;
};
