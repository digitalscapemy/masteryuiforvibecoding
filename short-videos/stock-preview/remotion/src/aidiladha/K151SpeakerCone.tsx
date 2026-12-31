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

/** Makro studio: kon pembesar suara mengepam mengikut takbir, debu emas melantun dari permukaan. */
const CX = 720, CY = 540;
const DU = (() => { const r = mulberry32(88); return Array.from({length: 420}, () => ({a: r() * TAU, d: Math.sqrt(r()) * 360, h: 30 + r() * 190, p: r() * 0.12, s: 1.2 + r() * 3.4, o: (r() - 0.5) * 90, c: r()})); })();
const BEAT = [0, 0.125, 0.25, 0.5, 0.625, 0.75];

export const K151SpeakerCone: React.FC = () => {
  const t = useT(), hit = BEAT.reduce((m, b) => m + pulse(t, b + 0.02, 0.018), 0), ring = BEAT.reduce((m, b) => { const u = fr(t - b); return m + (u < 0.12 ? Math.exp(-u * 34) * Math.sin(u * 420) : 0); }, 0), ex = hit * 1 + ring * 0.25;
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, W, H, [0, '#191417'], [0.5, '#0f0c10'], [1, '#060507']); c.fillRect(0, 0, W, H);
    // panel kotak pembesar suara: kayu gelap berurat
    const r = mulberry32(4); for (let i = 0; i < 90; i++) { const y = r() * H; c.strokeStyle = `rgba(${150 + r() * 60 | 0},${90 + r() * 40 | 0},50,${0.03 + r() * 0.05})`; c.lineWidth = 1 + r() * 5; c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= W; x += 60) c.lineTo(x, y + 9 * Math.sin(x / 210 + i) + 4 * Math.sin(x / 70 + i * 2)); c.stroke(); }
    c.fillStyle = rad(c, 420, 180, 900, [0, 'rgba(255,196,130,0.24)'], [1, 'rgba(255,190,120,0)']); c.fillRect(0, 0, W, H);
    // gelombang bunyi ke kanan
    for (let i = 0; i < 7; i++) { const u = fr(i / 7 + 1 * t * 2), R = 470 + u * 1150, o = 0.42 * (1 - u) * Math.min(1, u * 5); c.strokeStyle = `rgba(255,186,104,${o})`; c.lineWidth = 3 + 9 * (1 - u); c.beginPath(); c.arc(CX, CY, R, -0.52, 0.52); c.stroke(); }
    // bingkai logam dan skru
    c.fillStyle = 'rgba(0,0,0,0.6)'; c.beginPath(); c.arc(CX + 22, CY + 30, 486, 0, TAU); c.fill();
    const cg = c.createConicGradient(0.6, CX, CY); [['#c88a4c', 0], ['#ffe2b6', 0.1], ['#7c4a20', 0.24], ['#e5ab68', 0.4], ['#4f2c12', 0.52], ['#ffd7a0', 0.68], ['#8a5426', 0.84], ['#c88a4c', 1]].forEach(([k, o]) => cg.addColorStop(o as number, k as string)); c.fillStyle = cg; c.beginPath(); c.arc(CX, CY, 478, 0, TAU); c.fill(); c.fillStyle = '#2a1c16'; c.beginPath(); c.arc(CX, CY, 438, 0, TAU); c.fill();
    for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + 0.2, x = CX + Math.cos(a) * 458, y = CY + Math.sin(a) * 458; c.fillStyle = '#3a2113'; c.beginPath(); c.arc(x + 2, y + 3, 16, 0, TAU); c.fill(); c.fillStyle = rad(c, x - 4, y - 5, 20, [0, '#fff3da'], [0.5, '#c99055'], [1, '#6a3f1c']); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.fill(); c.save(); c.translate(x, y); c.rotate(a * 3); c.fillStyle = '#4a2a12'; c.fillRect(-9, -2.4, 18, 4.8); c.fillRect(-2.4, -9, 4.8, 18); c.restore(); }
    // getah surround berlekuk
    const S = 1 + 0.028 * ex; for (let q = 0; q < 26; q++) { const u = q / 25, R = 432 - u * 78, l = Math.sin(u * Math.PI), sh = Math.cos(u * Math.PI); c.fillStyle = `rgb(${18 + 34 * l + 22 * sh | 0},${16 + 30 * l + 18 * sh | 0},${20 + 34 * l + 18 * sh | 0})`; c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.fill(); }
    c.save(); c.beginPath(); c.arc(CX, CY, 432, 0, TAU); c.clip(); c.strokeStyle = `rgba(255,206,150,${0.42 + 0.1 * ex})`; c.lineWidth = 9; c.beginPath(); c.arc(CX, CY, 398, 3.5, 4.7); c.stroke(); c.strokeStyle = 'rgba(255,206,150,0.14)'; c.lineWidth = 16; c.beginPath(); c.arc(CX, CY, 396, 3.1, 5.1); c.stroke(); c.restore();
    // kon: cincin alur serat, bergerak ke arah kamera
    for (let q = 0; q < 44; q++) { const u = q / 43, R = (354 - u * 210) * (1 + (0.012 + 0.03 * u) * ex), k = 0.5 + 0.5 * Math.sin(q * 1.57), b = 22 + 26 * k + 16 * (1 - u); c.fillStyle = `rgb(${b * 1.12 | 0},${b * 1.02 | 0},${b * 1.08 | 0})`; c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.fill(); }
    c.fillStyle = rad(c, CX - 120, CY - 150, 520, [0, 'rgba(255,214,164,0.4)'], [0.45, 'rgba(255,200,140,0.09)'], [1, 'rgba(0,0,0,0.5)']); c.beginPath(); c.arc(CX, CY, 356 * S, 0, TAU); c.fill();
    c.lineWidth = 1.4; for (let i = 0; i < 90; i++) { const a = (i / 90) * TAU; c.strokeStyle = `rgba(255,226,190,${0.04 + 0.05 * Math.max(0, Math.cos(a - 3.9))})`; c.beginPath(); c.moveTo(CX + Math.cos(a) * 150, CY + Math.sin(a) * 150); c.lineTo(CX + Math.cos(a) * 350, CY + Math.sin(a) * 350); c.stroke(); }
    // tudung debu tengah berkilat tembaga, corak bintang
    const cr = 146 * (1 + 0.06 * ex); c.fillStyle = 'rgba(0,0,0,0.55)'; c.beginPath(); c.arc(CX + 10, CY + 14, cr + 8, 0, TAU); c.fill(); c.fillStyle = rad(c, CX - 48, CY - 58, cr * 1.7, [0, '#fff0d4'], [0.2, '#f2b678'], [0.55, '#a96230'], [1, '#371a0c']); c.beginPath(); c.arc(CX, CY, cr, 0, TAU); c.fill(); c.save(); c.translate(CX, CY); for (let k = 0; k < 2; k++) { c.rotate(TAU / 8); c.strokeStyle = 'rgba(70,30,10,0.55)'; c.lineWidth = 5; const s = cr * 0.62; c.strokeRect(-s, -s, s * 2, s * 2); c.strokeStyle = 'rgba(255,232,198,0.5)'; c.lineWidth = 2; c.strokeRect(-s - 2, -s - 2, s * 2, s * 2); } c.restore(); c.fillStyle = 'rgba(255,250,236,0.85)'; c.beginPath(); c.ellipse(CX - 52, CY - 66, 32 + 3 * ex, 17, -0.7, 0, TAU); c.fill();
    // debu emas
    for (const d of DU) { let h = 0; for (const b of BEAT) { const u = fr(t - b - d.p * 0.12) / 0.118; if (u < 1) h = Math.max(h, 4 * u * (1 - u)); } const x = CX + Math.cos(d.a) * d.d + d.o * h * 0.6, y = CY + Math.sin(d.a) * d.d * 0.94 - d.h * h * (1.15 - d.d / 520), s = d.s * (1 + 0.7 * h); if (h > 0.02) { c.fillStyle = 'rgba(0,0,0,0.35)'; c.beginPath(); c.arc(CX + Math.cos(d.a) * d.d + 6, CY + Math.sin(d.a) * d.d * 0.94 + 8, d.s, 0, TAU); c.fill(); } c.fillStyle = d.c > 0.7 ? '#fff2cf' : d.c > 0.3 ? '#ffc877' : '#d98f3f'; c.globalAlpha = 0.55 + 0.45 * h; c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); c.globalAlpha = 1; }
    c.fillStyle = lin(c, 1180, 0, W, 0, [0, 'rgba(6,5,7,0)'], [1, 'rgba(6,5,7,0.6)']); c.fillRect(1180, 0, 740, H);
  }} /></AbsoluteFill>;
};
