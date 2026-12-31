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

/** Arca kinetik: tujuh bola kaca pada tujuh gelang tembaga, setiap satu melengkapkan pusingan. */
const CX = 1130, CY = 505;
const BALL = [['#ffb59b', '#d1553a'], ['#ffd98a', '#d79526'], ['#b9e6c9', '#3f9a72'], ['#a9ddf0', '#2f86ad'], ['#b9c3f7', '#4a58b5'], ['#ddb9f0', '#8548a8'], ['#ffc3d8', '#c9487d']];
const SP = [1, 2, 1, 3, 2, 1, 3];

export const K147SevenOrbits: React.FC = () => {
  const t = useT(), yaw = 0.5 * wave(t, 1), TI = 0.42;
  const P = (x: number, y: number, z: number) => { const X = x * Math.cos(yaw) + z * Math.sin(yaw), Z = -x * Math.sin(yaw) + z * Math.cos(yaw), Y = y * Math.cos(TI) - Z * Math.sin(TI) * 0.55, Z2 = Z * Math.cos(TI) + y * Math.sin(TI), k = 1700 / (1700 - Z2); return [CX + X * k, CY + Y * k, Z2, k]; };
  /** Gelang i: satah condong berlainan. */
  const ring = (i: number, a: number, r: number) => { const ph = (i / 7) * Math.PI, inc = 0.5 + 0.13 * i, x = Math.cos(a) * r, z = Math.sin(a) * r, y1 = z * Math.sin(inc), z1 = z * Math.cos(inc); return P(x * Math.cos(ph) - z1 * Math.sin(ph), y1, x * Math.sin(ph) + z1 * Math.cos(ph)); };
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, W, H, [0, '#f8f6f2'], [0.6, '#e7e3dc'], [1, '#c8c2b8']); c.fillRect(0, 0, W, H); c.fillStyle = rad(c, 620, 220, 1050, [0, 'rgba(255,255,255,0.95)'], [1, 'rgba(255,255,255,0)']); c.fillRect(0, 0, W, H); c.fillStyle = lin(c, 0, 820, 0, H, [0, 'rgba(214,208,198,0)'], [0.25, 'rgba(206,199,188,0.6)'], [1, 'rgba(236,232,225,0.8)']); c.fillRect(0, 820, W, 260);
    const sh = (x: number, y: number, a: number, b: number, o: number) => { c.save(); c.translate(x, y); c.scale(1, b / a); c.fillStyle = rad(c, 0, 0, a, [0, `rgba(70,54,44,${o})`], [0.5, `rgba(70,54,44,${o * 0.45})`], [1, 'rgba(70,54,44,0)']); c.beginPath(); c.arc(0, 0, a, 0, TAU); c.fill(); c.restore(); };
    sh(CX + 50, 990, 560, 64, 0.5);
    // tapak marmar bertingkat dan batang
    const cyl = (y: number, r: number, h: number, a: string[]) => { c.fillStyle = lin(c, CX - r, 0, CX + r, 0, [0, a[1]], [0.28, a[0]], [0.65, a[1]], [1, a[2]]); c.beginPath(); c.ellipse(CX, y + h, r, r * 0.2, 0, 0, Math.PI); c.lineTo(CX - r, y); c.ellipse(CX, y, r, r * 0.2, 0, Math.PI, 0, true); c.lineTo(CX + r, y + h); c.fill(); c.fillStyle = lin(c, CX - r, y, CX + r, y, [0, a[0]], [1, a[1]]); c.beginPath(); c.ellipse(CX, y, r, r * 0.2, 0, 0, TAU); c.fill(); };
    cyl(944, 270, 40, ['#ffffff', '#e4dfd7', '#aaa196']); cyl(908, 190, 38, ['#ffffff', '#ebe7e0', '#b3aa9f']); sh(CX, 908, 120, 20, 0.4); cyl(890, 34, 16, ['#ffdcc0', '#c9784a', '#7d4022']);
    // unsur ikut kedalaman
    const Q: {z: number; d: () => void}[] = [];
    { const r = 15; Q.push({z: -8, d: () => { c.fillStyle = lin(c, CX - r, 0, CX + r, 0, [0, '#8a4a28'], [0.35, '#ffd9bd'], [1, '#6d3519']); c.fillRect(CX - r, CY + 60, r * 2, 834 - CY); }}); }
    const R = (i: number) => 172 + i * 39;
    for (let i = 0; i < 7; i++) { const n = 60; for (let j = 0; j < n; j++) { const a = (j / n) * TAU, p = ring(i, a, R(i)), q = ring(i, a + (TAU / n) * 1.05, R(i)), z = (p[2] + q[2]) / 2, f = 0.5 + 0.5 * Math.max(-1, Math.min(1, z / R(i))), hl = Math.max(0, Math.cos(a * 2 - 0.8 + i)) ** 6; Q.push({z, d: () => { const w = (8.4 + 4.6 * f) * p[3]; c.lineCap = 'round'; const L = (k: string, W0: number, o: number) => { c.strokeStyle = k; c.lineWidth = W0; c.beginPath(); c.moveTo(p[0] + o, p[1] + o); c.lineTo(q[0] + o, q[1] + o); c.stroke(); }; L(`rgb(${104 + 60 * f | 0},${52 + 40 * f | 0},${28 + 30 * f | 0})`, w, 0); L(`rgb(${190 + 40 * f | 0},${112 + 40 * f | 0},${72 + 38 * f | 0})`, w * 0.66, -w * 0.1); L(`rgba(255,${226 + 20 * hl | 0},${196 + 40 * hl | 0},${0.35 + 0.6 * hl})`, w * 0.24, -w * 0.24); }}); }
      // bola dengan pantulan
      const a = TAU * SP[i] * t * (i % 2 ? -1 : 1) + i * 0.9, p = ring(i, a, R(i)), r = (24 + i * 2.6) * p[3]; for (let k = 1; k < 9; k++) { const q = ring(i, a - (i % 2 ? -1 : 1) * k * 0.075, R(i)); Q.push({z: q[2] + 6, d: () => { c.fillStyle = BALL[i][0]; c.globalAlpha = 0.2 * (1 - k / 9); c.beginPath(); c.arc(q[0], q[1], r * (1 - k * 0.07), 0, TAU); c.fill(); c.globalAlpha = 1; }}); }
      Q.push({z: p[2] + 26, d: () => { c.fillStyle = rad(c, p[0] - r * 0.3, p[1] - r * 0.36, r * 1.5, [0, '#ffffff'], [0.18, BALL[i][0]], [0.72, BALL[i][1]], [1, '#3a2230']); c.beginPath(); c.arc(p[0], p[1], r, 0, TAU); c.fill(); c.fillStyle = rad(c, p[0] + r * 0.34, p[1] + r * 0.42, r * 0.7, [0, 'rgba(255,255,255,0.7)'], [1, 'rgba(255,255,255,0)']); c.beginPath(); c.arc(p[0], p[1], r, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,0.95)'; c.beginPath(); c.ellipse(p[0] - r * 0.36, p[1] - r * 0.42, r * 0.26, r * 0.16, -0.7, 0, TAU); c.fill(); }});
      const g = ring(i, a, R(i)); Q.push({z: -9999, d: () => sh(g[0] + 30, 1000 + g[2] * 0.05, 44, 9, 0.2)}); }
    // kubus hitam di pusat
    Q.push({z: 0, d: () => { const s = 58, V = (i: number, y: number) => { const a = (i / 4) * TAU + TAU / 8 + TAU * t / 4; return P(Math.cos(a) * s * 1.414, y, Math.sin(a) * s * 1.414); }, fs = [0, 1, 2, 3].map((i) => ({i, z: V(i, 0)[2] + V(i + 1, 0)[2]})).sort((a, b) => a.z - b.z).slice(2); for (const {i} of fs) { const f = (V(i, 0)[0] + V(i + 1, 0)[0]) / 2 - CX, A = (y: number) => V(i, y), B = (y: number) => V(i + 1, y); poly(c, f < 0 ? '#3b3540' : '#17141b', A(-66), B(-66), B(66), A(66)); poly(c, f < 0 ? '#ffd685' : '#d79a3a', A(-40), B(-40), B(-22), A(-22)); } poly(c, '#57505e', V(0, -66), V(1, -66), V(2, -66), V(3, -66)); }});
    Q.sort((a, b) => a.z - b.z).forEach((q) => q.d());
  }} /></AbsoluteFill>;
};
