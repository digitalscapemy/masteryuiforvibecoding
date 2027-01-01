import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Trofi kristal bersegi 3D: sisi dikira normal dan kilauan, berputar penuh; sinar pelangi di lantai. */
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
const PR = [[0.02, 300], [1.05, 300], [1.12, 268], [0.72, 236], [0.34, 190], [0.26, 90], [0.3, -20], [0.5, -80], [0.82, -116], [0.6, -140], [0.02, -142]], N = 12;
const BALL = A(7, (i) => { const a = -Math.PI / 2 + (i / 6) * Math.PI; return [Math.max(0.005, Math.cos(a)) * 0.98, -290 - Math.sin(a) * 150] as number[]; }).reverse();

export const P0101CrystalTrophy: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#0b1c3c'}}>
      <Cv d={(c) => {
        const g = c.createRadialGradient(1120, 460, 40, 1120, 520, 1250); g.addColorStop(0, '#3f7cc4'); g.addColorStop(0.45, '#163a72'); g.addColorStop(1, '#071228'); c.fillStyle = g; c.fillRect(0, 0, W, H); for (let i = 0; i < 26; i++) { const r = mulberry32(i + 2), x = r() * W, y = r() * 800, R = 20 + r() * 80; c.fillStyle = `rgba(170,210,255,${0.05 + 0.04 * Math.sin(TAU * (t + r()))})`; c.beginPath(); c.arc(x, y, R, 0, TAU); c.fill(); }
        const fl = c.createLinearGradient(0, 800, 0, H); fl.addColorStop(0, '#1d4a86'); fl.addColorStop(1, '#081630'); c.fillStyle = fl; c.fillRect(0, 810, W, 270); const X = 1120, Y = 560, a0 = TAU * t, S = 150;
        for (let i = 0; i < 10; i++) { const a = a0 * 1 + (i / 10) * TAU, s = Math.sin(a), q = c.createLinearGradient(X, 850, X + s * 900, 1040), h = (i * 36) % 360; q.addColorStop(0, `hsla(${h},95%,70%,${0.34 * Math.max(0, Math.cos(a) * 0.5 + 0.5)})`); q.addColorStop(1, `hsla(${(h + 60) % 360},95%,70%,0)`); c.fillStyle = q; c.beginPath(); c.moveTo(X, 850); c.lineTo(X + s * 900 - 70, 1070); c.lineTo(X + s * 900 + 70, 1070); c.fill(); }
        c.fillStyle = 'rgba(3,10,26,0.5)'; c.beginPath(); c.ellipse(X, 866, 230, 30, 0, 0, TAU); c.fill();
        const solid = (P: number[][], n: number, off: number) => { const F: {z: number; f: () => void}[] = []; for (let j = 0; j < P.length - 1; j++) for (let k = 0; k < n; k++) { const a = a0 + ((k + off) / n) * TAU, b = a0 + ((k + 1 + off) / n) * TAU, [r0, y0] = P[j], [r1, y1] = P[j + 1], v = [[Math.cos(a) * r0 * S, y0, Math.sin(a) * r0 * S], [Math.cos(b) * r0 * S, y0, Math.sin(b) * r0 * S], [Math.cos(b) * r1 * S, y1, Math.sin(b) * r1 * S], [Math.cos(a) * r1 * S, y1, Math.sin(a) * r1 * S]], m = (a + b) / 2, sl = Math.atan2((r0 - r1) * S, y0 - y1), nx = Math.cos(m) * Math.cos(sl), ny = -Math.sin(sl), nz = Math.sin(m) * Math.cos(sl), back = nz > 0; F.push({z: nz, f: () => { const sp = Math.max(0, -nx * 0.55 - ny * 0.6 - nz * 0.58) ** 5, rim = (1 - Math.abs(nz)) ** 2, h = 205 + 60 * Math.sin(m * 2 + j), L = back ? 30 + 22 * Math.abs(Math.sin(m * 3 + j)) : 46 + 30 * Math.abs(Math.sin(m * 2.5 + j * 1.7)); c.beginPath(); v.forEach((p, i) => (i ? c.lineTo(X + p[0], Y + p[1] + p[2] * 0.16) : c.moveTo(X + p[0], Y + p[1] + p[2] * 0.16))); c.closePath(); c.fillStyle = `hsla(${h},80%,${L}%,${back ? 0.5 : 0.32})`; c.fill(); if (!back) { c.fillStyle = `rgba(255,255,255,${Math.min(0.95, sp * 1.5 + rim * 0.2)})`; c.fill(); } c.strokeStyle = `rgba(225,242,255,${back ? 0.25 : 0.65})`; c.lineWidth = back ? 1 : 2; c.stroke(); }}); } F.sort((p, q) => q.z - p.z).forEach((q) => q.f()); };
        solid(PR, N, 0); solid(BALL, 14, 0.5);
        for (let i = 0; i < 9; i++) { const r = mulberry32(i + 30), k = pulse(t, r(), 0.05), x = X + (r() - 0.5) * 300, y = 200 + r() * 600, L = 90 * k; if (k < 0.05) continue; c.fillStyle = `rgba(255,255,255,${k})`; c.beginPath(); c.moveTo(x, y - L); c.quadraticCurveTo(x, y, x + L, y); c.quadraticCurveTo(x, y, x, y + L); c.quadraticCurveTo(x, y, x - L, y); c.quadraticCurveTo(x, y, x, y - L); c.fill(); }
      }} />
    </AbsoluteFill>
  );
};
