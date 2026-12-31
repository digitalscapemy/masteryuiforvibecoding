import React from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pointillism: bot sotong bersama barisan lampu terang di laut malam, setiap titik cat berubah mengikut ombak. */
const r = mulberry32(64), HZ = 560;
type D = {x: number; y: number; s: number; n: number; m: number};
const grid = (n: number, y0: number, y1: number, s0: number, s1: number): D[] => Array.from({length: n}, () => { const y = y0 + r() * (y1 - y0); return {x: r() * (W + 40) - 20, y, s: s0 + r() * (s1 - s0), n: r(), m: r()}; });
const SKY = grid(2300, -10, HZ + 6, 7, 13), SEA = grid(3300, HZ - 4, H + 10, 8, 15);
const BX = 1240, LAMP = Array.from({length: 11}, (_, i) => ({x: -250 + i * 50, y: -196 - 16 * Math.sin((i / 10) * Math.PI)}));
const HULL: D[] = []; while (HULL.length < 620) { const x = -330 + r() * 700, y = -84 + r() * 116, top = -46 - 40 * Math.max(0, (x - 120) / 250) ** 1.6 - 14 * Math.max(0, (-x - 200) / 130), bot = 22 - 50 * Math.max(0, (x - 170) / 200) ** 1.5; if (y > top && y < bot) HULL.push({x, y, s: 5 + r() * 4, n: r(), m: r()}); }
const CAB: D[] = []; while (CAB.length < 260) { const x = -60 + r() * 170, y = -150 + r() * 104; CAB.push({x, y, s: 5 + r() * 3.5, n: r(), m: r()}); }
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * Math.max(0, Math.min(1, k)));
const rgb = (a: number[]) => `rgb(${a.map((v) => Math.round(Math.max(0, Math.min(255, v)))).join(',')})`;
export const F343SquidBoat: React.FC = () => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.setTransform(2, 0, 0, 2, 0, 0); c.fillStyle = '#07142e'; c.fillRect(0, 0, W, H);
    const dot = (x: number, y: number, s: number, col: string, sy = 1) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, s, s * sy, 0, 0, TAU); c.fill(); };
    const lx = BX - 10, bob = 6 * Math.sin(TAU * 2 * t), tilt = 0.012 * Math.sin(TAU * (2 * t + 0.2)), glow = 0.95 + 0.05 * Math.sin(TAU * 3 * t);
    // langit: biru tua dengan aura hijau putih sekitar lampu, bintang berkelip
    for (const d of SKY) { const dd = Math.hypot((d.x - lx) / 1.25, d.y - 360), g = Math.exp(-((dd / 300) ** 1.25)) * glow, band = 0.5 + 0.5 * Math.sin(d.x / 260 + d.y / 90 + 1.2 * Math.sin(TAU * t + d.y / 200)); let col = mix([11, 28, 66], [36, 66, 118], (d.y / HZ) * 0.7 + band * 0.35 + (d.n - 0.5) * 0.45); col = mix(col, d.n > 0.45 ? [176, 244, 208] : [120, 214, 214], g * 1.05); if (d.n > 0.93) col = mix(col, [150, 96, 160], 0.5); dot(d.x, d.y, d.s, rgb(col)); }
    for (let i = 0; i < 70; i++) { const x = (i * 577) % 1920, y = (i * 313) % 430, dd = Math.hypot(x - lx, y - 360); if (dd < 330) continue; const k = 0.5 + 0.5 * Math.sin(TAU * ((1 + (i % 3)) * t + i * 0.37)); dot(x, y, 2 + 3.2 * k, `rgba(255,244,206,${0.45 + 0.5 * k})`); }
    // laut: jalur pantulan di bawah lampu
    for (const d of SEA) { const u = (d.y - HZ) / (H - HZ), sw = Math.sin(TAU * (3 * t) + d.y / (9 + 26 * u) + d.x / 210), x = d.x + 7 * Math.sin(TAU * (2 * t + d.m)), y = d.y + (2 + 7 * u) * Math.sin(TAU * (2 * t) + d.x / 160 + d.y / 40), wd = 240 + 150 * u, dx = Math.abs(d.x - lx) / wd, ref2 = Math.exp(-(dx ** 2) * 1.4) * (0.42 + 0.58 * sw) * (1 - 0.35 * u); let col = mix([8, 30, 66], [24, 84, 122], 0.35 + 0.35 * sw + (d.n - 0.5) * 0.5 - 0.25 * u); col = mix(col, d.n > 0.5 ? [214, 255, 226] : [104, 226, 196], ref2 * 1.15); if (d.n > 0.95) col = mix(col, [240, 178, 96], ref2); dot(x, y, d.s, rgb(col), 0.62); }
    // bot
    c.save(); c.translate(BX, HZ + 44 + bob); c.rotate(tilt);
    for (const d of HULL) { const top = d.y < -28; dot(d.x, d.y, d.s, rgb(mix(top ? [232, 236, 220] : d.y < -10 ? [206, 74, 52] : [26, 44, 74], d.n > 0.5 ? [255, 246, 214] : [60, 74, 110], (d.m - 0.3) * 0.42))); }
    for (const d of CAB) { const win = d.y > -128 && d.y < -98 && ((d.x > -40 && d.x < 0) || (d.x > 14 && d.x < 54) || (d.x > 66 && d.x < 98)); dot(d.x, d.y, d.s, rgb(win ? mix([255, 190, 92], [255, 232, 160], d.n) : mix([224, 232, 224], [140, 168, 186], d.n * 0.8 + (d.x > 60 ? 0.2 : 0)))); }
    c.strokeStyle = '#dfe8dc'; c.lineCap = 'round'; c.setLineDash([0.1, 8]); c.lineWidth = 6; c.beginPath(); c.moveTo(-250, -60); c.lineTo(-250, -198); c.moveTo(250, -80); c.lineTo(250, -198); c.moveTo(-250, -196); c.quadraticCurveTo(0, -230, 250, -196); c.moveTo(26, -150); c.lineTo(26, -300); c.moveTo(26, -296); c.lineTo(340, -88); c.moveTo(26, -296); c.lineTo(-310, -66); c.stroke(); c.setLineDash([]);
    LAMP.forEach((l, i) => { const k = 0.86 + 0.14 * Math.sin(TAU * (4 * t + i * 0.31)); const g = c.createRadialGradient(l.x, l.y + 20, 0, l.x, l.y + 20, 96); g.addColorStop(0, `rgba(240,255,232,${0.62 * k})`); g.addColorStop(0.35, `rgba(168,255,214,${0.2 * k})`); g.addColorStop(1, 'rgba(168,255,214,0)'); c.fillStyle = g; c.fillRect(l.x - 100, l.y - 80, 200, 200); for (let q = 0; q < 9; q++) { const a = (q / 9) * TAU + i; dot(l.x + Math.cos(a) * 9, l.y + 20 + Math.sin(a) * 13, 5.5, q % 3 ? '#f6ffe9' : '#c9ffdf'); } dot(l.x, l.y + 20, 9, '#ffffff'); });
    // tali sotong turun ke air
    for (let i = 0; i < 6; i++) { const x = -290 - i * 0 + (i % 2) * 20 + i * 26 - 30; for (let k = 0; k < 12; k++) dot(x - 8 * Math.sin(k / 4 + TAU * 2 * t + i), -30 + k * 9, 1.8, 'rgba(255,250,220,.8)'); }
    c.restore();
    // bot jauh
    [[300, 0.2], [560, 0.55], [1760, 0.8]].forEach(([x, p]) => { const y = HZ - 6 + 2 * Math.sin(TAU * (2 * t + p)); for (let q = 0; q < 6; q++) { dot(x + (q - 2.5) * 11, y, 5, '#17284e'); dot(x + (q - 2.5) * 9, y - 17, 3.6, '#eafff0'); } for (let q = 0; q < 14; q++) dot(x + 13 * Math.sin(q * 2.3 + TAU * 3 * t), y + 14 + q * 9, 4.4 - q * 0.2, `rgba(190,255,220,${0.6 - q * 0.04})`, 0.6); });
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
