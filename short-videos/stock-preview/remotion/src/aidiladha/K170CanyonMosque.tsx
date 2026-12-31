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

/** Lapisan batu abstrak: pintu masjid terpahat di dinding ngarai berlapis, jalur cahaya turun, pasir mengalir. */
const BAND = ['#7a2f3a', '#a8433c', '#d0673f', '#e8925a', '#f3b985', '#c4553f', '#8f3a4c', '#5c2a4a', '#b9503c', '#ea9f66'];
const wav = (x: number, k: number) => 34 * Math.sin(x / 310 + k * 0.55) + 17 * Math.sin(x / 128 + k * 1.3) + 7 * Math.sin(x / 47 + k * 2.1);
const CX = 1210, DW = 178;
const SA = (() => { const r = mulberry32(44); return Array.from({length: 520}, () => ({x: (r() - 0.5) * 34, p: r(), k: 2 + Math.floor(r() * 3), s: 1 + r() * 2.2, o: 0.35 + r() * 0.6})); })();

export const K170CanyonMosque: React.FC = () => {
  const t = useT(), sh = 0.5 + 0.5 * wave(t, 1);
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = '#5c2a4a'; c.fillRect(0, 0, W, H);
    // jalur batu
    for (let k = 0; k < 24; k++) { const y0 = k * 52 - 60; c.fillStyle = BAND[(k * 7) % 10]; c.beginPath(); c.moveTo(-10, H + 20); for (let x = -10; x <= W + 10; x += 12) c.lineTo(x, y0 + wav(x, k * 0.6)); c.lineTo(W + 10, H + 20); c.fill(); for (let q = 0; q < 3; q++) { c.strokeStyle = q % 2 ? 'rgba(255,226,186,0.24)' : 'rgba(60,18,44,0.2)'; c.lineWidth = 2 + q; c.beginPath(); for (let x = -10; x <= W + 10; x += 12) { const y = y0 + 12 + q * 13 + wav(x, k * 0.6 + q * 0.16); x < 0 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); } }
    // langit sempit di celah atas
    c.fillStyle = lin(c, 0, 0, 0, 190, [0, '#4fa3d8'], [1, '#bfe4ee']); c.beginPath(); c.moveTo(560, -10); c.bezierCurveTo(700, 60, 830, 40, 960, 120); c.bezierCurveTo(1080, 176, 1180, 70, 1320, 100); c.bezierCurveTo(1500, 130, 1600, 40, 1760, -10); c.fill(); c.strokeStyle = 'rgba(255,214,160,0.9)'; c.lineWidth = 9; c.stroke();
    // dinding celah kiri dan kanan yang gelap di hadapan
    // fasad pahat: ceruk besar
    const nic = (g: number) => { c.beginPath(); c.moveTo(CX - DW * 2.1 - g, 936 + g * 0.2); c.lineTo(CX - DW * 2.1 - g, 470); c.bezierCurveTo(CX - DW * 2.1 - g, 300 - g, CX - DW * 0.8, 290 - g, CX, 186 - g * 1.4); c.bezierCurveTo(CX + DW * 0.8, 290 - g, CX + DW * 2.1 + g, 300 - g, CX + DW * 2.1 + g, 470); c.lineTo(CX + DW * 2.1 + g, 936 + g * 0.2); c.closePath(); };
    nic(22); c.fillStyle = 'rgba(60,16,40,0.45)'; c.fill(); nic(0); c.fillStyle = lin(c, CX - 400, 0, CX + 400, 0, [0, '#7a2f3a'], [0.35, '#c9603f'], [0.7, '#eda56c'], [1, '#f7c894']); c.fill(); c.save(); nic(0); c.clip(); for (let k = 0; k < 19; k++) { c.strokeStyle = k % 2 ? 'rgba(255,232,196,0.3)' : 'rgba(110,36,46,0.24)'; c.lineWidth = 9; c.beginPath(); for (let x = CX - 420; x <= CX + 420; x += 12) { const y = 190 + k * 42 + wav(x, k * 0.5) * 0.45; x === CX - 420 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); }
    // empat tiang pahat
    for (const s of [-1.76, -1.02, 1.02, 1.76]) { const x = CX + s * DW; c.fillStyle = 'rgba(80,24,44,0.4)'; c.fillRect(x - 40, 420, 66, 530); c.fillStyle = lin(c, x - 26, 0, x + 26, 0, [0, '#9a4038'], [0.4, '#f2b27a'], [0.75, '#ffd9a8'], [1, '#c4694a']); c.fillRect(x - 25, 430, 50, 520); c.fillStyle = '#ffdcb0'; for (const [y, w, h] of [[420, 78, 17], [437, 64, 12], [906, 66, 12], [918, 80, 24]]) c.fillRect(x - w / 2, y, w, h); }
    // ambang berukir
    c.fillStyle = '#f7c894'; c.fillRect(CX - 390, 384, 780, 36); c.fillStyle = 'rgba(110,36,46,0.5)'; c.fillRect(CX - 390, 414, 780, 8); for (let i = 0; i < 19; i++) { c.save(); c.translate(CX - 370 + i * 41, 401); c.rotate(TAU / 8); c.fillStyle = i % 2 ? '#a8433c' : '#2f7f8a'; c.fillRect(-9, -9, 18, 18); c.restore(); }
    // pintu dalam bercahaya
    const dr = (g: number) => { c.beginPath(); c.moveTo(CX - DW * 0.62 - g, 940); c.lineTo(CX - DW * 0.62 - g, 640); c.bezierCurveTo(CX - DW * 0.62 - g, 540 - g, CX - DW * 0.2, 520 - g, CX, 456 - g * 1.3); c.bezierCurveTo(CX + DW * 0.2, 520 - g, CX + DW * 0.62 + g, 540 - g, CX + DW * 0.62 + g, 640); c.lineTo(CX + DW * 0.62 + g, 940); c.closePath(); }; for (const [g, k] of [[30, '#8f3a4c'], [20, '#f7c894'], [9, '#2f7f8a'], [0, '#3a1230']] as [number, string][]) { dr(g); c.fillStyle = k; c.fill(); } dr(0); c.fillStyle = lin(c, 0, 470, 0, 940, [0, 'rgba(255,196,96,0.55)'], [0.6, 'rgba(255,214,130,0.95)'], [1, 'rgba(255,240,196,1)']); c.fill(); c.save(); dr(0); c.clip(); for (let i = 0; i < 3; i++) { const s = 1 - i * 0.26; c.fillStyle = ['rgba(150,60,40,0.55)', 'rgba(214,120,56,0.6)', 'rgba(255,238,190,0.95)'][i]; const w = DW * 0.62 * s * 0.8, y = 640 + i * 26; c.beginPath(); c.moveTo(CX - w, 940); c.lineTo(CX - w, y); c.bezierCurveTo(CX - w, y - 70 * s, CX - w * 0.3, y - 84 * s, CX, y - 130 * s); c.bezierCurveTo(CX + w * 0.3, y - 84 * s, CX + w, y - 70 * s, CX + w, y); c.lineTo(CX + w, 940); c.fill(); } c.strokeStyle = '#5c2a2a'; c.lineWidth = 3.4; const lx = 7 * wave(t, 1); c.beginPath(); c.moveTo(CX, 440); c.lineTo(CX + lx, 640); c.stroke(); c.fillStyle = '#5c2a2a'; c.beginPath(); c.moveTo(CX + lx - 17, 648); c.lineTo(CX + lx + 17, 648); c.lineTo(CX + lx + 23, 684); c.lineTo(CX + lx, 706); c.lineTo(CX + lx - 23, 684); c.fill(); c.fillStyle = '#fff3c4'; c.beginPath(); c.arc(CX + lx, 674, 11 + 1.4 * wave(t, 5), 0, TAU); c.fill(); c.restore(); c.restore();
    // jalur cahaya dari celah
    for (let i = 0; i < 4; i++) { const x = 760 + i * 150 + 130 * (sh - 0.5) * 2, w = 60 + i * 14, o = 0.10 + 0.09 * wave(t, 1, i * 0.12); poly(c, lin(c, x, 60, x + 380, 1000, [0, `rgba(255,240,196,${o + 0.18})`], [1, 'rgba(255,230,170,0)']), [x, 40], [x + w, 40], [x + w + 420, 1020], [x + 300, 1020]); }
    // lantai pasir dan bukit kecil
    c.fillStyle = lin(c, 0, 930, 0, H, [0, '#f4c07c'], [1, '#b86a44']); c.beginPath(); c.moveTo(-10, 1090); c.lineTo(-10, 950); c.quadraticCurveTo(400, 910, 800, 946); c.quadraticCurveTo(1200, 962, W + 10, 930); c.lineTo(W + 10, 1090); c.fill(); for (let q = 0; q < 6; q++) { c.strokeStyle = 'rgba(150,76,50,0.24)'; c.lineWidth = 3; c.beginPath(); for (let x = -10; x <= W + 10; x += 16) { const y = 966 + q * 20 + 7 * Math.sin(x / 70 + q + TAU * t) + 5 * Math.sin(x / 160 + q * 2); x < 0 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); } poly(c, `rgba(255,240,190,${0.5 + 0.1 * wave(t, 2)})`, [CX - 100, 940], [CX + 100, 940], [CX + 210, 1090], [CX - 300, 1090]);
    // aliran pasir dari atas
    for (const [fx, y0, y1, w] of [[884, 118, 958, 1], [1652, 60, 950, 0.7]]) { c.fillStyle = lin(c, 0, y0, 0, y1, [0, 'rgba(255,224,164,0.75)'], [1, 'rgba(255,224,164,0.45)']); c.beginPath(); c.moveTo(fx - 7 * w, y0); for (let i = 0; i <= 20; i++) c.lineTo(fx - (7 + i * 0.9) * w + 2.4 * wave(t, 4, -i * 0.12), y0 + ((y1 - y0) * i) / 20); for (let i = 20; i >= 0; i--) c.lineTo(fx + (7 + i * 0.9) * w + 2.4 * wave(t, 4, -i * 0.12), y0 + ((y1 - y0) * i) / 20); c.fill(); for (const s of SA) { const u = fr(s.p + s.k * t), y = y0 + u * u * (y1 - y0), x = fx + s.x * w * (0.4 + u); c.fillStyle = `rgba(255,240,200,${s.o * Math.min(1, u * 9)})`; c.fillRect(x, y, s.s, s.s * (1.5 + 5 * u)); } c.fillStyle = '#f9d193'; c.beginPath(); c.moveTo(fx - 150 * w, y1 + 24); c.quadraticCurveTo(fx - 40 * w, y1 - 30 * w, fx, y1 - 42 * w); c.quadraticCurveTo(fx + 40 * w, y1 - 30 * w, fx + 150 * w, y1 + 24); c.fill(); for (let i = 0; i < 9; i++) { const u = fr(3 * t + i / 9); c.fillStyle = `rgba(255,236,196,${0.2 * (1 - u)})`; c.beginPath(); c.arc(fx + (i - 4) * 12 * w * (1 + u), y1 - 30 - 46 * u, 12 + 30 * u, 0, TAU); c.fill(); } }
    // siluet tebing hadapan
    c.fillStyle = '#3a1230'; c.beginPath(); c.moveTo(-10, -10); c.lineTo(330, -10); c.bezierCurveTo(250, 200, 360, 340, 250, 540); c.bezierCurveTo(180, 700, 260, 860, 130, 1090); c.lineTo(-10, 1090); c.fill(); for (let q = 0; q < 14; q++) { c.strokeStyle = `rgba(150,60,70,${0.4 - q * 0.02})`; c.lineWidth = 5; c.beginPath(); const y = 60 + q * 74; c.moveTo(-10, y + 20); c.bezierCurveTo(90, y - 16, 160, y + 30, 268 - 26 * Math.sin(q), y); c.stroke(); } c.strokeStyle = 'rgba(255,190,130,0.55)'; c.lineWidth = 6; c.beginPath(); c.moveTo(330, -10); c.bezierCurveTo(250, 200, 360, 340, 250, 540); c.bezierCurveTo(180, 700, 260, 860, 130, 1090); c.stroke();
    c.fillStyle = '#4b1a38'; c.beginPath(); c.moveTo(W + 10, -10); c.lineTo(1800, -10); c.bezierCurveTo(1850, 260, 1720, 460, 1810, 700); c.bezierCurveTo(1850, 850, 1790, 960, 1850, 1090); c.lineTo(W + 10, 1090); c.fill();
  }} /></AbsoluteFill>;
};
