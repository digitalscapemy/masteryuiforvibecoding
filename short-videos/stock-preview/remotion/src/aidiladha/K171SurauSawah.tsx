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

/** Latar gaya anime: surau kayu di tengah sawah, gelombang angin melalui padi, awan besar. */
const RI = (() => { const r = mulberry32(19); return Array.from({length: 1300}, () => { const u = Math.pow(r(), 1.7); return {x: r() * (W + 80) - 40, u, y: 742 + u * 350, h: 16 + u * 108, p: r(), k: r()}; }).sort((a, b) => a.y - b.y); })();
const puff = (c: C, x: number, y: number, r: number, a: string, b: string) => { c.fillStyle = lin(c, 0, y - r, 0, y + r, [0, a], [0.62, a], [1, b]); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
const CLD = (() => { const r = mulberry32(35); return Array.from({length: 44}, (_, i) => { const u = i / 43; return {x: (u - 0.5) * 900, y: -Math.sin(u * Math.PI) * 250 * (0.5 + r() * 0.7) * (0.8 + 0.4 * Math.sin(u * 9)), r: 54 + Math.sin(u * Math.PI) * 74 * (0.5 + r() * 0.6)}; }).sort((a, b) => a.y - b.y); })();

export const K171SurauSawah: React.FC = () => {
  const t = useT(), wind = (x: number, y: number) => 0.5 + 0.5 * Math.sin(TAU * (2 * t - x / 1000 - (y - 740) / 900)) * (0.8 + 0.2 * Math.sin(TAU * (t + x / 640)));
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, 0, 720, [0, '#1f77d0'], [0.45, '#5cb0ec'], [0.85, '#c8edf5'], [1, '#f2fbe8']); c.fillRect(0, 0, W, H);
    // awan kumulus besar dan kecil
    const cl = (X: number, Y: number, s: number, o: number) => { c.save(); c.globalAlpha = o; c.translate(X, Y); c.scale(s, s); for (const p of CLD) puff(c, p.x + 5 * wave(t, 1, p.r / 90), p.y, p.r, '#ffffff', '#bfe0f4'); c.fillStyle = '#d9eefa'; c.beginPath(); c.ellipse(0, 40, 520, 40, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < 12; i++) { const p = CLD[i * 3 + 3]; c.beginPath(); c.arc(p.x - p.r * 0.2, p.y - p.r * 0.3, p.r * 0.5, 0, TAU); c.fill(); } c.restore(); };
    cl(1420 + 34 * wave(t, 1), 560, 1.08, 1); cl(300 + 26 * wave(t, 1, 0.3), 620, 0.62, 0.95); for (let i = 0; i < 3; i++) { const x = fr(i / 3 + t) * (W + 900) - 450; cl(x, 170 + i * 74, 0.24 + i * 0.05, 0.9); }
    // gunung biru dan garis pokok
    for (const [k, y, a, s] of [['#8fc3dc', 668, 96, 0.3], ['#6fa9c4', 694, 58, 2.2]] as [string, number, number, number][]) { c.fillStyle = k; c.beginPath(); c.moveTo(-10, 760); for (let x = -10; x <= W + 10; x += 20) c.lineTo(x, y - a * Math.abs(Math.sin(x / 420 + s)) - 12 * Math.sin(x / 90 + s)); c.lineTo(W + 10, 760); c.fill(); }
    for (let i = 0; i < 70; i++) { const x = i * 28 - 10, h = 20 + ((i * 37) % 26); c.fillStyle = i % 2 ? '#2f7a5a' : '#3f8f62'; c.beginPath(); c.ellipse(x, 726, 24, h, 0, 0, TAU); c.fill(); } for (let i = 0; i < 11; i++) { const x = 60 + i * 176 + ((i * 53) % 60), h = 66 + ((i * 41) % 40), sw = 4 * wave(t, 2, i * 0.13); c.strokeStyle = '#4a6a4c'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, 728); c.quadraticCurveTo(x + 6, 728 - h * 0.5, x + 10, 728 - h); c.stroke(); for (let k = 0; k < 7; k++) { const a = -2.9 + k * 0.48; c.strokeStyle = k % 2 ? '#2f7a4e' : '#58a866'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 10, 728 - h); c.quadraticCurveTo(x + 10 + Math.cos(a) * 20, 720 - h + Math.sin(a) * 14, x + 10 + Math.cos(a) * 36 + sw, 734 - h + Math.sin(a) * 16); c.stroke(); } }
    // sawah: petak jauh dengan batas
    c.fillStyle = lin(c, 0, 730, 0, H, [0, '#a9dc6a'], [0.35, '#6fbf4c'], [1, '#2f7f3c']); c.fillRect(0, 730, W, 360); for (let j = 0; j < 26; j++) { const u = j / 26, y = 738 + u * u * 340; c.strokeStyle = `rgba(226,246,140,${0.36 - u * 0.2})`; c.lineWidth = 2 + u * 9; c.beginPath(); for (let x = -10; x <= W + 10; x += 40) { const g = wind(x, y); const yy = y - g * (3 + 12 * u); x < 0 ? c.moveTo(x, yy) : c.lineTo(x, yy); } c.stroke(); }
    // batas sawah bercahaya air
    poly(c, '#8fd3e8', [980, 752], [1010, 752], [760, 1090], [560, 1090]); poly(c, 'rgba(255,255,255,0.6)', [986, 752], [992, 752], [650, 1090], [610, 1090]); for (let i = 0; i < 9; i++) { const u = fr(i / 9 + t), v = u * u, y = 754 + v * 330, x = 992 - v * 330; c.fillStyle = `rgba(255,255,255,${0.75 * Math.min(1, u * 5)})`; c.beginPath(); c.ellipse(x, y, 5 + 60 * v, 1 + 4 * v, 0, 0, TAU); c.fill(); }
    const rice = (from: number, to: number) => { c.lineCap = 'round'; for (const p of RI) { if (p.u < from || p.u >= to) continue; if (Math.abs(p.x - (992 - p.u * 350)) < 14 + p.u * 92) continue; const g = wind(p.x, p.y), b = (g * 0.75 + 0.1 * Math.sin(TAU * (4 * t + p.p))) * p.h * 0.75, tx = p.x + b, ty = p.y - p.h * (1 - g * 0.2); c.strokeStyle = g > 0.72 ? '#dff58c' : p.k > 0.6 ? '#8fd458' : p.k > 0.28 ? '#54a844' : '#2f7f3c'; c.lineWidth = 1.6 + p.u * 5; c.beginPath(); c.moveTo(p.x, p.y + 6); c.quadraticCurveTo(p.x + b * 0.2, p.y - p.h * 0.6, tx, ty); c.stroke(); if (p.k > 0.8) { c.strokeStyle = '#f2dc7a'; c.lineWidth = 2.4 + p.u * 6; c.setLineDash([2, 5 + p.u * 5]); c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(tx + p.h * 0.16, ty + p.h * 0.02, tx + p.h * 0.24, ty + p.h * 0.16); c.stroke(); c.setLineDash([]); } } };
    rice(0, 0.12);
    // surau bertiang
    c.save(); c.translate(1380, 842); c.fillStyle = 'rgba(24,80,50,0.45)'; c.beginPath(); c.ellipse(20, 12, 250, 22, 0, 0, TAU); c.fill(); for (const x of [-190, -96, 0, 96, 190]) { c.fillStyle = '#5b4032'; c.fillRect(x - 9, -78, 18, 92); c.fillStyle = '#9a7358'; c.fillRect(x - 9, -78, 6, 92); } c.fillStyle = '#7d583f'; c.fillRect(-226, -92, 452, 20); c.fillStyle = '#b58a63'; c.fillRect(-226, -92, 452, 6);
    c.fillStyle = lin(c, -200, 0, 200, 0, [0, '#c79462'], [0.6, '#a87246'], [1, '#7f5232']); c.fillRect(-202, -210, 404, 120); for (let i = 0; i < 27; i++) { c.fillStyle = 'rgba(70,40,24,0.28)'; c.fillRect(-202 + i * 15, -210, 2.4, 120); } for (let i = 0; i < 4; i++) { const x = -154 + i * 103; c.fillStyle = '#3f2c26'; c.fillRect(x - 29, -192, 58, 84); c.fillStyle = 'rgba(255,214,130,0.55)'; c.fillRect(x - 29, -192, 58, 84); const s = 8 * wave(t, 2, -i * 0.1); c.fillStyle = 'rgba(255,255,255,0.86)'; c.beginPath(); c.moveTo(x - 29, -192); c.lineTo(x - 1, -192); c.bezierCurveTo(x - 6 + s, -160, x - 16 + s * 1.6, -140, x - 14 + s * 2, -114); c.lineTo(x - 29, -112); c.fill(); c.beginPath(); c.moveTo(x + 29, -192); c.lineTo(x + 1, -192); c.bezierCurveTo(x + 8 + s, -160, x + 18 + s * 1.2, -140, x + 17 + s * 1.6, -114); c.lineTo(x + 29, -112); c.fill(); c.strokeStyle = '#f3e4c4'; c.lineWidth = 5; c.strokeRect(x - 29, -192, 58, 84); c.fillStyle = '#7d583f'; c.fillRect(x - 33, -108, 66, 8); }
    const rf = (y: number, w: number, h: number, tw: number) => { poly(c, lin(c, 0, y - h, 0, y, [0, '#7f8f9c'], [1, '#4f5f6e']), [-w, y], [-tw, y - h], [tw, y - h], [w, y]); c.strokeStyle = 'rgba(240,248,252,0.35)'; c.lineWidth = 2; for (let i = 0; i <= 26; i++) { const u = i / 26; c.beginPath(); c.moveTo(-w + u * 2 * w, y); c.lineTo(-tw + u * 2 * tw, y - h); c.stroke(); } c.fillStyle = '#33414e'; c.fillRect(-w, y - 3, w * 2, 8); c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(-tw, y - h - 2, tw * 2, 4); }; rf(-206, 256, 96, 104); c.fillStyle = '#a87246'; c.fillRect(-92, -334, 184, 36); for (let i = 0; i < 9; i++) { c.fillStyle = '#3f2c26'; c.fillRect(-82 + i * 19, -328, 11, 24); } rf(-330, 128, 84, 8); c.fillStyle = '#f0bd4c'; c.fillRect(-3, -462, 6, 50); c.beginPath(); c.arc(0, -420, 8, 0, TAU); c.fill(); c.strokeStyle = '#f0bd4c'; c.lineWidth = 5; c.beginPath(); c.arc(0, -476, 12, -0.7, Math.PI + 0.7); c.stroke();
    c.fillStyle = '#7d583f'; for (let i = 0; i < 6; i++) c.fillRect(-286 + i * 11, -14 - i * 14, 40, 7); c.strokeStyle = '#5b4032'; c.lineWidth = 6; c.beginPath(); c.moveTo(-288, 6); c.lineTo(-222, -84); c.stroke(); c.restore();
    rice(0.12, 1);
    // burung bangau putih terbang
    for (let i = 0; i < 5; i++) { const u = fr(t + i * 0.036), x = -80 + u * (W + 160), y = 540 - i * 22 - 90 * Math.sin(u * Math.PI), f = 24 * wave(t, 8, i * 0.17); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - 40, y - f); c.quadraticCurveTo(x - 14, y - 12, x + 2, y - 3); c.quadraticCurveTo(x + 8, y - 14, x + 24, y - f * 1.05); c.quadraticCurveTo(x + 18, y - 2, x + 12, y + 3); c.lineTo(x + 40, y - 2); c.lineTo(x + 12, y + 7); c.lineTo(x - 34, y + 9); c.fill(); }
    // helai daun terbang
    for (let i = 0; i < 12; i++) { const u = fr(i / 12 + 2 * t), x = -60 + u * (W + 120), y = 700 + ((i * 83) % 260) - 80 * Math.sin(u * TAU + i); c.save(); c.translate(x, y); c.rotate(u * 14 + i); c.fillStyle = i % 2 ? '#e6f58c' : '#8fd458'; c.beginPath(); c.ellipse(0, 0, 13, 4.4, 0, 0, TAU); c.fill(); c.restore(); }
    c.fillStyle = rad(c, 420, 120, 900, [0, 'rgba(255,255,230,0.42)'], [1, 'rgba(255,255,230,0)']); c.fillRect(0, 0, W, H);
  }} /></AbsoluteFill>;
};
