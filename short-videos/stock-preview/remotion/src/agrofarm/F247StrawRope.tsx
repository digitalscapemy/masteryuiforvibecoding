import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Makro tali jerami: tiga lembar berpintal; setiap lembar terdiri daripada 46 helai jerami yang berpintal songsang. */
const PIT = 690, RC = 92, RS = 104, NF = 46, SEG = 104;
const FB = (() => { const r = mulberry32(12); return Array.from({length: 3 * NF}, () => ({h: r(), w: 6.5 + r() * 6, c: r(), j: (r() - 0.5) * 0.12, q: 0.93 + r() * 0.12})); })();
const FUZZ = (() => { const r = mulberry32(77); return Array.from({length: 96}, () => ({x: r(), s: Math.floor(r() * 3), a: r() * TAU, l: 50 + r() * 150, b: (r() - 0.5) * 1.4, d: (r() - 0.5) * 1.6, w: 1.6 + r() * 3, p: r()})); })();
const PALC = [[246, 208, 112], [226, 176, 74], [252, 226, 150], [196, 142, 52], [236, 192, 92], [214, 188, 112]];

export const F247StrawRope: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    const bg = g.createRadialGradient(760, 420, 80, 960, 540, 1180); bg.addColorStop(0, '#2f4a86'); bg.addColorStop(0.45, '#182b58'); bg.addColorStop(1, '#070d20'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 26; i++) { const r = mulberry32(i + 300), x = r() * W + Math.sin(TAU * (t + r())) * 40, y = r() * H + Math.cos(TAU * (t + r())) * 24, R = 30 + r() * 110, f = g.createRadialGradient(x, y, 0, x, y, R); f.addColorStop(0, 'rgba(255,206,120,0.09)'); f.addColorStop(0.8, 'rgba(255,206,120,0.05)'); f.addColorStop(1, 'rgba(255,206,120,0)'); g.fillStyle = f; g.beginPath(); g.arc(x, y, R, 0, TAU); g.fill(); }
    const cyAt = (x: number) => 560 - (x - 960) * 0.06 + Math.sin(TAU * (x / 2600 + t)) * 8;
    // bayang
    g.save(); g.globalAlpha = 0.5; const sd = g.createLinearGradient(0, 700, 0, 900); sd.addColorStop(0, 'rgba(2,4,14,0.9)'); sd.addColorStop(1, 'rgba(2,4,14,0)'); g.fillStyle = sd; g.fillRect(0, 690, W, 240); g.restore();
    const tw = 2 * t; // dua pusingan pintalan setiap loop
    type Sg = {z: number; x0: number; y0: number; x1: number; y1: number; w: number; c: string; hi: number; d?: boolean};
    const seg: Sg[] = [], dx = (W + 120) / SEG;
    const pos = (s: number, f: number, x: number, j: number, q: number) => {
      const a = TAU * (x / PIT - tw + s / 3), cy = Math.sin(a) * RC, cz = Math.cos(a) * RC, b = -TAU * (x / PIT * 1.0 - tw) * 1 + TAU * (f / NF) + j * Math.sin(x / 90 + f), r = RS * q;
      return [cy + Math.sin(b) * r, cz + Math.cos(b) * r, Math.cos(b), Math.sin(b), cz];
    };
    for (let s = 0; s < 3; s++) for (let f = 0; f < NF; f++) {
      const m = FB[s * NF + f]; let p = pos(s, f, -60, m.j, m.q);
      for (let i = 0; i < SEG; i++) {
        const x0 = -60 + i * dx, x1 = x0 + dx, n = pos(s, f, x1, m.j, m.q);
        if ((p[2] + n[2]) / 2 > -0.12) {
          // cahaya dari atas kiri; ceruk antara lembar gelap
          const ny = p[3], nz = p[2], l = Math.max(0, -ny * 0.72 + nz * 0.55), dep = Math.max(0, Math.min(1, (p[1] + 110) / 260)), k = (0.22 + 0.95 * l) * (0.3 + 0.7 * dep) * (0.86 + m.h * 0.22), c = PALC[Math.floor(m.c * 5.99)], hi = Math.max(0, l - 0.72) * dep;
          seg.push({z: p[1] + n[1] - 34, x0, y0: cyAt(x0) + p[0] + 1.6, x1: x1 + 1, y1: cyAt(x1) + n[0] + 1.6, w: m.w * (0.55 + 0.45 * Math.max(0.2, nz)) + 5, c: `rgb(${34 + 60 * l * dep | 0},${18 + 36 * l * dep | 0},${8 + 8 * dep | 0})`, hi: 0, d: true});
          seg.push({z: p[1] + n[1], x0, y0: cyAt(x0) + p[0], x1: x1 + 1.5, y1: cyAt(x1) + n[0], w: m.w * (0.55 + 0.45 * Math.max(0.2, nz)) + 1.4, c: `rgb(${Math.min(255, c[0] * k + 14) | 0},${Math.min(255, c[1] * k + 10) | 0},${Math.min(255, c[2] * k + 18 * (1 - l)) | 0})`, hi});
        }
        p = n;
      }
    }
    seg.sort((a, b) => a.z - b.z);
    const fz = (front: boolean) => { for (const q of FUZZ) { const x = -80 + ((q.x + t * 2 * PIT / (W + 160) * 0) % 1) * (W + 160), a = TAU * (x / PIT - tw + q.s / 3), b = q.a - TAU * (x / PIT - tw), y = Math.sin(a) * RC + Math.sin(b) * RS, z = Math.cos(a) * RC + Math.cos(b) * RS; if (z > 20 !== front) continue; const e = Math.max(0, Math.min(1, (Math.abs(y) - 60) / 90)), dir = Math.sin(b) > 0 ? 1 : -1, l = q.l * (0.35 + 0.65 * e), y0 = cyAt(x) + y; g.strokeStyle = front ? `rgba(255,232,160,${0.35 + 0.5 * e})` : 'rgba(150,112,60,0.8)'; g.lineWidth = q.w; g.beginPath(); g.moveTo(x, y0); g.quadraticCurveTo(x + l * 0.5 * Math.sign(q.d), y0 + dir * l * 0.2, x + l * Math.sign(q.d), y0 + dir * l * (0.35 + 0.4 * Math.abs(q.b)) + Math.sin(TAU * (t * 2 + q.p)) * 5); g.stroke(); } };
    fz(false);
    for (const q of seg) { g.strokeStyle = q.c; g.lineWidth = q.w; g.beginPath(); g.moveTo(q.x0, q.y0); g.lineTo(q.x1, q.y1); g.stroke(); if (q.hi > 0.02) { g.strokeStyle = `rgba(255,250,220,${Math.min(0.85, q.hi * 2.6)})`; g.lineWidth = q.w * 0.3; g.beginPath(); g.moveTo(q.x0, q.y0 - q.w * 0.2); g.lineTo(q.x1, q.y1 - q.w * 0.2); g.stroke(); } }
    fz(true);
    for (let i = 0; i < 60; i++) { const r = mulberry32(i + 700), u = (t * (1 + (i % 2)) + r()) % 1, x = r() * W + u * 90, y = 330 + r() * 420 - u * 160 + Math.sin(TAU * (u + r())) * 20; g.fillStyle = `rgba(255,224,150,${Math.sin(Math.PI * u) * 0.7})`; g.beginPath(); g.arc(x, y, 1 + r() * 2.6, 0, TAU); g.fill(); }
    const v = g.createLinearGradient(0, 0, W, 0); v.addColorStop(0, 'rgba(4,8,22,0.55)'); v.addColorStop(0.22, 'rgba(4,8,22,0)'); v.addColorStop(0.78, 'rgba(4,8,22,0)'); v.addColorStop(1, 'rgba(4,8,22,0.7)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#070d20'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
