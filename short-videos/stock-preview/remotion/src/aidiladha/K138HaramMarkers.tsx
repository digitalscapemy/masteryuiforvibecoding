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

/** Dakwat sumi: tiang batu sempadan tanah haram, pasir ditiup melintasi, matahari merah pudar. */
const PAP = (() => { const r = mulberry32(81); return Array.from({length: 1900}, () => [r() * W, r() * H, r() * TAU, 4 + r() * 22, r()]); })();
const BR = (() => { const r = mulberry32(12); return Array.from({length: 1600}, () => [r(), r(), r()]); })();
/** Sapuan berus kering: banyak bulu halus sejajar dengan putus-putus. */
const brush = (c: C, P: (u: number) => number[], w: number, sd: number, o: number, dry = 0.35, tone = '28,26,30') => { const n = Math.round(w * 0.8); for (let b = 0; b < n; b++) { const q = BR[(sd * 97 + b) % 1600], off = (b / (n - 1) - 0.5) * w, a = q[1] * dry * 0.5, z = 1 - q[2] * dry; c.strokeStyle = `rgba(${tone},${o * (0.35 + 0.65 * q[0])})`; c.lineWidth = 1.2 + q[2] * 1.8; c.beginPath(); for (let i = 0; i <= 14; i++) { const u = a + (z - a) * i / 14, p = P(u), k = 1 - 0.25 * Math.abs(u - 0.5); const e = P(Math.min(1, u + 0.01)), dx = e[0] - p[0], dy = e[1] - p[1], m = Math.hypot(dx, dy) || 1, x = p[0] - (dy / m) * off * k, y = p[1] + (dx / m) * off * k; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } };
const SAND = (() => { const r = mulberry32(5); return Array.from({length: 420}, () => ({x: r(), y: r(), k: 2 + Math.floor(r() * 4), s: 1 + r() * 2.6, l: 16 + r() * 60, o: 0.12 + r() * 0.42})); })();

export const K138HaramMarkers: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = '#efe8d8'; c.fillRect(0, 0, W, H); for (const [x, y, a, l, o] of PAP) { c.strokeStyle = o > 0.5 ? 'rgba(255,255,250,0.5)' : 'rgba(150,130,100,0.13)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); }
    // matahari merah dengan tepi basah
    const sx = 1380, sy = 330, sr = 128 + 2 * wave(t, 1); for (let i = 6; i >= 0; i--) { c.fillStyle = `rgba(190,58,40,${i ? 0.05 : 0.62})`; c.beginPath(); for (let k = 0; k <= 60; k++) { const a = (k / 60) * TAU, r = sr + i * 7 + 3 * Math.sin(k * 2.3 + i) + 2 * Math.sin(k * 5.1); c.lineTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r); } c.fill(); }
    // gunung basuhan
    const mt = (y0: number, amp: number, o: number, s: number, dx: number) => { const top = (x: number) => y0 - amp * Math.pow(Math.abs(Math.sin((x + dx) / 330 + s)), 1.4) - amp * 0.2 * Math.sin((x + dx) / 97 + s * 3) - 6 * Math.sin((x + dx) / 23 + s); c.fillStyle = lin(c, 0, y0 - amp * 1.2, 0, y0 + 70, [0, `rgba(52,54,64,${o})`], [0.55, `rgba(70,72,82,${o * 0.45})`], [1, 'rgba(90,90,96,0)']); c.beginPath(); c.moveTo(-20, y0 + 80); for (let x = -20; x <= W + 20; x += 9) c.lineTo(x, top(x)); c.lineTo(W + 20, y0 + 80); c.fill(); return top; };
    mt(560, 190, 0.26, 0.7, 14 * wave(t, 1)); mt(640, 210, 0.42, 2.2, 0); const T3 = mt(720, 150, 0.66, 4.05, 0);
    for (let i = 0; i < 26; i++) { const x = 40 + i * 74, y = T3(x); brush(c, (u) => [x + u * 46 - 12, y + 6 + u * (54 + (i % 4) * 14)], 15, i + 3, 0.3, 0.8); }
    // kabus berlalu
    for (let i = 0; i < 6; i++) { const x = fr(i / 6 + t) * (W + 900) - 450, y = 640 + (i % 3) * 46; c.save(); c.translate(x, y); c.scale(1, 0.13); c.fillStyle = rad(c, 0, 0, 430, [0, 'rgba(239,232,216,0.85)'], [1, 'rgba(239,232,216,0)']); c.beginPath(); c.arc(0, 0, 430, 0, TAU); c.fill(); c.restore(); }
    // tanah: sapuan panjang
    brush(c, (u) => [-60 + u * 2060, 872 - 26 * Math.sin(u * 3.4) + 8 * Math.sin(u * 11)], 66, 21, 0.24, 0.5); brush(c, (u) => [-60 + u * 2060, 990 + 20 * Math.sin(u * 4 + 1)], 120, 33, 0.18, 0.7); brush(c, (u) => [500 + u * 1500, 936 - 14 * Math.sin(u * 5)], 26, 44, 0.42, 0.7);
    // tiang sempadan
    const pil = (x: number, y: number, s: number, sd: number, o: number) => { const w = 78 * s, h = 470 * s; c.fillStyle = '#efe8d8'; poly(c, '#efe8d8', [x - w, y], [x - w * 0.82, y - h], [x + w * 0.82, y - h], [x + w, y]); poly(c, `rgba(34,32,38,${0.13 * o})`, [x - w, y], [x - w * 0.82, y - h], [x + w * 0.82, y - h], [x + w, y]); brush(c, (u) => [x + w * 0.5 + w * 0.12 * u, y - h + u * h], w * 0.84, sd, 0.5 * o, 0.3); brush(c, (u) => [x - w * 0.8 - w * 0.14 * u, y - h + u * h], 8 * s + 3, sd + 4, 0.95 * o, 0.12); brush(c, (u) => [x + w * 0.84 + w * 0.14 * u, y - h + u * h], 9 * s + 3, sd + 5, 0.95 * o, 0.12);
      for (let i = 1; i < 6; i++) brush(c, (u) => [x - w * 0.86 + u * w * 1.76, y - (h * i) / 6 + 4 * Math.sin(u * 5 + i)], 5 * s + 2, sd + i * 3, 0.55 * o, 0.5); for (let i = 0; i < 6; i++) for (const q of [0.3, 0.68]) brush(c, (u) => [x - w * 0.86 + w * 1.72 * fr(q + i * 0.31), y - (h * i) / 6 - u * (h / 6) * 0.9], 4 * s + 1.5, sd + i * 7 + 2, 0.4 * o, 0.5);
      brush(c, (u) => [x - w * 1.12 + u * w * 2.24, y - h - 12 * s], 34 * s, sd + 31, 0.92 * o, 0.12); poly(c, `rgba(34,32,38,${0.5 * o})`, [x - w * 0.8, y - h - 26 * s], [x, y - h - 112 * s], [x + w * 0.8, y - h - 26 * s]); brush(c, (u) => [x - w * 0.82 + u * w * 0.84, y - h - 26 * s - u * 88 * s], 13 * s, sd + 41, 0.95 * o, 0.12); brush(c, (u) => [x + u * w * 0.84, y - h - 112 * s + u * 88 * s], 18 * s, sd + 43, 0.95 * o, 0.15); brush(c, (u) => [x - w * 1.35 + u * w * 2.7, y + 4 * s], 24 * s, sd + 51, 0.6 * o, 0.4); brush(c, (u) => [x + w + u * w * 3.6, y + 8 * s + u * 26 * s], 40 * s, sd + 61, 0.26 * o, 0.8); };
    pil(1130, 862, 0.42, 7, 0.62); pil(860, 884, 0.62, 9, 0.8); pil(470, 948, 1.16, 3, 1);
    // rumput kering
    for (let i = 0; i < 34; i++) { const g = Math.floor(i / 6), x = [250, 690, 1010, 1290, 1540, 1760][g] + (i % 6) * 9, y = [968, 930, 968, 930, 990, 940][g], b = (i % 6 - 2.5) * 11 + 13 * wave(t, 3, -x / 900) + 6 * wave(t, 5, i * 0.1); c.strokeStyle = 'rgba(30,28,34,0.8)'; c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + b * 0.2, y - 36, x + b + 16, y - 66 - (i % 3) * 14); c.stroke(); }
    // pasir ditiup
    for (const s of SAND) { const u = fr(s.x + s.k * t), x = -80 + u * (W + 160), y = 790 + s.y * 250 + 16 * Math.sin(u * TAU * 2 + s.y * 9), o = s.o * Math.min(1, u * 10, (1 - u) * 10); c.strokeStyle = `rgba(110,84,62,${o})`; c.lineWidth = s.s; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + s.l * 0.5, y - 5, x + s.l, y + 2); c.stroke(); }
    for (let i = 0; i < 6; i++) { const u = fr(i / 6 + 2 * t), x = -360 + u * (W + 720), y = 880 + (i % 3) * 52; c.save(); c.translate(x, y); c.scale(1, 0.16); c.fillStyle = rad(c, 0, 0, 340, [0, 'rgba(206,182,146,0.34)'], [1, 'rgba(206,182,146,0)']); c.beginPath(); c.arc(0, 0, 340, 0, TAU); c.fill(); c.restore(); }
    // burung
    for (let i = 0; i < 7; i++) { const u = fr(t + i * 0.022), x = W + 80 - u * (W + 160), y = 200 + (i % 2 ? i * 13 : -i * 11) + 46 * Math.sin(u * TAU), f = 12 * wave(t, 12, i * 0.13), o = Math.min(1, u * 9, (1 - u) * 9); c.fillStyle = `rgba(28,26,30,${0.85 * o})`; c.beginPath(); c.moveTo(x - 23, y - f); c.quadraticCurveTo(x - 8, y - 7, x, y - 1); c.quadraticCurveTo(x + 8, y - 7, x + 23, y - f); c.quadraticCurveTo(x + 8, y + 1, x, y + 5); c.quadraticCurveTo(x - 8, y + 1, x - 23, y - f); c.fill(); }
  }} /></AbsoluteFill>;
};
