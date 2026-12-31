import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Papan LED palang hijau farmasi pada malam hujan: corak LED bertukar (gelang, sapuan, degup hati), pantulan atas jalan basah. */
const r = mulberry32(292), P = 19, N = 33;
const L: {i: number; j: number; x: number; y: number}[] = [];
for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {const a = Math.floor(N / 3); if ((i >= a && i < N - a) || (j >= a && j < N - a)) L.push({i, j, x: (i - (N - 1) / 2) * P, y: (j - (N - 1) / 2) * P});}
const RAIN = Array.from({length: 240}, () => ({x: r() * (W + 200), p: r(), k: 9 + Math.floor(r() * 7), l: 26 + r() * 50, o: 0.12 + r() * 0.3}));
const BK = Array.from({length: 34}, () => ({x: r() * W, y: 120 + r() * 620, R: 24 + r() * 62, c: ['255,120,70', '255,190,90', '90,170,255', '255,80,120', '80,230,190'][Math.floor(r() * 5)], p: r(), o: 0.1 + r() * 0.2}));
const RP = Array.from({length: 46}, () => ({x: r() * W, y: 890 + r() * 180, p: r()}));
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
export const D292GreenCrossLed: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(2, 0, 0, 2, 0, 0);
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#070d18'); bg.addColorStop(0.7, '#0e1b2a'); bg.addColorStop(1, '#050a12'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (const b of BK) {const o = b.o * (0.8 + 0.2 * Math.sin(TAU * (2 * t + b.p))), q = g.createRadialGradient(b.x, b.y, b.R * 0.5, b.x, b.y, b.R); q.addColorStop(0, `rgba(${b.c},${o})`); q.addColorStop(0.9, `rgba(${b.c},${o * 1.15})`); q.addColorStop(1, `rgba(${b.c},0)`); g.fillStyle = q; g.beginPath(); g.arc(b.x, b.y, b.R, 0, TAU); g.fill();}
    // kecerahan LED: tiga corak bersilang mengikut masa
    const CX = 1230, CY = 430;
    const w = [0, 1, 2].map((k) => {const d = Math.abs(((((t - k / 3 + 0.12) % 1) + 1.5) % 1) - 0.5) * 3; return 1 - sm(0.36, 0.64, d);}), sw = w.reduce((a, b) => a + b, 0) || 1;
    const lum = (l: (typeof L)[0]) => {
      const d = Math.max(Math.abs(l.x), Math.abs(l.y)) / P, m = Math.min(Math.abs(l.x), Math.abs(l.y)) / P;
      const A = 0.5 + 0.5 * Math.cos(TAU * (d / 8 - 6 * t)); // gelang palang
      const B = Math.max(0, Math.cos(TAU * ((l.i + l.j) / 44 - 6 * t))) ** 2; // sapuan pepenjuru
      const hx = l.x / (P * 6.1), hy = -l.y / (P * 6.1) + 0.12, hb = 1 + 0.16 * Math.max(0, Math.sin(TAU * 6 * t)), X = hx / hb, Y = hy / hb, h = (X * X + Y * Y - 1) ** 3 - X * X * Y * Y * Y < 0 ? 1 : 0.12 + (m > 4.4 || d > 15 ? 0.5 * (0.5 + 0.5 * Math.sin(TAU * 6 * t)) : 0);
      return Math.min(1, (0.08 + (A * w[0] + B * w[1] + h * w[2]) / sw * 0.95));
    };
    const S = L.map((l) => lum(l)), avg = S.reduce((a, b) => a + b, 0) / S.length;
    const glow = (y: number, k: number, R: number) => {const q = g.createRadialGradient(CX, y, 60, CX, y, R); q.addColorStop(0, `rgba(40,255,150,${k})`); q.addColorStop(0.4, `rgba(20,220,120,${k * 0.42})`); q.addColorStop(1, 'rgba(10,180,100,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H);};
    glow(CY, 0.26 + avg * 0.4, 900);
    // dinding & jalan
    g.fillStyle = 'rgba(4,10,16,0.72)'; g.fillRect(0, 846, W, H - 846); const st = g.createLinearGradient(0, 846, 0, H); st.addColorStop(0, `rgba(40,230,140,${0.12 + avg * 0.18})`); st.addColorStop(1, 'rgba(40,230,140,0)'); g.fillStyle = st; g.fillRect(0, 846, W, H - 846);
    for (const b of BK.slice(0, 20)) {const q = g.createLinearGradient(0, 860, 0, H); q.addColorStop(0, `rgba(${b.c},${b.o * 0.7})`); q.addColorStop(1, `rgba(${b.c},0)`); g.fillStyle = q; g.fillRect(b.x - b.R * 0.4, 860, b.R * 0.8, 220);}
    // tiang & pendakap
    g.fillStyle = '#121a22'; g.fillRect(CX + 420, 0, 60, 870); g.fillStyle = '#26323e'; g.fillRect(CX + 420, 0, 12, 870); g.fillRect(CX + 200, CY - 26, 240, 20); g.fillRect(CX + 200, CY + 10, 240, 20);
    // kotak palang
    const a = Math.floor(N / 3), hw = (N * P) / 2 + 16, h3 = ((N - 2 * a) * P) / 2 + 16;
    const cross = (o: number) => {g.beginPath(); [[-h3, -hw], [h3, -hw], [h3, -h3], [hw, -h3], [hw, h3], [h3, h3], [h3, hw], [-h3, hw], [-h3, h3], [-hw, h3], [-hw, -h3], [-h3, -h3]].forEach(([x, y], i) => {const X = CX + x + Math.sign(x) * o, Y = CY + y + Math.sign(y) * o; if (i) g.lineTo(X, Y); else g.moveTo(X, Y);}); g.closePath();};
    g.save(); g.translate(14, 12); cross(16); g.fillStyle = '#05090d'; g.fill(); g.restore(); cross(16); g.fillStyle = '#2b3944'; g.fill(); cross(10); g.fillStyle = '#121b22'; g.fill(); cross(0); g.fillStyle = '#04110c'; g.fill();
    L.forEach((l, i) => {
      const v = S[i], x = CX + l.x, y = CY + l.y;
      if (v > 0.35) {const q = g.createRadialGradient(x, y, 0, x, y, P * 0.95); q.addColorStop(0, `rgba(80,255,170,${v * 0.6})`); q.addColorStop(1, 'rgba(30,255,140,0)'); g.fillStyle = q; g.fillRect(x - P, y - P, P * 2, P * 2);}
      g.fillStyle = `rgb(${Math.round(8 + v * v * 180)},${Math.round(44 + v * 211)},${Math.round(30 + v * 150)})`; g.beginPath(); g.arc(x, y, 6.4, 0, TAU); g.fill();
      // pantulan jalan basah
      if (v > 0.12 && l.j % 2 === 0) {const ry = 870 + (N - l.j) * 6.4, wob = Math.sin(l.j * 1.7 + TAU * 3 * t) * (4 + (N - l.j) * 0.34); g.fillStyle = `rgba(60,255,160,${v * 0.3 * (0.35 + l.j / N)})`; g.fillRect(x + wob - 8, ry, 17, 6);}
    });
    for (const q of RP) {const u = (t * 6 + q.p) % 1, k = (q.y - 860) / 200; g.strokeStyle = `rgba(170,255,215,${0.5 * (1 - u)})`; g.lineWidth = 2; g.beginPath(); g.ellipse(q.x, q.y, 4 + u * 40 * (0.5 + k), 1 + u * 9 * (0.5 + k), 0, 0, TAU); g.stroke();}
    g.lineCap = 'round'; for (const q of RAIN) {const u = (t * q.k + q.p) % 1, y = -80 + u * (H + 80), x = q.x - u * 130, nr = Math.exp(-(((x - CX) / 480) ** 2)); g.strokeStyle = `rgba(${Math.round(170 - nr * 70)},${Math.round(200 + nr * 55)},${Math.round(230 - nr * 40)},${q.o * (0.55 + nr * 0.7)})`; g.lineWidth = 1.8; g.beginPath(); g.moveTo(x, y); g.lineTo(x - q.l * 0.12, y + q.l); g.stroke();}
  });
  return <AbsoluteFill style={{background: '#070d18'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
