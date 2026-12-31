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

/** Seni kinetik: fasad segi tiga berlipat membuka dan menutup dalam gelombang mengikut matahari. */
const S = 150, RH = S * 0.866;
const mx = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * Math.max(0, Math.min(1, k)));
const css = (a: number[]) => `rgb(${a.map((v) => Math.round(Math.max(0, Math.min(255, v)))).join(',')})`;

export const K174KineticFacade: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    // di sebalik panel: kaca teal dengan cahaya dalaman
    c.fillStyle = lin(c, 0, 0, W, H, [0, '#0f5560'], [0.5, '#1c7f86'], [1, '#0b3a48']); c.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) { c.fillStyle = `rgba(255,214,140,${0.13 + 0.09 * wave(t, 1, i * 0.13)})`; c.fillRect(i * 240 - 40, 0, 90, H); } c.strokeStyle = 'rgba(190,240,240,0.2)'; c.lineWidth = 4; for (let j = 0; j < 6; j++) { c.beginPath(); c.moveTo(0, j * 200 + 60); c.lineTo(W, j * 200 + 60); c.stroke(); }
    const la = -2.3 + 0.7 * wave(t, 1), Lx = Math.cos(la), Ly = Math.sin(la);
    for (let j = -1; j < H / RH + 1; j++) for (let i = -2; i < (W / S) * 2 + 3; i++) {
      const up = ((i + j) % 2 + 2) % 2 === 0, x = (i * S) / 2, y = j * RH, V = up ? [[x, y + RH], [x + S, y + RH], [x + S / 2, y]] : [[x, y], [x + S / 2, y + RH], [x + S, y]], G = [(V[0][0] + V[1][0] + V[2][0]) / 3, (V[0][1] + V[1][1] + V[2][1]) / 3];
      const d = Math.hypot(G[0] - 960, G[1] - 540), op = 0.5 + 0.5 * Math.sin(TAU * (t - d / 1500) + 0.35 * Math.sin(Math.atan2(G[1] - 540, G[0] - 960) * 6)), o = op * op * (3 - 2 * op);
      // tiga kelopak berengsel pada sisi: hujungnya bergerak dari pusat ke sisi
      const lf = 1 - 0.86 * o, tilt = o; for (let k = 0; k < 3; k++) { const A = V[k], B = V[(k + 1) % 3], M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], T = [M[0] + (G[0] - M[0]) * lf, M[1] + (G[1] - M[1]) * lf], nx = (G[0] - M[0]) / Math.hypot(G[0] - M[0], G[1] - M[1]), ny = (G[1] - M[1]) / Math.hypot(G[0] - M[0], G[1] - M[1]), lit = 0.62 + (nx * -Lx + ny * -Ly) * (0.12 + 0.34 * tilt); const base = [246, 240, 230], cop = [206, 128, 78], c1 = mx(mx([96, 104, 120], base, lit), cop, 0.12 + 0.5 * tilt * (lit > 0.6 ? 1 : 0.6));
        if (o > 0.05) { c.fillStyle = `rgba(3,28,36,${0.42 * (1 - o * 0.4)})`; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.lineTo(T[0] + 14 * o - Lx * 12 * o, T[1] + 16 * o - Ly * 10 * o); c.fill(); }
        const q = 0.5, Q = [M[0] + (T[0] - M[0]) * 1, M[1] + (T[1] - M[1]) * 1]; void q; poly(c, css(c1), A, [M[0], M[1]], Q); poly(c, css(c1.map((v) => v * (0.86 + 0.1 * (1 - tilt)))), [M[0], M[1]], B, Q); c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(Q[0], Q[1]); c.lineTo(B[0], B[1]); c.stroke(); c.strokeStyle = 'rgba(90,60,50,0.24)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(M[0], M[1]); c.lineTo(Q[0], Q[1]); c.stroke(); }
      c.strokeStyle = '#8a5638'; c.lineWidth = 7; c.lineJoin = 'round'; c.beginPath(); V.forEach(([a, b], k) => (k ? c.lineTo(a, b) : c.moveTo(a, b))); c.closePath(); c.stroke(); c.strokeStyle = '#e9b58a'; c.lineWidth = 2.6; c.stroke(); if (o < 0.5) { c.fillStyle = `rgba(206,128,78,${1 - o * 2})`; c.beginPath(); c.arc(G[0], G[1], 7, 0, TAU); c.fill(); }
    }
    for (let j = 0; j < H / RH + 2; j++) for (let i = -1; i < W / S + 2; i++) { const x = i * S + (j % 2 ? S / 2 : 0) , y = j * RH; c.fillStyle = 'rgba(40,24,20,0.45)'; c.beginPath(); c.arc(x + 3, y + 4, 12, 0, TAU); c.fill(); c.fillStyle = rad(c, x - 4, y - 4, 15, [0, '#fff0dc'], [0.5, '#dc9a66'], [1, '#8a5638']); c.beginPath(); c.arc(x, y, 11, 0, TAU); c.fill(); }
    c.fillStyle = rad(c, 960 + Lx * 700, 540 + Ly * 420, 1300, [0, 'rgba(255,246,216,0.42)'], [0.6, 'rgba(255,240,210,0.04)'], [1, 'rgba(20,30,50,0.34)']); c.fillRect(0, 0, W, H);
  }} /></AbsoluteFill>;
};
