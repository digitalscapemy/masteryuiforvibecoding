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

/** Dari atas: robot vakum bergerak di karpet saf, bulu karpet bertukar arah di laluannya. */
const RW = 180, LANES = 4;
/** Laluan zigzag tertutup: turun lorong 1..4, balik ke atas melalui tepi kanan. */
const PTH = (() => { const p: number[][] = [], x0 = 760, x1 = 1660, y0 = 170, g = 190; const seg = (a: number[], b: number[], n: number) => { for (let i = 0; i < n; i++) p.push([a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]); }; const arc = (cx: number, cy: number, r: number, a0: number, a1: number, n: number) => { for (let i = 0; i < n; i++) { const a = a0 + ((a1 - a0) * i) / n; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } }; for (let l = 0; l < LANES; l++) { const y = y0 + l * g, d = l % 2; seg([d ? x1 : x0, y], [d ? x0 : x1, y], 60); if (l < LANES - 1) arc(d ? x0 : x1, y + g / 2, g / 2, -Math.PI / 2, d ? -Math.PI * 1.5 : Math.PI / 2, 18); } seg([x0, y0 + 3 * g], [x0 - 20, y0 + 3 * g], 2); arc(x0 - 20, y0 + 3 * g - 95, 95, Math.PI / 2, Math.PI, 10); seg([x0 - 115, y0 + 3 * g - 95], [x0 - 115, y0 + 95], 26); arc(x0 - 20, y0 + 95, 95, Math.PI, Math.PI * 1.5, 10); seg([x0 - 20, y0], [x0, y0], 2); return p; })();
const LEN = (() => { const l = [0]; for (let i = 1; i <= PTH.length; i++) { const a = PTH[i - 1], b = PTH[i % PTH.length]; l.push(l[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); } return l; })();
const at = (u: number) => { const T = LEN[LEN.length - 1], d = fr(u) * T; let i = 1; while (LEN[i] < d) i++; const a = PTH[i - 1], b = PTH[i % PTH.length], k = (d - LEN[i - 1]) / Math.max(0.001, LEN[i] - LEN[i - 1]); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
const ST = (() => { const r = mulberry32(33); return Array.from({length: 7600}, () => ({x: r() * W, y: r() * H, l: 9 + r() * 9, k: r(), j: (r() - 0.5) * 0.5})); })();
/** Fasa laluan terdekat bagi setiap gentian (prakira). */
const NEAR = (() => { const T = LEN[LEN.length - 1]; return ST.map((s) => { let best = 1e9, u = -1, a = 0; for (let i = 0; i < PTH.length; i += 1) { const p = PTH[i], d = Math.hypot(p[0] - s.x, p[1] - s.y); if (d < best) { best = d; u = LEN[i] / T; const q = PTH[(i + 2) % PTH.length]; a = Math.atan2(q[1] - p[1], q[0] - p[0]); } } return best < RW / 2 - 4 ? {u, a} : null; }); })();
const DUS = (() => { const r = mulberry32(8); return Array.from({length: 150}, (_, i) => { const u = r(), o = (r() - 0.5) * 130, p = at(u); return {x: p[0] + o * 0.5, y: p[1] + o * 0.8, u, s: 2 + r() * 3.4, k: i % 3}; }); })();

export const K159CarpetVacuum: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = '#17644d'; c.fillRect(0, 0, W, H);
    // jalur saf keemasan dengan motif
    const motif = (y: number) => { c.fillStyle = '#0f4a39'; c.fillRect(0, y - 26, W, 52); c.fillStyle = '#d6a94e'; c.fillRect(0, y - 28, W, 5); c.fillRect(0, y + 23, W, 5); for (let i = 0; i < 25; i++) { const x = i * 80 + 20; c.save(); c.translate(x, y); c.rotate(TAU / 8); c.fillStyle = '#d6a94e'; c.fillRect(-12, -12, 24, 24); c.fillStyle = '#7d2b30'; c.fillRect(-6, -6, 12, 12); c.restore(); c.fillStyle = '#e9d6a4'; c.beginPath(); c.ellipse(x + 40, y, 13, 5, 0, 0, TAU); c.fill(); } }; for (const y of [75, 455, 835]) motif(y); 
    for (let r = 0; r < 3; r++) for (let i = 0; i < 11; i++) { const x = i * 180 + 60, y = 265 + r * 380; c.strokeStyle = 'rgba(214,169,78,0.28)'; c.lineWidth = 6; c.beginPath(); c.moveTo(x - 46, y + 120); c.lineTo(x - 46, y - 30); c.bezierCurveTo(x - 46, y - 74, x - 14, y - 78, x, y - 110); c.bezierCurveTo(x + 14, y - 78, x + 46, y - 74, x + 46, y - 30); c.lineTo(x + 46, y + 120); c.stroke(); }
    // gentian karpet: arah dan warna ikut masa robot lalu
    c.lineCap = 'round'; const B: Record<string, number[][]> = {}; ST.forEach((s, i) => { const n = NEAR[i]; let a = -1.1 + s.j, k = 0; if (n) { const age = fr(t - n.u), q = Math.min(1, age * 60) * (1 - Math.max(0, (age - 0.72) / 0.28)); a = a + (n.a + s.j * 0.4 - a) * q; k = q * (0.55 + 0.45 * Math.cos(n.a)); } const o = k > 0.5 ? 'rgba(120,214,160,0.5)' : k > 0.12 ? 'rgba(74,176,128,0.46)' : s.k > 0.5 ? 'rgba(48,140,100,0.42)' : 'rgba(6,54,42,0.42)'; (B[o] ??= []).push([s.x, s.y, s.x + Math.cos(a) * s.l, s.y + Math.sin(a) * s.l]); }); for (const [k, L] of Object.entries(B)) { c.strokeStyle = k; c.lineWidth = 2.6; c.beginPath(); for (const [x0, y0, x1, y1] of L) { c.moveTo(x0, y0); c.lineTo(x1, y1); } c.stroke(); }
    // jalur bersih lembut di belakang robot
    for (let j = 1; j <= 16; j++) { c.strokeStyle = 'rgba(190,255,214,0.013)'; c.lineWidth = RW - 14; c.lineJoin = 'round'; c.lineCap = 'butt'; c.beginPath(); const n = 6 * j; for (let i = 0; i <= n; i++) { const p = at(t - (i / 96) * 0.7); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke(); }
    // habuk: disedut bila robot tiba
    for (const d of DUS) { const f = fr(d.u - t), o = f < 0.02 ? f / 0.02 : f > 0.75 ? Math.max(0, 1 - (f - 0.75) / 0.05) : 1; if (o <= 0) continue; const p = at(t + 0.004), pull = f < 0.024 ? 1 - f / 0.024 : 0, x = d.x + (p[0] - d.x) * pull * 0.8, y = d.y + (p[1] - d.y) * pull * 0.8; c.globalAlpha = o; c.fillStyle = ['#f0e2c0', '#d9c79a', '#ffffff'][d.k]; c.beginPath(); c.arc(x, y, d.s, 0, TAU); c.fill(); c.globalAlpha = 1; }
    // cahaya tingkap bergerak merentas karpet
    for (let i = 0; i < 4; i++) { const x = 60 + i * 470 + 60 * wave(t, 1), P = () => { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 150, 0); c.lineTo(x - 130, H); c.lineTo(x - 300, H); c.closePath(); }; P(); c.fillStyle = 'rgba(255,240,186,0.10)'; c.fill(); }
    // robot
    const p = at(t), q = at(t + 0.004), a = Math.atan2(q[1] - p[1], q[0] - p[0]); c.save(); c.translate(p[0], p[1]); c.fillStyle = 'rgba(2,28,22,0.5)'; c.beginPath(); c.arc(15, 20, 90, 0, TAU); c.fill(); c.rotate(a);
    for (const s of [-1, 1]) { c.save(); c.translate(56, s * 58); c.rotate(TAU * 10 * t * s); c.strokeStyle = '#f1f4ef'; c.lineWidth = 5; for (let i = 0; i < 6; i++) { c.rotate(TAU / 6); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(16, 5, 38, -2); c.stroke(); } c.restore(); }
    c.fillStyle = '#c7cec9'; c.beginPath(); c.arc(0, 0, 88, 0, TAU); c.fill(); c.fillStyle = rad(c, -24, -30, 150, [0, '#ffffff'], [0.6, '#eef1ec'], [1, '#c2cac4']); c.beginPath(); c.arc(-1, -2, 82, 0, TAU); c.fill(); c.strokeStyle = '#2c3a38'; c.lineWidth = 13; c.beginPath(); c.arc(0, 0, 80, -0.95, 0.95); c.stroke(); c.strokeStyle = 'rgba(120,240,190,0.9)'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 80, -0.5 + 0.3 * wave(t, 6), 0.1 + 0.3 * wave(t, 6)); c.stroke(); c.fillStyle = '#dfe5df'; c.beginPath(); c.roundRect(-66, -30, 34, 60, 10); c.fill(); c.fillStyle = '#2c3a38'; c.beginPath(); c.arc(10, 0, 30, 0, TAU); c.fill(); c.fillStyle = '#43605a'; c.beginPath(); c.arc(8, -2, 24, 0, TAU); c.fill(); c.save(); c.translate(10, 0); c.rotate(TAU * 4 * t); c.fillStyle = 'rgba(150,255,206,0.85)'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 22, -0.3, 0.3); c.fill(); c.restore(); c.fillStyle = `rgba(110,240,170,${0.6 + 0.4 * wave(t, 5)})`; c.beginPath(); c.arc(-49, 0, 7, 0, TAU); c.fill(); c.restore();
    c.fillStyle = rad(c, 1000, 500, 1300, [0.5, 'rgba(2,28,24,0)'], [1, 'rgba(2,28,24,0.5)']); c.fillRect(0, 0, W, H);
  }} /></AbsoluteFill>;
};
