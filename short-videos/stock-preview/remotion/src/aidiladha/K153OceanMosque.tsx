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

/** Ukiran etsa: masjid di tebing laut dengan menara empat segi, ombak garis menghempas tembok. */
const INK = '#1f3a5c', PA = '#f3ecdb';
const NZ = (() => { const r = mulberry32(9); return Array.from({length: 5000}, () => r()); })();
/** Arsiran garis mendatar mengikut kegelapan k(x,y) 0..1 dalam kawasan. */
const hatchY = (c: C, x0: number, x1: number, y0: number, y1: number, g: number, k: (x: number, y: number) => number, dy: (x: number, y: number) => number = () => 0, col = INK) => { c.fillStyle = col; c.beginPath(); for (let y = y0; y <= y1; y += g) { const top: number[][] = [], bot: number[][] = []; let on = false; const flush = () => { if (top.length > 1) { top.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); for (let i = bot.length - 1; i >= 0; i--) c.lineTo(bot[i][0], bot[i][1]); c.closePath(); } top.length = 0; bot.length = 0; }; for (let x = x0; x <= x1; x += 8) { const v = Math.min(0.95, k(x, y)) * g * 0.5, yy = y + dy(x, y); if (v > 0.24) { top.push([x, yy - v]); bot.push([x, yy + v]); on = true; } else if (on) { flush(); on = false; } } flush(); } c.fill(); };
const CL = [[330, 170, 1.2, 0], [900, 120, 0.9, 0.35], [1560, 210, 1.05, 0.7]];

export const K153OceanMosque: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = PA; c.fillRect(0, 0, W, H);
    hatchY(c, 0, W, 20, 640, 9, (x, y) => Math.max(0, 0.4 - y / 1500 - 0.5 * Math.exp(-(((x - 560) / 420) ** 2) - ((y - 420) / 260) ** 2)) * (0.8 + 0.2 * NZ[(x * 3 + y) % 5000 | 0]));
    // matahari dengan sinar etsa
    c.fillStyle = PA; c.beginPath(); c.arc(560, 420, 96, 0, TAU); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); for (let i = 0; i < 48; i++) { const a = (i / 48) * TAU + (TAU * t) / 24, l = i % 2 ? 54 : 104; c.lineWidth = i % 2 ? 2 : 3.2; c.beginPath(); c.moveTo(560 + Math.cos(a) * 112, 420 + Math.sin(a) * 112); c.lineTo(560 + Math.cos(a) * (120 + l), 420 + Math.sin(a) * (120 + l)); c.stroke(); }
    // awan berlengkung
    for (const [x0, y, s, p] of CL) { const x = x0 + 60 * wave(t, 1, p); const P = () => { c.beginPath(); c.moveTo(x - 190 * s, y + 34 * s); for (const [a, b, r] of [[-130, 6, 50], [-60, -22, 66], [36, -26, 70], [120, 2, 54]]) c.arc(x + a * s, y + b * s, r * s, Math.PI * 1.05, Math.PI * 1.95); c.lineTo(x + 190 * s, y + 34 * s); c.closePath(); }; P(); c.fillStyle = PA; c.fill(); c.save(); P(); c.clip(); hatchY(c, x - 200 * s, x + 200 * s, y - 90 * s, y + 40 * s, 8, (_, q) => Math.max(0, (q - y + 26 * s) / (80 * s)) * 0.55, (q) => 4 * Math.sin(q / 26)); c.restore(); P(); c.strokeStyle = INK; c.lineWidth = 3.4; c.stroke(); }
    // laut jauh
    hatchY(c, 0, W, 640, 760, 8, (x, y) => 0.34 + 0.24 * Math.sin(x / 90 + y * 0.6 + TAU * t * 2) + 0.12 * Math.sin(x / 37 - TAU * t * 3 + y) - 0.55 * Math.exp(-(((x - 560) / 150) ** 2)), (x, y) => 3 * Math.sin(x / 60 + y + TAU * t));
    c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 636); c.lineTo(W, 636); c.stroke();
    // bangunan
    const wall = (x: number, y: number, w: number, h: number, dk = 0.5) => { c.fillStyle = PA; c.fillRect(x, y, w, h); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); hatchY(c, x, x + w, y, y + h, 7, (q) => dk * Math.max(0, (q - x) / w - 0.25) * 1.3 + 0.05, (q) => (q - x) * 0.05); c.restore(); c.strokeStyle = INK; c.lineWidth = 3.6; c.strokeRect(x, y, w, h); };
    const arch = (x: number, y: number, w: number, h: number, fill = 0.85) => { const P = () => { c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + h * 0.42); c.bezierCurveTo(x - w * 0.09, y + h * 0.18, x + w * 0.3, y + h * 0.1, x + w / 2, y); c.bezierCurveTo(x + w * 0.7, y + h * 0.1, x + w * 1.09, y + h * 0.18, x + w, y + h * 0.42); c.lineTo(x + w, y + h); c.closePath(); }; P(); c.fillStyle = PA; c.fill(); c.save(); P(); c.clip(); hatchY(c, x - 10, x + w + 10, y, y + h, 5, () => fill); c.restore(); P(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); };
    // menara empat segi tinggi
    const mx = 1290, mw = 150; wall(mx, 130, mw, 620, 0.9); for (const [y, h] of [[160, 120], [310, 150], [490, 150]]) { c.save(); c.beginPath(); c.rect(mx + 14, y, mw - 28, h); c.clip(); for (let i = -2; i < 8; i++) for (let j = -1; j < 9; j++) { c.save(); c.translate(mx + 10 + i * 26 + (j % 2) * 13, y + j * 22); c.rotate(TAU / 8); c.strokeStyle = INK; c.lineWidth = 2.4; c.strokeRect(-9, -9, 18, 18); c.restore(); } c.restore(); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(mx + 14, y, mw - 28, h); } for (const y of [292, 472]) { c.fillStyle = PA; c.fillRect(mx - 8, y, mw + 16, 12); c.strokeRect(mx - 8, y, mw + 16, 12); }
    for (let i = 0; i < 6; i++) { c.fillStyle = PA; c.beginPath(); c.moveTo(mx + i * 26, 130); c.lineTo(mx + i * 26, 112); c.lineTo(mx + 10 + i * 26, 100); c.lineTo(mx + 20 + i * 26, 112); c.lineTo(mx + 20 + i * 26, 130); c.fill(); c.stroke(); } wall(mx + 50, 72, 50, 34, 0.7); c.fillStyle = PA; c.beginPath(); c.moveTo(mx + 46, 74); c.lineTo(mx + 75, 44); c.lineTo(mx + 104, 74); c.fill(); c.stroke();
    wall(1430, 400, 470, 360, 0.75); for (let i = 0; i < 5; i++) arch(1452 + i * 88, 500, 62, 150); for (let i = 0; i < 18; i++) { c.fillStyle = PA; c.beginPath(); c.moveTo(1430 + i * 26, 400); c.lineTo(1430 + i * 26, 386); c.lineTo(1440 + i * 26, 376); c.lineTo(1450 + i * 26, 386); c.lineTo(1450 + i * 26, 400); c.fill(); c.stroke(); } poly(c, PA, [1500, 380], [1560, 300], [1770, 300], [1830, 380]); c.save(); c.beginPath(); c.moveTo(1500, 380); c.lineTo(1560, 300); c.lineTo(1770, 300); c.lineTo(1830, 380); c.closePath(); c.clip(); for (let i = 0; i < 34; i++) { c.lineWidth = 3; c.beginPath(); c.moveTo(1560 + i * 6.6, 300); c.lineTo(1500 + i * 10.3, 380); c.stroke(); } c.restore(); c.lineWidth = 3.6; c.beginPath(); c.moveTo(1500, 380); c.lineTo(1560, 300); c.lineTo(1770, 300); c.lineTo(1830, 380); c.stroke();
    wall(1050, 560, 244, 200, 0.6); for (let i = 0; i < 3; i++) arch(1070 + i * 74, 610, 52, 120);
    // tembok laut dan batu
    wall(980, 752, 960, 120, 0.8); for (let j = 0; j < 3; j++) for (let i = 0; i < 16; i++) { c.strokeStyle = INK; c.lineWidth = 2.4; c.strokeRect(980 + i * 64 - (j % 2) * 32, 752 + j * 40, 64, 40); }
    for (const [x, y, s] of [[930, 880, 1.3], [1080, 900, 1], [1240, 890, 1.2], [1420, 905, 1], [1600, 892, 1.3], [1790, 902, 1.1]]) { const P = () => { c.beginPath(); c.moveTo(x - 90 * s, y + 60 * s); c.lineTo(x - 66 * s, y - 20 * s); c.lineTo(x - 14 * s, y - 52 * s); c.lineTo(x + 52 * s, y - 34 * s); c.lineTo(x + 92 * s, y + 60 * s); c.closePath(); }; P(); c.fillStyle = PA; c.fill(); c.save(); P(); c.clip(); hatchY(c, x - 90 * s, x + 92 * s, y - 60 * s, y + 60 * s, 7, (q) => 0.25 + 0.55 * ((q - x) / (90 * s) + 0.3), (q) => (q - x) * 0.35); c.restore(); P(); c.strokeStyle = INK; c.lineWidth = 3.6; c.stroke(); }
    // ombak hadapan: lapisan dengan buih bergulung
    for (let l = 0; l < 4; l++) { const y0 = 800 + l * 74, A = 26 + l * 9, L = 380 + l * 90, k = 2, hgt = (x: number) => { const p = x / L + (l % 2 ? k * t : -k * t) + l * 0.3, q = Math.sin(TAU * p); return y0 - A * (q + 0.35 * Math.sin(2 * TAU * p + 1)) - (x > 860 && l === 0 ? 24 * Math.max(0, wave(t, 2, x / 300)) : 0); };
      c.fillStyle = PA; c.beginPath(); c.moveTo(-10, H + 10); for (let x = -10; x <= W + 10; x += 8) c.lineTo(x, hgt(x)); c.lineTo(W + 10, H + 10); c.fill(); c.save(); c.clip(); for (let q = 0; q < 9; q++) { c.strokeStyle = INK; c.lineWidth = Math.max(1, 4.6 - q * 0.3); c.setLineDash([60 + q * 14, 16 + q * 7, 24, 12 + q * 4]); c.lineDashOffset = (l % 2 ? -1 : 1) * q * 31; c.beginPath(); for (let x = -10; x <= W + 10; x += 12) { const y = hgt(x) + 13 + q * 11 + q * q * 0.5; x < 0 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); } c.setLineDash([]); c.restore(); c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); for (let x = -10; x <= W + 10; x += 8) x < 0 ? c.moveTo(x, hgt(x)) : c.lineTo(x, hgt(x)); c.stroke();
      const per = W / L; void per; for (let i = -1; i < 7; i++) { const p0 = 0.75 - l * 0.3, x = (i + p0 - (l % 2 ? k * t : -k * t) % 1) * L; if (x < -80 || x > W + 80) continue; const y = hgt(x); for (let q = 0; q < 6; q++) { const r = 15 - q * 1.5 + l * 2, a = q * 0.9; c.fillStyle = PA; c.beginPath(); c.arc(x + (q - 2.5) * 19, y - 5 + 5 * Math.sin(a), r, 0, TAU); c.fill(); c.lineWidth = 2.8; c.beginPath(); c.arc(x + (q - 2.5) * 19, y - 5 + 5 * Math.sin(a), r, Math.PI * 0.9, Math.PI * 2.2); c.stroke(); } } }
    // percikan pada tembok
    for (let i = 0; i < 46; i++) { const u = fr(2 * t + Math.floor(i / 23) * 0.5 + NZ[i] * 0.06), a = -1.57 + (NZ[i + 60] - 0.5) * 1.5, d = 190 * (0.4 + NZ[i + 120] * 0.6), x = 1000 + Math.floor(i / 23) * 420 + NZ[i + 200] * 70 + Math.cos(a) * d * u, y = 822 + Math.sin(a) * d * u * 1.7 + 230 * u * u, s = (3 + 6 * NZ[i + 300]) * Math.sin(Math.PI * u); if (s < 0.4) continue; c.fillStyle = PA; c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); c.lineWidth = 2.2; c.stroke(); }
    for (let i = 0; i < 6; i++) { const u = fr(t + i * 0.03), x = -60 + u * (W + 120), y = 300 - i * 14 + 50 * Math.sin(u * TAU), f = 13 * wave(t, 11, i * 0.17); c.lineWidth = 4; c.beginPath(); c.moveTo(x - 24, y - f); c.quadraticCurveTo(x - 8, y - 8, x, y); c.quadraticCurveTo(x + 8, y - 8, x + 24, y - f); c.stroke(); }
    c.strokeStyle = INK; c.lineWidth = 7; c.strokeRect(22, 22, W - 44, H - 44); c.lineWidth = 2; c.strokeRect(34, 34, W - 68, H - 68);
  }} /></AbsoluteFill>;
};
