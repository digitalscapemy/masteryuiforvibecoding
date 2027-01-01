import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas neon: dua bibir mantel beralun simetri, titik iridofor berkelip menurut gelombang. */
const r = mulberry32(7), SP = R(900, () => ({u: r(), v: r(), s: 2 + r() * 6, p: r(), h: r(), m: r() > 0.5 ? 1 : -1})), DS = R(160, () => [r() * W, r() * H, r(), 1 + r() * 2.4]);
export const G0707GiantClamMantle: React.FC = () => {
  const t = useT();
  return <Cv d={(c) => {
    const g = c.createRadialGradient(960, 640, 40, 960, 620, 1150); g.addColorStop(0, '#0c2a5a'); g.addColorStop(0.5, '#071238'); g.addColorStop(1, '#03040f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (const d of DS) { c.globalAlpha = 0.25 + 0.2 * wave(t, 2, d[2]); c.fillStyle = '#7fc4ff'; c.beginPath(); c.arc(d[0] + 14 * wave(t, 1, d[2]), d[1], d[3], 0, TAU); c.fill(); } c.globalAlpha = 1;
    // titik pada mantel: u sepanjang, v dari celah (0) ke tepi (1)
    const op = 24 + 9 * wave(t, 2), pt = (u: number, v: number, m: number) => { const x = 210 + 1500 * u, en = Math.sin(Math.PI * Math.min(1, Math.max(0, u))) ** 0.45, wv = 64 * Math.sin(u * TAU * 3.5 + m * 0.4 + 0.5 * Math.sin(TAU * t)), rip = (26 * Math.sin(TAU * (u * 9 - 2 * t) + m) + 12 * Math.sin(TAU * (u * 17 + 3 * t))) * v; return [x, 660 + wv * (0.35 + 0.65 * v) * en + m * (op * en + v * 250 * en) + rip * en, en]; };
    // cangkerang bergelombang
    for (const m of [-1, 1]) { c.fillStyle = '#121a3a'; c.strokeStyle = '#3a4a86'; c.lineWidth = 5; c.beginPath(); for (let i = 0; i <= 120; i++) { const u = i / 120, p = pt(u, 1.0, m); const y = p[1] + m * (40 + 30 * Math.abs(Math.sin(u * Math.PI * 7))) * p[2]; i ? c.lineTo(p[0], y) : c.moveTo(p[0], y); } for (let i = 120; i >= 0; i--) { const p = pt(i / 120, 0.3, m); c.lineTo(p[0], p[1]); } c.closePath(); c.fill(); c.stroke(); }
    for (const m of [-1, 1]) {
      for (let k = 0; k < 15; k++) { const v0 = k / 15, v1 = (k + 1.15) / 15; c.beginPath(); for (let i = 0; i <= 150; i++) { const p = pt(i / 150, v0, m); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } for (let i = 150; i >= 0; i--) { const p = pt(i / 150, v1, m); c.lineTo(p[0], p[1]); } c.closePath(); const gl = 0.5 + 0.5 * Math.sin(TAU * (v0 * 1.2 - 2 * t)); c.fillStyle = `hsl(${mix(262, 205, v0) + 14 * gl},${78}%,${mix(13, 36, v0 ** 1.4) + gl * 7}%)`; c.fill(); }
      for (const [v, w, col] of [[1, 20, 'rgba(40,220,255,.25)'], [1, 8, '#3fe6ff'], [0.97, 3, '#eaffff'], [0.02, 9, 'rgba(190,90,255,.7)']] as [number, number, string][]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); for (let i = 0; i <= 170; i++) { const p = pt(i / 170, v, m); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke(); }
      // jalur urat
      for (let i = 1; i < 60; i++) { const u = i / 60; c.strokeStyle = `hsla(${190 + 70 * Math.sin(i)},90%,66%,.2)`; c.lineWidth = 3; c.beginPath(); for (let k = 0; k <= 10; k++) { const p = pt(u + 0.006 * Math.sin(k + i), 0.1 + 0.085 * k, m); k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke(); } }
    for (const s of SP) { const p = pt(s.u, 0.06 + 0.9 * s.v, s.m), gl = Math.max(0, Math.sin(TAU * (s.u * 2 + s.v * 0.6 - 2 * t + s.p * 0.12))) ** 2, q = s.s * (0.6 + 0.8 * gl) * p[2]; if (p[2] < 0.25) continue; const h = s.h > 0.66 ? 172 : s.h > 0.33 ? 196 : 286; c.fillStyle = `hsla(${h},100%,62%,${0.16 + 0.24 * gl})`; c.beginPath(); c.arc(p[0], p[1], q * 2.6, 0, TAU); c.fill(); c.fillStyle = `hsl(${h},100%,${64 + 26 * gl}%)`; c.beginPath(); c.arc(p[0], p[1], q, 0, TAU); c.fill(); }
    // sifon
    for (const [u, s] of [[0.36, 34], [0.66, 46]]) { const p = pt(u, 0, 1), q = pt(u, 0, -1), y = (p[1] + q[1]) / 2, z = s * (1 + 0.14 * wave(t, 2, u)); c.fillStyle = '#02030c'; c.beginPath(); c.ellipse(p[0], y, z * 1.7, z * 0.72, 0, 0, TAU); c.fill(); c.strokeStyle = '#c78fff'; c.lineWidth = 7; c.stroke(); c.strokeStyle = '#ffe6ff'; c.lineWidth = 2; c.stroke(); }
  }} />;
};
