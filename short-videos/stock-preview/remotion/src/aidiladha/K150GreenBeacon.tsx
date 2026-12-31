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

/** Lampu hijau penanda permulaan tawaf: pancaran neon merentas dataran marmar basah pada waktu malam. */
const LX = 1450, LY = 372, HZ = 640;
const DR = (() => { const r = mulberry32(58); return Array.from({length: 130}, () => ({x: r(), y: r(), k: 1 + Math.floor(r() * 2), p: r(), s: r()})); })();

export const K150GreenBeacon: React.FC = () => {
  const t = useT(), pl = 0.72 + 0.28 * wave(t, 2), FL = 560;
  const P = (x: number, z: number) => [LX + ((x) * FL) / z, HZ + (150 * FL) / z / 1.0 * 0.72];
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, 0, HZ, [0, '#04070a'], [1, '#0c1c1c']); c.fillRect(0, 0, W, HZ + 2);
    // dinding serambi gelap dengan garis neon halus
    for (let i = -7; i < 4; i++) { const x = LX + i * 236 - 92, on = i === 0 ? 1 : 0.18 + 0.32 * pulse(t, fr(0.5 + i * 0.09), 0.1); c.strokeStyle = `rgba(60,255,160,${0.12 * on + 0.03})`; c.lineWidth = 16; const arc = () => { c.beginPath(); c.moveTo(x, HZ - 4); c.lineTo(x, 380); c.bezierCurveTo(x, 270, x + 56, 236, x + 92, 176); c.bezierCurveTo(x + 128, 236, x + 184, 270, x + 184, 380); c.lineTo(x + 184, HZ - 4); }; if (i !== 0) { arc(); c.fillStyle = '#060d0e'; c.fill(); c.stroke(); c.strokeStyle = `rgba(110,255,190,${0.45 * on})`; c.lineWidth = 3.6; arc(); c.stroke(); } else { arc(); c.fillStyle = lin(c, 0, 176, 0, HZ, [0, '#0f3b2a'], [1, '#0a1f1a']); c.fill(); c.strokeStyle = `rgba(60,255,160,${0.24 * pl})`; c.lineWidth = 26; c.stroke(); c.strokeStyle = 'rgba(90,255,180,0.6)'; c.lineWidth = 9; arc(); c.stroke(); c.strokeStyle = '#e6fff2'; c.lineWidth = 3.4; arc(); c.stroke(); } }
    c.fillStyle = '#0b1716'; c.fillRect(0, 96, W, 40); c.strokeStyle = 'rgba(255,206,110,0.55)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 96); c.lineTo(W, 96); c.moveTo(0, 136); c.lineTo(W, 136); c.stroke(); for (let i = 0; i < 28; i++) { const x = i * 74 + 10, o = 0.25 + 0.6 * pulse(t * 2, fr(1 - i / 28), 0.1); c.strokeStyle = `rgba(255,206,110,${o})`; c.lineWidth = 2.6; c.save(); c.translate(x, 116); c.rotate(TAU / 8); c.strokeRect(-8, -8, 16, 16); c.restore(); }
    // lantai basah
    c.fillStyle = lin(c, 0, HZ, 0, H, [0, '#0a1a19'], [0.5, '#0a1313'], [1, '#050909']); c.fillRect(0, HZ, W, H - HZ);
    c.save(); c.beginPath(); c.rect(0, HZ, W, H - HZ); c.clip();
    // pantulan neon menegak berombak
    for (let i = -7; i < 4; i++) for (const e of [0, 184]) { const x = LX + i * 236 - 92 + e, on = i === 0 ? 1 : 0.16 + 0.32 * pulse(t, fr(0.5 + i * 0.09), 0.1); for (let q = 0; q < 26; q++) { const y = HZ + 4 + q * 11, o = (1 - q / 26) * on * 0.6, w = (i === 0 ? 14 : 7) + q * 1.1, dx = (3 + q * 0.5) * wave(t, 3, q * 0.17 + i * 0.3); c.fillStyle = `rgba(80,255,170,${o * 0.55})`; c.beginPath(); c.ellipse(x + dx, y, w, 3.6, 0, 0, TAU); c.fill(); } }
    // garis jubin perspektif
    c.strokeStyle = 'rgba(150,230,200,0.13)'; c.lineWidth = 2; for (let i = -24; i <= 16; i++) { const a = P(i * 130, 6), b = P(i * 130, 0.24); c.beginPath(); c.moveTo(LX + (a[0] - LX) * 1, HZ); c.lineTo(LX + i * 130 * 3.4, H + 10); c.stroke(); void b; } for (let j = 0; j < 12; j++) { const y = HZ + 6 + Math.pow(j / 11, 2) * 440; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    // jalur hijau penanda di lantai menghala ke kamera kiri
    const beam = (w0: number, w1: number, f: string) => poly(c, f, [LX - w0, HZ], [LX + w0, HZ], [760 + w1, H + 10], [760 - w1, H + 10]); beam(60, 330, `rgba(40,240,140,${0.07 * pl})`); beam(34, 190, `rgba(40,240,140,${0.11 * pl})`); beam(14, 84, `rgba(60,255,160,${0.24 * pl})`); beam(5, 32, `rgba(170,255,214,${0.62 * pl + 0.1})`);
    for (let i = 0; i < 9; i++) { const u = fr(i / 9 + 2 * t), v = u * u, x = LX + (760 - LX) * v, y = HZ + (H + 10 - HZ) * v, s = 5 + 40 * v; c.fillStyle = `rgba(240,255,248,${0.75 * Math.min(1, u * 5)})`; poly(c, c.fillStyle as string, [x - s * 0.3, y - s * 0.18], [x + s * 1.0, y - s * 0.18], [x + s * 0.5, y + s * 0.3], [x - s * 0.8, y + s * 0.3]); }
    // cincin denyut di lantai
    for (let i = 0; i < 4; i++) { const u = fr(t * 2 + i / 4); c.strokeStyle = `rgba(90,255,180,${0.5 * (1 - u) * Math.min(1, u * 6)})`; c.lineWidth = 3 + 5 * u; c.beginPath(); c.ellipse(LX, HZ + 30, 40 + 900 * u, (40 + 900 * u) * 0.24, 0, 0, TAU); c.stroke(); }
    // titik hujan halus memercik di lantai
    for (const d of DR) { const u = fr(d.p + d.k * 2 * t), v = d.y * d.y, y = HZ + 14 + v * 420, x = d.x * W, s = 8 + 34 * v; if (u > 0.5) continue; c.strokeStyle = `rgba(170,240,214,${0.35 * (1 - u * 2)})`; c.lineWidth = 1.8; c.beginPath(); c.ellipse(x, y, s * u * 2, s * u * 0.6, 0, 0, TAU); c.stroke(); }
    c.restore();
    // hujan halus
    for (const d of DR) { const u = fr(d.x * 3 + d.p + (6 + d.k) * t), x = fr(d.p * 7 + d.s) * W, y = u * (HZ + 160) - 60; c.strokeStyle = `rgba(170,230,210,${0.1 + 0.12 * d.s})`; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 3, y + 40); c.stroke(); }
    // lampu
    c.fillStyle = rad(c, LX, LY, 560, [0, `rgba(60,255,160,${0.5 * pl})`], [0.3, `rgba(40,220,130,${0.18 * pl})`], [1, 'rgba(30,200,110,0)']); c.fillRect(LX - 560, LY - 560, 1120, 1120); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + TAU * t / 12, l = 230 + 50 * wave(t, 2, (i % 2) / 2); poly(c, `rgba(120,255,190,${0.09 * pl})`, [LX + Math.cos(a) * 70, LY + Math.sin(a) * 70], [LX + Math.cos(a - 0.07) * l, LY + Math.sin(a - 0.07) * l], [LX + Math.cos(a + 0.07) * l, LY + Math.sin(a + 0.07) * l]); }
    c.strokeStyle = '#0c1514'; c.lineWidth = 20; c.beginPath(); c.moveTo(LX, 204); c.lineTo(LX, 292); c.stroke(); c.strokeStyle = 'rgba(255,206,110,0.8)'; c.lineWidth = 3; c.beginPath(); c.moveTo(LX - 10, 204); c.lineTo(LX - 10, 292); c.stroke();
    const T = (w: number, y: number) => [LX + w, y]; poly(c, '#10201d', T(-48, 306), T(48, 306), T(26, 280), T(-26, 280)); poly(c, lin(c, LX - 60, 0, LX + 60, 0, [0, '#0f7a4a'], [0.5, '#eafff4'], [1, '#0f7a4a']), T(-46, 308), T(46, 308), T(62, 372), T(40, 446), T(-40, 446), T(-62, 372)); c.strokeStyle = '#0c1514'; c.lineWidth = 7; for (const s of [-1, -0.34, 0.34, 1]) { c.beginPath(); c.moveTo(LX + s * 46, 308); c.lineTo(LX + s * 62, 372); c.lineTo(LX + s * 40, 446); c.stroke(); } c.beginPath(); c.moveTo(LX - 62, 372); c.lineTo(LX + 62, 372); c.stroke(); poly(c, '#10201d', T(-46, 444), T(46, 444), T(24, 470), T(-24, 470)); c.strokeStyle = 'rgba(255,206,110,0.9)'; c.lineWidth = 3; c.beginPath(); c.moveTo(LX - 48, 306); c.lineTo(LX + 48, 306); c.moveTo(LX - 46, 446); c.lineTo(LX + 46, 446); c.stroke(); c.fillStyle = 'rgba(255,206,110,0.95)'; c.beginPath(); c.arc(LX, 478, 7, 0, TAU); c.fill();
  }} /></AbsoluteFill>;
};
