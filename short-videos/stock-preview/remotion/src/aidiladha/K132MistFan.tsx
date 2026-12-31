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

/** Produk 3D licin: kipas tangan penyembur kabus dan botol, bilah berputar dan titisan terapung. */
const PF = (() => { const r = mulberry32(33); return Array.from({length: 90}, () => ({p: r(), a: (r() - 0.5) * 0.62, k: 2 + Math.floor(r() * 3), s: r(), z: r()})); })();
const DR = (() => { const r = mulberry32(3); return Array.from({length: 60}, () => [r() * 2 - 1, r() * 2 - 1, r()]).filter(([a, b]) => Math.abs(a) < 0.92 && Math.abs(b) < 0.95); })();

export const K132MistFan: React.FC = () => {
  const t = useT(), FX = 760, FY = 440 + 9 * wave(t, 1), R = 236;
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, W, H, [0, '#ffe58a'], [0.45, '#ffd35a'], [1, '#f7b42c']); c.fillRect(0, 0, W, H);
    c.fillStyle = rad(c, 640, 300, 900, [0, 'rgba(255,255,236,0.75)'], [1, 'rgba(255,250,210,0)']); c.fillRect(0, 0, W, H);
    c.fillStyle = lin(c, 0, 830, 0, H, [0, '#ffdf7d'], [1, '#f2a91f']); c.fillRect(0, 830, W, 250); c.fillStyle = lin(c, 0, 790, 0, 850, [0, 'rgba(255,235,160,0)'], [0.6, 'rgba(255,240,180,0.8)'], [1, 'rgba(255,230,150,0)']); c.fillRect(0, 790, W, 60);
    const sh = (x: number, y: number, a: number, b: number, o: number) => { c.save(); c.translate(x, y); c.scale(1, b / a); c.fillStyle = rad(c, 0, 0, a, [0, `rgba(150,84,8,${o})`], [0.5, `rgba(150,84,8,${o * 0.5})`], [1, 'rgba(150,84,8,0)']); c.beginPath(); c.arc(0, 0, a, 0, TAU); c.fill(); c.restore(); };
    // podium
    sh(690, 990, 560, 66, 0.55); for (const [y, h, w, a, b, d] of [[930, 62, 430, '#ffffff', '#f3efe4', '#cfc3a6']] as [number, number, number, string, string, string][]) { c.fillStyle = lin(c, 660 - w, 0, 660 + w, 0, [0, d], [0.25, a], [0.7, b], [1, d]); c.beginPath(); c.ellipse(660, y + h, w, 84, 0, 0, Math.PI); c.lineTo(660 - w, y); c.ellipse(660, y, w, 84, 0, Math.PI, 0, true); c.lineTo(660 + w, y + h); c.fill(); c.fillStyle = lin(c, 0, y - 84, 0, y + 84, [0, '#fffefa'], [1, '#f1ebdc']); c.beginPath(); c.ellipse(660, y, w, 84, 0, 0, TAU); c.fill(); }
    // botol penyembur di belakang kiri
    { const x = 372, y = 938; sh(x + 60, y + 4, 190, 34, 0.42); const bw = 98; c.fillStyle = lin(c, x - bw, 0, x + bw, 0, [0, '#5cb8d8'], [0.18, '#c9f0f8'], [0.45, '#8ad6ea'], [0.82, '#3f9fc4'], [1, '#8fdcee']); c.beginPath(); c.moveTo(x - bw, y - 14); c.quadraticCurveTo(x, y + 34, x + bw, y - 14); c.lineTo(x + bw, y - 292); c.bezierCurveTo(x + bw, y - 352, x + 42, y - 352, x + 40, y - 392); c.lineTo(x - 40, y - 392); c.bezierCurveTo(x - 42, y - 352, x - bw, y - 352, x - bw, y - 292); c.fill();
      const wl = y - 236 + 4 * wave(t, 2); c.save(); c.clip(); c.fillStyle = lin(c, x - bw, 0, x + bw, 0, [0, 'rgba(24,120,170,0.6)'], [0.3, 'rgba(120,220,240,0.35)'], [1, 'rgba(16,100,150,0.65)']); c.beginPath(); c.moveTo(x - bw, wl); for (let i = 0; i <= 12; i++) c.lineTo(x - bw + (i / 12) * 2 * bw, wl + 4 * wave(t, 2, i / 12)); c.lineTo(x + bw, y + 40); c.lineTo(x - bw, y + 40); c.fill(); c.fillStyle = 'rgba(230,252,255,0.8)'; c.beginPath(); c.ellipse(x, wl, bw, 9, 0, 0, TAU); c.fill(); for (let i = 0; i < 12; i++) { const u = fr(2 * t + i * 0.37), q = Math.sin(Math.PI * u); c.fillStyle = `rgba(255,255,255,${0.7 * q})`; c.beginPath(); c.arc(x - 62 + ((i * 47) % 124), y - u * 230, 3 + (i % 3) * 2, 0, TAU); c.fill(); } c.restore();
      for (const [a, b, s] of DR) { const X = x + a * bw * 0.94, Y = y - 160 + b * 130, q = 3 + s * 7; c.fillStyle = 'rgba(12,90,130,0.35)'; c.beginPath(); c.arc(X + 1.5, Y + 2.5, q, 0, TAU); c.fill(); c.fillStyle = 'rgba(214,246,252,0.85)'; c.beginPath(); c.arc(X, Y, q * 0.9, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(X - q * 0.3, Y - q * 0.35, q * 0.3, 0, TAU); c.fill(); }
      c.fillStyle = 'rgba(255,255,255,0.75)'; c.beginPath(); c.roundRect(x - 76, y - 290, 17, 250, 9); c.fill();
      c.fillStyle = lin(c, x - 50, 0, x + 50, 0, [0, '#d8d4cc'], [0.3, '#ffffff'], [1, '#bab4a8']); c.beginPath(); c.roundRect(x - 47, y - 430, 94, 46, 10); c.fill(); c.beginPath(); c.roundRect(x - 17, y - 474, 34, 50, 6); c.fill(); c.beginPath(); c.moveTo(x - 62, y - 474); c.lineTo(x + 58, y - 474); c.quadraticCurveTo(x + 76, y - 492, x + 74, y - 506); c.lineTo(x + 66, y - 526); c.quadraticCurveTo(x - 10, y - 552, x - 56, y - 530); c.closePath(); c.fill(); c.fillStyle = '#ff7f5c'; c.beginPath(); c.roundRect(x + 62, y - 518, 20, 28, 5); c.fill(); }
    // pemegang kipas
    sh(FX + 40, 944, 220, 36, 0.45); const hy = 700; c.fillStyle = lin(c, FX - 60, 0, FX + 60, 0, [0, '#cfe9ee'], [0.25, '#ffffff'], [0.6, '#e2f3f5'], [1, '#8fbcc8']); c.beginPath(); c.moveTo(FX - 44, FY + 224); c.bezierCurveTo(FX - 60, hy + 60, FX - 58, 860, FX - 52, 912); c.quadraticCurveTo(FX, 946, FX + 52, 912); c.bezierCurveTo(FX + 58, 860, FX + 60, hy + 60, FX + 44, FY + 224); c.fill(); c.fillStyle = '#28a3b8'; c.beginPath(); c.ellipse(FX, 912, 56, 17, 0, 0, TAU); c.fill(); c.fillStyle = '#ff7f5c'; c.beginPath(); c.arc(FX, hy + 58, 23, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,0.55)'; c.beginPath(); c.ellipse(FX - 6, hy + 50, 11, 6, -0.5, 0, TAU); c.fill(); for (let i = 0; i < 3; i++) { c.fillStyle = `rgba(40,200,170,${0.35 + 0.65 * Math.max(0, wave(t, 2, -i / 3))})`; c.beginPath(); c.arc(FX - 22 + i * 22, hy + 112, 6, 0, TAU); c.fill(); }
    // kepala kipas
    c.fillStyle = 'rgba(150,84,8,0.22)'; c.beginPath(); c.arc(FX + 26, FY + 30, R + 10, 0, TAU); c.fill(); c.fillStyle = rad(c, FX - 60, FY - 70, R * 1.6, [0, '#fbffff'], [0.7, '#c3e6ec'], [1, '#6ea9b8']); c.beginPath(); c.arc(FX, FY, R + 12, 0, TAU); c.fill(); c.fillStyle = rad(c, FX, FY, R, [0, '#1f7f93'], [0.8, '#155f72'], [1, '#0e4757']); c.beginPath(); c.arc(FX, FY, R - 12, 0, TAU); c.fill();
    for (let i = 0; i < 5; i++) { c.save(); c.translate(FX, FY); c.rotate(TAU * (4 * t + i / 5)); c.fillStyle = lin(c, 0, -170, 130, 0, [0, '#eafcff'], [0.5, '#7fdcec'], [1, '#2ba3bb']); c.beginPath(); c.moveTo(14, -20); c.bezierCurveTo(16, -120, 60, -196, 118, -176); c.bezierCurveTo(168, -146, 128, -60, 24, 12); c.fill(); c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 4; c.beginPath(); c.moveTo(22, -40); c.bezierCurveTo(28, -118, 64, -180, 112, -170); c.stroke(); c.restore(); }
    // jeriji
    c.lineCap = 'round'; for (let i = 0; i < 30; i++) { const a = (i / 30) * TAU; c.strokeStyle = 'rgba(12,70,86,0.35)'; c.lineWidth = 6; c.beginPath(); c.moveTo(FX + Math.cos(a) * 60 + 3, FY + Math.sin(a) * 60 + 4); c.lineTo(FX + Math.cos(a + 0.16) * (R - 8) + 3, FY + Math.sin(a + 0.16) * (R - 8) + 4); c.stroke(); c.strokeStyle = '#f6feff'; c.lineWidth = 4; c.beginPath(); c.moveTo(FX + Math.cos(a) * 60, FY + Math.sin(a) * 60); c.lineTo(FX + Math.cos(a + 0.16) * (R - 8), FY + Math.sin(a + 0.16) * (R - 8)); c.stroke(); } for (const q of [112, 172]) { c.strokeStyle = '#f6feff'; c.lineWidth = 4; c.beginPath(); c.arc(FX, FY, q, 0, TAU); c.stroke(); } c.strokeStyle = lin(c, FX - R, FY - R, FX + R, FY + R, [0, '#ffffff'], [0.5, '#bfe3ea'], [1, '#6aa6b6']); c.lineWidth = 22; c.beginPath(); c.arc(FX, FY, R, 0, TAU); c.stroke();
    c.fillStyle = rad(c, FX - 20, FY - 24, 90, [0, '#ffffff'], [0.5, '#ffb79f'], [1, '#e2532f']); c.beginPath(); c.arc(FX, FY, 58, 0, TAU); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(FX, FY, 16, 0, TAU); c.fill(); c.fillStyle = '#1b6f82'; c.beginPath(); c.arc(FX, FY, 7, 0, TAU); c.fill();
    // kabus dan titisan ke kanan
    for (const p of PF) { const u = fr(p.p + p.k * t), d = u * (780 + 260 * p.z), a = p.a + 0.06 * wave(t, 2, p.s), x = FX + 30 + Math.cos(a) * d, y = FY + Math.sin(a) * d + 60 * u * u, q = Math.sin(Math.PI * Math.min(1, u * 1.02)); if (p.s < 0.55) { const rr = 26 + 120 * u; c.fillStyle = rad(c, x, y, rr, [0, `rgba(255,255,255,${0.34 * q})`], [1, 'rgba(255,255,255,0)']); c.beginPath(); c.arc(x, y, rr, 0, TAU); c.fill(); } else { const s = (3 + 9 * p.z) * q; if (s <= 0.2) continue; c.fillStyle = rad(c, x - s * 0.3, y - s * 0.4, s * 1.5, [0, '#ffffff'], [0.5, '#a6e6f4'], [1, '#3fa6c8']); c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); } }
  }} /></AbsoluteFill>;
};
