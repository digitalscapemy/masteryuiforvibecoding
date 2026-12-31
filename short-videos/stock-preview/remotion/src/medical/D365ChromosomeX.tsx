import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Stipple titik (canvas): kromosom X tiga dimensi berputar; di hujung kanan bawah gegelung kromatin terurai jadi DNA. */
const r = mulberry32(365);
type P = {x: number; y: number; z: number; s: number; b: number; k: number};
const A: P[] = [];
// empat lengan: tiub melengkung dengan gelung berlingkar
[[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([sx, sy], q) => { const len = sy > 0 ? 330 : 250; for (let i = 0; i < 3000; i++) { const u = r(), a = r() * TAU, coil = Math.sin(u * 62 + a * 1) * 7, R = (52 + 24 * Math.sin(Math.PI * Math.min(1, u * 1.12)) + coil) * (u > 0.93 ? Math.sqrt(1 - ((u - 0.93) / 0.07) ** 2 * 0.98) : 1) * (u < 0.1 ? 0.72 + 2.8 * u : 1), cx = sx * (30 + 92 * u ** 1.3 + 10 * Math.sin(u * 5)), cy = sy * u * len; A.push({x: cx + Math.cos(a) * R, y: cy + 6 * Math.sin(a), z: Math.sin(a) * R * 0.95, s: 0, b: Math.sin(u * 62 + a) > 0.1 ? 1 : 0, k: q + (Math.sin(u * 19 + q) > 0.35 ? 10 : 0)}); } });
const BG = Array.from({length: 1900}, () => ({x: r() * W, y: r() * H, s: 0.7 + r() * 1.5, p: r()}));

export const D365ChromosomeX: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.globalAlpha = 1;
    const b = g.createRadialGradient(1180, 480, 60, 1180, 520, 1250); b.addColorStop(0, '#ffeef4'); b.addColorStop(0.55, '#f7d3e2'); b.addColorStop(1, '#e3a9c6'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    g.fillStyle = '#3a2f86'; BG.forEach((p) => { const d = Math.hypot(p.x - 1180, (p.y - 520) * 1.2), v = d > 440 ? 0.1 + 0.28 * Math.exp(-(((d - 520) / 170) ** 2)) : 0.05; g.globalAlpha = v; g.beginPath(); g.arc(p.x + 5 * Math.sin(TAU * (t + p.p)), p.y + 5 * Math.cos(TAU * (t + p.p)), p.s, 0, TAU); g.fill(); });
    const an = TAU * t, ca = Math.cos(an), sa = Math.sin(an), ti = 0.3, ct = Math.cos(ti), st = Math.sin(ti), S = 1.22;
    const D = A.map((p) => { const x = p.x * ca + p.z * sa, z = -p.x * sa + p.z * ca, n = 1 + z / 1500; return {x: 1180 + (x * ct - p.y * st) * S * n, y: 500 + (x * st + p.y * ct) * S * n, z, p}; }).sort((m, n) => m.z - n.z);
    // bayang lembut bertitik
    D.forEach((d) => { const v = d.z > 0 ? 1 : 0.5, li = 0.55 + d.z / 260 - (d.x - 1180) / 1100 - (d.y - 500) / 1300; g.globalAlpha = v; g.fillStyle = d.p.k >= 10 ? (li > 0.6 ? '#ff5f9e' : '#a82a6e') : li > 0.72 ? '#8f86e8' : li > 0.45 ? '#4d43b0' : '#261c66'; g.beginPath(); g.arc(d.x, d.y, (d.p.b ? 4.4 : 2.9) * (0.8 + 0.25 * v), 0, TAU); g.fill(); });
    g.globalAlpha = 1; g.fillStyle = '#ffd1e2'; for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU + an, z = Math.sin(a); if (z < 0) continue; g.beginPath(); g.arc(1180 + Math.cos(a) * 72 * S * ct, 500 + Math.cos(a) * 72 * S * st + 9 * z, 6, 0, TAU); g.fill(); }
    // benang terurai: gelung besar -> heliks DNA ke kiri
    const N = 420; for (let i = 0; i < N; i++) { const u = i / N, x = 1000 - u * 1050, base = 905 + 46 * Math.sin(u * 5.2 + 0.4) + 10 * Math.sin(TAU * (t + u)), co = Math.max(0, 1 - u * 2.6), a = u * 95 - TAU * t * 4, cy = base + Math.sin(a) * 44 * co, cx = x + Math.cos(a) * 26 * co; g.globalAlpha = 0.95; if (co > 0.02) { g.fillStyle = Math.cos(a) > 0 ? '#4d43b0' : '#a59ce8'; g.beginPath(); g.arc(cx, cy, 7 + 5 * co, 0, TAU); g.fill(); } else { const h = u * 118 - TAU * t * 4, am = 25; if (i % 5 === 0) { g.strokeStyle = '#ff8fb8'; g.lineWidth = 3.5; g.beginPath(); g.moveTo(x, base + Math.sin(h) * am); g.lineTo(x, base - Math.sin(h) * am); g.stroke(); } g.fillStyle = '#4d43b0'; g.beginPath(); g.arc(x, base + Math.sin(h) * am, 5.5 + 1.6 * Math.cos(h), 0, TAU); g.fill(); g.fillStyle = '#d23f82'; g.beginPath(); g.arc(x, base - Math.sin(h) * am, 5.5 - 1.6 * Math.cos(h), 0, TAU); g.fill(); } }
    g.globalAlpha = 1;
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
