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

/** Neon: lampu hias membelit menara, cahaya memanjat lilitan pada malam raya. */
const CX = 1330, BY = 1010, TY = 250;
const BOK = (() => { const r = mulberry32(26); return Array.from({length: 46}, () => ({x: r() * W, y: 520 + r() * 520, r: 10 + r() * 44, k: r(), p: r()})); })();
const HUE = ['80,255,170', '255,80,190', '255,206,90', '90,190,255'];

export const K167MinaretNeon: React.FC = () => {
  const t = useT(), w = (y: number) => 62 + 46 * ((y - TY) / (BY - TY));
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#080414'], [0.6, '#170a2e'], [1, '#2a0f3a']); c.fillRect(0, 0, W, H); const r = mulberry32(2); for (let i = 0; i < 120; i++) { c.fillStyle = `rgba(230,220,255,${0.2 + 0.3 * wave(t, 2, r())})`; c.beginPath(); c.arc(r() * W, r() * 620, 0.7 + r() * 1.3, 0, TAU); c.fill(); }
    for (const b of BOK) { const o = 0.1 + 0.09 * wave(t, 2, b.p); c.fillStyle = `rgba(${HUE[Math.floor(b.k * 4)]},${o})`; c.beginPath(); c.arc(b.x, b.y, b.r, 0, TAU); c.fill(); c.strokeStyle = `rgba(${HUE[Math.floor(b.k * 4)]},${o * 1.2})`; c.lineWidth = 2; c.stroke(); }
    // bumbung bandar gelap
    c.fillStyle = '#0a0618'; c.beginPath(); c.moveTo(-10, 1090); let x = -10; const q = mulberry32(8); while (x < W + 20) { const h = 60 + q() * 130, ww = 60 + q() * 90; c.lineTo(x, 960 - h * 0.6); if (q() > 0.72) { c.arc(x + ww / 2, 960 - h * 0.6, ww * 0.34, Math.PI, 0); } c.lineTo(x + ww, 960 - h * 0.6); x += ww; } c.lineTo(W + 20, 1090); c.fill();
    c.fillStyle = rad(c, CX, 600, 660, [0, 'rgba(120,60,220,0.34)'], [1, 'rgba(120,60,220,0)']); c.fillRect(CX - 660, 0, 1320, H);
    // badan menara gelap dan garis neon
    const tube = (P: () => void, k: string, o = 1, s = 1) => { c.lineJoin = 'round'; c.lineCap = 'round'; for (const [lw, a] of [[24, 0.09], [13, 0.2], [7, 0.75]]) { c.strokeStyle = `rgba(${k},${a * o})`; c.lineWidth = lw * s; P(); c.stroke(); } c.strokeStyle = `rgba(255,255,255,${0.9 * o})`; c.lineWidth = 2.2 * s; P(); c.stroke(); };
    const body = () => { c.beginPath(); c.moveTo(CX - w(BY), BY + 90); c.lineTo(CX - w(TY), TY); c.lineTo(CX + w(TY), TY); c.lineTo(CX + w(BY), BY + 90); }; const N = 720, TURN = 7;
    const P = (u: number) => { const y = BY + 40 - u * (BY + 20 - TY), a = u * TAU * TURN, R = w(y) + 13; return [CX + Math.cos(a) * R, y + Math.sin(a) * 15, Math.sin(a)]; };
    const cable = (front: boolean) => { for (let i = 0; i < N; i++) { const u = i / N, p = P(u), n = P((i + 1) / N); if ((p[2] > 0) !== front) continue; c.strokeStyle = front ? 'rgba(150,120,190,0.55)' : 'rgba(110,84,150,0.24)'; c.lineWidth = 3; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(n[0], n[1]); c.stroke(); } for (let i = 0; i < 168; i++) { const u = (i + 0.5) / 168, p = P(u); if ((p[2] > 0) !== front) continue; const k = HUE[i % 4], run = Math.max(pulse(t, fr(u * 1.0), 0.08), pulse(t, fr(u + 0.5), 0.08)), o = (0.3 + 0.7 * run) * (front ? 1 : 0.4), s = 1 + 0.7 * run; c.fillStyle = `rgba(${k},${0.13 * o})`; c.beginPath(); c.arc(p[0], p[1], 24 * s, 0, TAU); c.fill(); c.fillStyle = `rgba(${k},${0.34 * o})`; c.beginPath(); c.arc(p[0], p[1], 11.5 * s, 0, TAU); c.fill(); c.fillStyle = `rgba(${k},${o})`; c.beginPath(); c.arc(p[0], p[1], 6.4 * s, 0, TAU); c.fill(); c.fillStyle = `rgba(255,255,255,${0.35 + 0.65 * run})`; c.beginPath(); c.arc(p[0], p[1], 3 * s, 0, TAU); c.fill(); } };
    cable(false); body(); c.closePath(); c.fillStyle = lin(c, CX - 100, 0, CX + 100, 0, [0, '#1a0f38'], [0.4, '#2b1a56'], [1, '#0e0824']); c.fill(); tube(body, '176,110,255', 0.75);
    // gelang balkoni
    for (const [y, g] of [[TY, 1.5], [560, 1.34]]) { const R = w(y) * g; c.fillStyle = '#130a2a'; c.beginPath(); c.moveTo(CX - w(y), y + 34); c.lineTo(CX - R, y); c.lineTo(CX + R, y); c.lineTo(CX + w(y), y + 34); c.fill(); tube(() => { c.beginPath(); c.moveTo(CX - w(y), y + 34); c.lineTo(CX - R, y); c.lineTo(CX - R, y - 34); c.lineTo(CX + R, y - 34); c.lineTo(CX + R, y); c.lineTo(CX + w(y), y + 34); }, '80,255,170', 0.85, 0.8); for (let i = 1; i < 10; i++) { c.strokeStyle = 'rgba(80,255,170,0.55)'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(CX - R + (i * R * 2) / 10, y); c.lineTo(CX - R + (i * R * 2) / 10, y - 34); c.stroke(); } }
    // bilik azan dan kubah
    const y0 = TY - 34; tube(() => { c.beginPath(); c.moveTo(CX - 44, y0); c.lineTo(CX - 44, y0 - 74); c.lineTo(CX + 44, y0 - 74); c.lineTo(CX + 44, y0); }, '176,110,255', 0.8, 0.8); tube(() => { c.beginPath(); c.moveTo(CX - 54, y0 - 76); c.bezierCurveTo(CX - 74, y0 - 118, CX - 26, y0 - 138, CX, y0 - 170); c.bezierCurveTo(CX + 26, y0 - 138, CX + 74, y0 - 118, CX + 54, y0 - 76); c.closePath(); }, '255,80,190', 0.8 + 0.2 * wave(t, 2)); c.save(); c.translate(CX, y0 - 192); tube(() => { c.beginPath(); c.moveTo(0, 20); c.lineTo(0, 8); c.moveTo(12, -14); c.arc(0, -8, 14, -0.5, Math.PI + 0.7); }, '255,206,90', 1, 0.62); c.restore();
    for (const y of [420, 700, 850]) { tube(() => { c.beginPath(); c.moveTo(CX - 15, y + 34); c.lineTo(CX - 15, y - 6); c.quadraticCurveTo(CX, y - 36, CX + 15, y - 6); c.lineTo(CX + 15, y + 34); c.closePath(); }, '255,206,90', 0.5 + 0.3 * wave(t, 2, y / 500), 0.6); }
    cable(true);
    // tali lampu dari menara ke bumbung
    for (const [ex, ey, s] of [[180, 830, 0], [1890, 800, 1], [760, 900, 0.5]] as number[][]) { const sx = CX + (ex < CX ? -1 : 1) * w(TY) * 1.5, sy = TY - 20, B = (u: number) => [sx + (ex - sx) * u, sy + (ey - sy) * u + 170 * 4 * u * (1 - u) * 0.6 + 6 * wave(t, 2, s + u * 0.4) * Math.sin(Math.PI * u)]; c.strokeStyle = 'rgba(150,120,190,0.4)'; c.lineWidth = 2.6; c.beginPath(); for (let i = 0; i <= 40; i++) { const p = B(i / 40); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke(); const n = Math.round(Math.hypot(ex - sx, ey - sy) / 44); for (let i = 1; i < n; i++) { const p = B(i / n), k = HUE[i % 4], o = 0.45 + 0.55 * pulse(t * 2, fr(i / n + s), 0.16); c.fillStyle = `rgba(${k},${0.15 * o})`; c.beginPath(); c.arc(p[0], p[1] + 9, 22, 0, TAU); c.fill(); c.fillStyle = `rgba(${k},${o})`; c.beginPath(); c.arc(p[0], p[1] + 9, 7, 0, TAU); c.fill(); c.fillStyle = `rgba(255,255,255,${0.8 * o})`; c.beginPath(); c.arc(p[0], p[1] + 8, 3, 0, TAU); c.fill(); } }
  }} /></AbsoluteFill>;
};
