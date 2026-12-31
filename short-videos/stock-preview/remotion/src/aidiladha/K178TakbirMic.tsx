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

/** Art deco: mikrofon klasik dalam mihrab, reben suara emas beralun mengalir keluar. */
const GD = (c: C, x0: number, y0: number, x1: number, y1: number) => lin(c, x0, y0, x1, y1, [0, '#8a5f1c'], [0.22, '#f5d78a'], [0.42, '#fff6d6'], [0.6, '#d9a441'], [0.82, '#8a5f1c'], [1, '#f0cb74']);
const RB = [['#f2c65c', 1.0, 0], ['#1f9a72', 0.8, 0.14], ['#fff0c4', 0.55, 0.3], ['#d98f2e', 0.9, 0.46], ['#5fd0a4', 0.6, 0.6], ['#f7dc94', 0.75, 0.78]] as [string, number, number][];

export const K178TakbirMic: React.FC = () => {
  const t = useT(), MX = 1330, MY = 500;
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, W, H, [0, '#0a2a24'], [0.5, '#06382e'], [1, '#04140f']); c.fillRect(0, 0, W, H);
    // sinar deco di belakang
    for (let i = 0; i < 48; i++) { const a = (i / 48) * TAU + (TAU * t) / 24; c.fillStyle = i % 2 ? 'rgba(31,154,114,0.13)' : 'rgba(242,198,92,0.075)'; c.beginPath(); c.moveTo(MX, MY); c.arc(MX, MY, 1700, a, a + TAU / 48); c.fill(); }
    // mihrab bertingkat deco
    const mh = (g: number) => { c.beginPath(); c.moveTo(MX - 330 - g, 1100); c.lineTo(MX - 330 - g, 420); c.lineTo(MX - 280 - g * 0.9, 420); c.lineTo(MX - 280 - g * 0.9, 320 - g * 0.4); c.bezierCurveTo(MX - 250 - g * 0.7, 200 - g * 0.6, MX - 90 - g * 0.2, 180 - g * 0.8, MX, 60 - g); c.bezierCurveTo(MX + 90 + g * 0.2, 180 - g * 0.8, MX + 250 + g * 0.7, 200 - g * 0.6, MX + 280 + g * 0.9, 320 - g * 0.4); c.lineTo(MX + 280 + g * 0.9, 420); c.lineTo(MX + 330 + g, 420); c.lineTo(MX + 330 + g, 1100); c.closePath(); }; for (const [g, f] of [[54, '#041611'], [44, 'g'], [36, '#0b4a3a'], [20, 'g'], [14, '#062a22']] as [number, string][]) { mh(g); c.fillStyle = f === 'g' ? GD(c, MX - 380, 0, MX + 380, 1080) : f; c.fill(); } mh(0); c.fillStyle = rad(c, MX, 520, 640, [0, '#18715a'], [0.6, '#0a4033'], [1, '#04211a']); c.fill(); c.save(); mh(0); c.clip(); for (let k = 0; k < 14; k++) for (let i = 0; i < 9; i++) { const x = MX - 320 + i * 80 + (k % 2) * 40, y = 110 + k * 74, o = 0.14 + 0.26 * pulse(t, fr(k / 14 + i * 0.02), 0.1); c.strokeStyle = `rgba(245,215,138,${o})`; c.lineWidth = 2.6; for (const r of [36, 25, 14]) { c.beginPath(); c.arc(x, y, r, Math.PI, 0); c.stroke(); } } c.restore();
    // tiang kiri deco berlapis
    for (let i = 0; i < 4; i++) { const x = 60 + i * 26, h = 560 + i * 120; c.fillStyle = GD(c, x, 0, x + 14, 0); c.fillRect(x, H - h, 12, h); } for (let i = 0; i < 3; i++) { c.fillStyle = '#f0cb74'; c.beginPath(); c.moveTo(60 + i * 26, 0); c.lineTo(72 + i * 26, 0); c.lineTo(72 + i * 26, 220 - i * 60); c.lineTo(60 + i * 26, 220 - i * 60); c.fill(); }
    // reben suara: setiap satu jalur berombak dari mikrofon ke kiri
    const rib = (back: boolean) => RB.forEach(([k, a, p], i) => { if ((i % 2 === 0) !== back) return; const n = 90, up: number[][] = [], lo: number[][] = []; for (let q = 0; q <= n; q++) { const u = q / n, x = MX - 90 - u * 1420, env = Math.pow(u, 0.75) * (190 + 70 * a), y = MY - 6 + env * (0.62 * Math.sin(TAU * (u * 1.25 - 2 * t + p)) + 0.3 * Math.sin(TAU * (u * 2.4 - 3 * t + p * 2))) + (i - 2.5) * 13 * u, w = (5 + 44 * a * Math.pow(u, 0.6)) * (0.36 + 0.64 * Math.abs(Math.cos(TAU * (u * 0.62 - t + p)))); up.push([x, y - w]); lo.push([x, y + w]); } const g = c.createLinearGradient(MX - 90, 0, -80, 0); g.addColorStop(0, k); g.addColorStop(0.7, k); g.addColorStop(1, k + '00'); c.globalAlpha = 0.9; poly(c, g, ...up, ...[...lo].reverse()); c.globalAlpha = 1; c.lineWidth = 3; c.strokeStyle = 'rgba(255,250,226,0.6)'; c.beginPath(); up.forEach(([x, y], q) => (q ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.strokeStyle = 'rgba(4,24,18,0.4)'; c.beginPath(); lo.forEach(([x, y], q) => (q ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); for (let s = 1; s < 5; s++) { c.strokeStyle = 'rgba(4,24,18,0.12)'; c.lineWidth = 2; c.beginPath(); up.forEach(([x, y], q) => { const yy = y + ((lo[q][1] - y) * s) / 5; q ? c.lineTo(x, yy) : c.moveTo(x, yy); }); c.stroke(); } });
    rib(true); rib(false);
    // titik emas mengalir
    for (let i = 0; i < 46; i++) { const u = fr(i / 46 + t * (1 + (i % 2))), x = MX - 80 - u * 1400, y = MY + Math.pow(u, 0.8) * 330 * Math.sin(i * 2.4 + TAU * (u - t)) , s = (2 + (i % 4) * 1.7) * Math.min(1, u * 8, (1 - u) * 5); if (s <= 0) continue; c.fillStyle = i % 3 ? '#fff0c4' : '#f2c65c'; c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); }
    // mikrofon klasik
    c.fillStyle = 'rgba(2,14,10,0.45)'; c.beginPath(); c.roundRect(MX - 104, MY - 176, 236, 372, 104); c.fill(); c.fillStyle = GD(c, MX - 24, 0, MX + 26, 0); c.fillRect(MX - 15, MY + 190, 30, 420); c.fillStyle = GD(c, MX - 60, 0, MX + 60, 0); c.beginPath(); c.moveTo(MX - 62, MY + 168); c.lineTo(MX + 62, MY + 168); c.lineTo(MX + 34, MY + 236); c.lineTo(MX - 34, MY + 236); c.fill(); for (const y of [262, 280, 298]) c.fillRect(MX - 27, MY + y, 54, 9);
    const B = (g: number) => { c.beginPath(); c.roundRect(MX - 114 + g, MY - 190 + g, 228 - g * 2, 372 - g * 2, 108 - g); }; B(0); c.fillStyle = GD(c, MX - 114, MY - 190, MX + 114, MY + 180); c.fill(); B(12); c.fillStyle = '#04211a'; c.fill(); B(17); c.fillStyle = lin(c, MX - 100, 0, MX + 100, 0, [0, '#4a5a56'], [0.3, '#dfeae4'], [0.5, '#8a9c96'], [1, '#2c3b37']); c.fill(); c.save(); B(17); c.clip(); for (let i = 0; i < 11; i++) { const x = MX - 90 + i * 18, vb = 1 + 0.12 * wave(t, 12, i * 0.09); c.fillStyle = '#04211a'; c.fillRect(x - 3.5 * vb, MY - 200, 7 * vb, 400); } for (let i = 0; i < 6; i++) { c.fillStyle = GD(c, MX - 110, 0, MX + 110, 0); c.fillRect(MX - 114, MY - 134 + i * 50, 228, 8); } c.fillStyle = 'rgba(255,255,255,0.22)'; c.beginPath(); c.ellipse(MX - 48, MY - 60, 22, 116, 0.08, 0, TAU); c.fill(); c.restore();
    c.fillStyle = GD(c, MX - 118, MY - 16, MX + 118, MY + 34); c.fillRect(MX - 118, MY - 18, 236, 50); c.fillStyle = '#04211a'; c.fillRect(MX - 118, MY - 10, 236, 34); for (let i = 0; i < 7; i++) { const x = MX - 90 + i * 30, on = pulse(t * 3, fr(i / 7), 0.14); c.save(); c.translate(x, MY + 7); c.rotate(TAU / 8); c.fillStyle = `rgba(245,${205 + 40 * on | 0},${120 + 90 * on | 0},${0.6 + 0.4 * on})`; c.fillRect(-7, -7, 14, 14); c.restore(); } for (const s of [-1, 1]) { c.fillStyle = GD(c, MX + s * 118, MY - 30, MX + s * 146, MY + 40); c.beginPath(); c.roundRect(MX + s * 132 - 15, MY - 30, 30, 72, 9); c.fill(); c.strokeStyle = '#d9a441'; c.lineWidth = 12; c.beginPath(); c.moveTo(MX + s * 134, MY + 40); c.quadraticCurveTo(MX + s * 134, MY + 196, MX + s * 44, MY + 214); c.stroke(); }
    c.strokeStyle = GD(c, 0, 0, W, H); c.lineWidth = 10; c.strokeRect(24, 24, W - 48, H - 48); c.lineWidth = 3; c.strokeRect(42, 42, W - 84, H - 84); for (const [x, y, a] of [[24, 24, 0], [W - 24, 24, 1], [W - 24, H - 24, 2], [24, H - 24, 3]]) { c.save(); c.translate(x, y); c.rotate((a * TAU) / 4); c.fillStyle = '#04140f'; c.fillRect(-8, -8, 90, 90); c.strokeStyle = '#f0cb74'; c.lineWidth = 6; for (const r of [30, 54, 80]) { c.beginPath(); c.arc(0, 0, r, 0, TAU / 4); c.stroke(); } c.restore(); }
  }} /></AbsoluteFill>;
};
