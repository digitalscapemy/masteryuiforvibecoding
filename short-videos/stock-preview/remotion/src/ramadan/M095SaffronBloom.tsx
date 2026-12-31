import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Makro: benang safron dalam air, warna emas mekar berpusar. Canvas 2D deterministik. */
const TH = [[620, 330, 0.5, 1], [840, 560, -0.7, 1.15], [430, 620, 1.2, 0.95], [690, 800, 0.1, 1.05], [250, 380, -0.3, 0.8], [1060, 330, 2.3, 0.75], [980, 840, -1.1, 0.8]].map((q, i) => ({x: q[0], y: q[1], a: q[2], s: q[3], ph: i * 0.29}));
const PT = (() => { const r = mulberry32(5); return Array.from({length: 1500}, (_, i) => ({n: i % 7, u: r(), ph: r(), sd: r(), a: r() * TAU, s: r(), c: r()})); })();
const thread = (q: (typeof TH)[0], t: number, u: number) => { // u 0..1 sepanjang benang
  const L = 250 * q.s, b = Math.sin(TAU * (t + q.ph)) * 0.35, x = (u - 0.5) * L, y = Math.sin(u * 4 + q.ph * 9) * 24 * q.s + b * 36 * (u - 0.5) ** 2 * 4; const a = q.a + Math.sin(TAU * (t + q.ph)) * 0.16; return [q.x + Math.sin(TAU * (t + q.ph)) * 16 + Math.cos(a) * x - Math.sin(a) * y, q.y + Math.cos(TAU * (t + q.ph)) * 12 + Math.sin(a) * x + Math.cos(a) * y]; };

export const M095SaffronBloom: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(1.5, 0, 0, 1.5, 0, 0);
    const bg = g.createRadialGradient(700, 540, 80, 760, 540, 1300); bg.addColorStop(0, '#fff0b8'); bg.addColorStop(0.35, '#fff6da'); bg.addColorStop(0.7, '#fdfaf0'); bg.addColorStop(1, '#eef0ea'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const S = ['rgba(255,150,0,', 'rgba(255,186,20,', 'rgba(240,96,4,'].map((c) => { const k = document.createElement('canvas'); k.width = k.height = 64; const h = k.getContext('2d')!, q = h.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, c + '0.5)'); q.addColorStop(0.5, c + '0.18)'); q.addColorStop(1, c + '0)'); h.fillStyle = q; h.fillRect(0, 0, 64, 64); return k; });
    g.globalCompositeOperation = 'multiply';
    for (const p of PT) { const q = (t + p.ph) % 1, o = TH[p.n], s0 = thread(o, t - q, p.u); let x = s0[0], y = s0[1]; const side = p.sd > 0.5 ? 1 : -1; const e = 1 - (1 - q) ** 1.6; const a = o.a + (side * Math.PI) / 2 + (p.a - Math.PI) * 0.16 + side * e * (1.5 + p.s * 1.4); const d = e * (120 + p.s * 230) * o.s; x += Math.cos(a) * d + Math.sin(q * 6 + p.a) * 20 * q; y += Math.sin(a) * d * 0.9 + Math.cos(q * 5 + p.a) * 20 * q - q * 26; const r = 9 + e * (54 + p.s * 74); g.globalAlpha = Math.min(1, q * 12) * (1 - q) ** 1.4 * 0.42; g.drawImage(S[p.c < 0.5 ? 0 : p.c < 0.86 ? 1 : 2], x - r, y - r, r * 2, r * 2); }
    // urat halus
    g.globalAlpha = 1; g.lineCap = 'round';
    for (const o of TH) for (let k = 0; k < 14; k++) { const u = (k + 0.5) / 14, side = k % 2 ? 1 : -1; const s0 = thread(o, t, u); g.beginPath(); g.moveTo(s0[0], s0[1]); let a = o.a + (side * Math.PI) / 2, x = s0[0], y = s0[1]; for (let i = 1; i < 26; i++) { a += side * (0.05 + 0.012 * (k % 5)) + Math.sin(i * 0.5 - TAU * 2 * t + k * 1.3) * 0.13; x += Math.cos(a) * 8.6 * o.s; y += Math.sin(a) * 8.6 * o.s; g.lineTo(x, y); } g.strokeStyle = `rgba(226,104,4,${0.13 + 0.05 * (k % 3)})`; g.lineWidth = 3.2 + (k % 3) * 2; g.stroke(); }
    g.globalCompositeOperation = 'source-over';
    // kaustik cahaya
    for (let i = 0; i < 26; i++) { const x = ((i * 271) % 2000) - 40, y = (i * 163) % 1100, w = 0.5 + 0.5 * Math.sin(TAU * (t * (1 + (i % 2)) + i * 0.17)); g.strokeStyle = `rgba(255,255,255,${0.1 + 0.24 * w})`; g.lineWidth = 5; g.beginPath(); g.moveTo(x - 90, y + Math.sin(TAU * t + i) * 10); g.quadraticCurveTo(x, y - 46 + w * 22, x + 96, y + Math.cos(TAU * t + i) * 12); g.stroke(); }
    // benang safron
    for (const o of TH) { for (const [off, col, al] of [[14, '#8a5a10', 0.16], [0, '#7a0c08', 1], [-2, '#c4200e', 1], [-4, '#ff7a3a', 0.8]] as const) { const n = 30; g.globalAlpha = al; const A: number[][] = [], B: number[][] = []; for (let i = 0; i <= n; i++) { const u = i / n, p = thread(o, t, u), q = thread(o, t, Math.min(1, u + 0.02)), m = thread(o, t, Math.max(0, u - 0.02)), a = Math.atan2(q[1] - m[1], q[0] - m[0]); let w = (2.6 + 8.6 * Math.pow(u, 1.5)) * o.s * (col === '#7a0c08' || off === 14 ? 1.25 : col === '#c4200e' ? 0.85 : 0.22); if (u > 0.93) w *= 1.25 - (u - 0.93) * 3; const s = Math.sin(a), c = Math.cos(a), dx = off === 14 ? 10 : 0, dy = off === 14 ? 20 : off * 0.5; A.push([p[0] - s * w + dx, p[1] + c * w + dy]); B.unshift([p[0] + s * w + dx, p[1] - c * w + dy]); } g.fillStyle = col; g.beginPath(); [...A, ...B].forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.fill(); }
      g.globalAlpha = 1; const e = thread(o, t, 1), e0 = thread(o, t, 0.94), a = Math.atan2(e[1] - e0[1], e[0] - e0[0]); g.strokeStyle = '#a8140a'; g.lineWidth = 5 * o.s; for (const d of [-0.6, -0.15, 0.35]) { g.beginPath(); g.moveTo(e[0], e[1]); g.lineTo(e[0] + Math.cos(a + d) * 22 * o.s, e[1] + Math.sin(a + d) * 22 * o.s); g.stroke(); } }
    // buih udara
    for (let i = 0; i < 16; i++) { const q = (t + i * 0.618) % 1, x = 180 + ((i * 337) % 1100) + Math.sin(q * TAU + i) * 18, y = 980 - q * 860, r = (5 + (i % 4) * 4) * Math.sin(q * Math.PI); if (r < 0.5) continue; g.strokeStyle = 'rgba(190,120,20,.5)'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.arc(x - r * 0.3, y - r * 0.3, r * 0.3, 0, TAU); g.fill(); }
    g.setTransform(1, 0, 0, 1, 0, 0);
  });
  return <AbsoluteFill><canvas ref={ref} width={W * 1.5} height={H * 1.5} style={{width: W, height: H}} /></AbsoluteFill>;
};
