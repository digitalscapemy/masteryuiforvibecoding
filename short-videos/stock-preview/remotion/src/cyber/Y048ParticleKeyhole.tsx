import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const r = mulberry32(101), CX = 1240, CY = 540;
const P = Array.from({length: 2300}, () => ({p: r(), k: 1 + Math.floor(r() * 2), a: r() * TAU, q: 0.7 + r() * 0.6, s: 0.8 + r() * 2.4, c: Math.floor(r() * 4), tw: 2.2 + r() * 1.2}));
/** Tepi lubang kunci sebagai titik. */
const EDGE: [number, number][] = [];
for (let i = 0; i < 90; i++) { const a = Math.PI * 0.68 + (i / 89) * Math.PI * 1.64; EDGE.push([Math.cos(a) * 92, -60 + Math.sin(a) * 92]); }
for (let i = 0; i < 46; i++) { const k = i / 45; EDGE.push([53 + k * 42, 15 + k * 165], [-53 - k * 42, 15 + k * 165]); }
for (let i = 0; i < 34; i++) EDGE.push([-95 + (i / 33) * 190, 180]);
const COL = ['#6fd8ff', '#ffffff', '#8f7bff', '#3d8bff'];
/** Zarah data berpusar masuk ke lubang kunci bercahaya; tepinya dibina daripada titik yang berdenyut. */
export const Y048ParticleKeyhole: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1;
    const bg = c.createRadialGradient(CX, CY, 40, CX, CY, 1350); bg.addColorStop(0, '#1b2f86'); bg.addColorStop(0.28, '#0d1748'); bg.addColorStop(1, '#03040f'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    for (const p of P) {
      const u = (p.p + t * p.k) % 1, d = (1 - u) ** 1.7, R = 60 + 1500 * d * p.q, a = p.a + p.tw * (1 - d) ** 1.4, u2 = Math.max(0, u - 0.012 - 0.012 * u), d2 = (1 - u2) ** 1.7, R2 = 60 + 1500 * d2 * p.q, a2 = p.a + p.tw * (1 - d2) ** 1.4;
      const x = CX + Math.cos(a) * R, y = CY + Math.sin(a) * R * 0.62, x2 = CX + Math.cos(a2) * R2, y2 = CY + Math.sin(a2) * R2 * 0.62;
      if (x < -60 || x > W + 60 || y < -60 || y > H + 60) continue;
      c.globalAlpha = Math.min(1, u * 4) * Math.min(1, (1 - u) * 14) * (0.35 + 0.6 * u); c.strokeStyle = COL[p.c]; c.lineWidth = p.s * (0.5 + 0.9 * d + 0.3); c.lineCap = 'round'; c.beginPath(); c.moveTo(x2, y2); c.lineTo(x, y); c.stroke();
    }
    c.globalAlpha = 1; c.save(); c.translate(CX, CY);
    const pu = 0.5 + 0.5 * Math.sin(TAU * 2 * t), g = c.createRadialGradient(0, 0, 20, 0, 0, 330); g.addColorStop(0, `rgba(190,235,255,${0.75 + 0.2 * pu})`); g.addColorStop(0.3, 'rgba(90,150,255,.42)'); g.addColorStop(1, 'rgba(80,90,255,0)'); c.fillStyle = g; c.fillRect(-340, -340, 680, 680);
    const path = () => { c.beginPath(); c.arc(0, -60, 84, Math.PI * 0.69, Math.PI * 2.31); c.lineTo(88, 172); c.lineTo(-88, 172); c.closePath(); };
    path(); const f = c.createLinearGradient(0, -150, 0, 180); f.addColorStop(0, '#ffffff'); f.addColorStop(1, '#8fd0ff'); c.fillStyle = f; c.fill();
    c.save(); path(); c.clip(); c.lineWidth = 3; for (let i = 0; i < 9; i++) { const q = ((i / 9 + t * 2) % 1), R = 200 * (1 - q); c.strokeStyle = `rgba(60,90,220,${0.5 * Math.sin(Math.PI * q)})`; c.beginPath(); c.ellipse(0, 10, R, R * 1.25, 0, 0, TAU); c.stroke(); } c.restore();
    EDGE.forEach(([x, y], i) => { const q = 0.5 + 0.5 * Math.sin(TAU * (3 * t - i * 0.02)), k = 1.09 + 0.04 * Math.sin(TAU * 2 * t); c.fillStyle = q > 0.7 ? '#fff' : '#7fe0ff'; c.globalAlpha = 0.6 + 0.4 * q; c.beginPath(); c.arc(x * k, y * k, 3 + 3 * q, 0, TAU); c.fill(); });
    c.globalAlpha = 0.5; c.strokeStyle = '#7fb4ff'; for (const [q, n, s] of [[262, 60, 1], [300, 12, -1]]) { c.lineWidth = n > 20 ? 7 : 2.5; for (let i = 0; i < n; i++) { const a = ((i + s * t * (n > 20 ? 6 : 2)) / n) * TAU; c.beginPath(); c.arc(0, 10, q, a, a + (TAU / n) * (n > 20 ? 0.35 : 0.7)); c.stroke(); } }
    c.restore(); c.globalAlpha = 1;
  });
  return <AbsoluteFill style={{background: '#03040f'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
