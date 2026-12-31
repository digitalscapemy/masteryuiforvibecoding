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

/** Seni rakyat Skandinavia: merpati berhias mematuk bijirin di lantai marmar berpetak. */
const BL = '#1f4a78', LB = '#6d9ec4', MU = '#e3a62f', WH = '#fdf8ec', RD = '#c8553d', BG = '#eaf1f0';
const leaf = (c: C, x: number, y: number, a: number, l: number, w: number, k: string) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = k; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(l * 0.45, -w, l, 0); c.quadraticCurveTo(l * 0.45, w, 0, 0); c.fill(); c.restore(); };
const flower = (c: C, x: number, y: number, r: number, k: string, k2: string, a = 0) => { for (let i = 0; i < 8; i++) leaf(c, x, y, a + (i / 8) * TAU, r, r * 0.3, k); c.fillStyle = k2; c.beginPath(); c.arc(x, y, r * 0.3, 0, TAU); c.fill(); };
type D = {x: number; y: number; s: number; f: number; p: number; k: number; c: string[]};
const DS: D[] = [{x: 470, y: 800, s: 1.12, f: 1, p: 0, k: 2, c: [WH, BL, MU]}, {x: 1400, y: 812, s: 1.2, f: -1, p: 0.3, k: 2, c: [LB, WH, RD]}, {x: 950, y: 872, s: 1.34, f: 1, p: 0.6, k: 3, c: [WH, LB, RD]}, {x: 150, y: 910, s: 1.04, f: 1, p: 0.45, k: 3, c: [LB, WH, MU]}, {x: 1750, y: 920, s: 1.1, f: -1, p: 0.8, k: 2, c: [WH, BL, MU]}];
const pk = (u: number) => { const f = fr(u); const b = (c0: number) => Math.exp(-(((f - c0) / 0.075) ** 2)); return Math.min(1, b(0.3) + b(0.5) + 0.12 * b(0.4)); };

const Dove = (c: C, d: D, t: number) => {
  const h = pk(t * d.k + d.p), tail = 0.5 + 0.5 * wave(t, d.k, d.p + 0.6), [A, B, K] = d.c;
  c.save(); c.translate(d.x, d.y); c.fillStyle = 'rgba(31,74,120,0.2)'; c.beginPath(); c.ellipse(0, 78 * d.s, 170 * d.s, 17 * d.s, 0, 0, TAU); c.fill(); c.scale(d.s * d.f, d.s);
  // kaki
  c.strokeStyle = RD; c.lineWidth = 8; c.lineCap = 'round'; for (const x of [-10, 26]) { c.beginPath(); c.moveTo(x, 34); c.lineTo(x + 3, 74); c.moveTo(x + 3, 74); c.lineTo(x + 24, 77); c.moveTo(x + 3, 74); c.lineTo(x - 11, 77); c.stroke(); }
  c.rotate(0.24 * h); 
  // ekor kipas
  for (let i = 0; i < 5; i++) { const a = Math.PI + 0.08 + (i - 2) * (0.1 + 0.16 * tail) - 0.12; c.save(); c.translate(-92, -6); c.rotate(a); c.fillStyle = i % 2 ? B : A; c.beginPath(); c.moveTo(0, -9); c.lineTo(112, -21); c.quadraticCurveTo(130, 0, 112, 21); c.lineTo(0, 9); c.fill(); c.strokeStyle = BL; c.lineWidth = 4; c.stroke(); c.fillStyle = K; c.beginPath(); c.arc(98, 0, 8, 0, TAU); c.fill(); c.restore(); }
  // badan
  c.fillStyle = A; c.beginPath(); c.moveTo(-108, -10); c.bezierCurveTo(-70, -86, 40, -92, 88, -44); c.bezierCurveTo(108, 0, 70, 52, 0, 50); c.bezierCurveTo(-56, 48, -100, 26, -108, -10); c.fill(); c.strokeStyle = BL; c.lineWidth = 6; c.stroke();
  // leher dan kepala
  c.save(); c.translate(62, -38); c.rotate(1.62 * h); c.fillStyle = A; c.beginPath(); c.moveTo(-34, 24); c.bezierCurveTo(-26, -20, -16, -52, -4, -84); c.bezierCurveTo(4, -112, 54, -112, 58, -76); c.bezierCurveTo(58, -48, 42, -20, 34, 34); c.fill(); c.strokeStyle = BL; c.lineWidth = 6; c.beginPath(); c.moveTo(-30, 12); c.bezierCurveTo(-26, -20, -16, -52, -4, -84); c.bezierCurveTo(4, -112, 54, -112, 58, -76); c.bezierCurveTo(58, -48, 42, -20, 35, 24); c.stroke(); c.fillStyle = K; c.beginPath(); c.moveTo(57, -82); c.lineTo(90, -70); c.lineTo(56, -62); c.fill(); c.stroke(); c.fillStyle = BL; c.beginPath(); c.arc(32, -82, 7.5, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(34.6, -84.6, 2.6, 0, TAU); c.fill(); for (let i = 0; i < 3; i++) for (let q = 0; q < 3 - (i > 1 ? 1 : 0); q++) { c.fillStyle = i % 2 ? K : B === WH ? BL : B; c.beginPath(); c.arc(-10 + q * 20 + i * 2, -34 + i * 18, 5.4, 0, TAU); c.fill(); } c.restore();
  // sayap berhias
  const wl = 0.05 * wave(t, 4, d.p); c.save(); c.translate(20, -26); c.rotate(wl); c.fillStyle = B; c.beginPath(); c.moveTo(34, -16); c.bezierCurveTo(-10, -50, -80, -36, -146, 22); c.bezierCurveTo(-96, 42, -14, 58, 28, 30); c.bezierCurveTo(48, 14, 48, -4, 34, -16); c.fill(); c.strokeStyle = BL; c.lineWidth = 6; c.stroke(); flower(c, 4, 6, 27, K, A, TAU * t / 8); for (let i = 0; i < 4; i++) { leaf(c, -28 - i * 23, 3 + i * 3.4, Math.PI - 0.52, 25, 7, A); leaf(c, -28 - i * 23, 8 + i * 3.4, Math.PI + 0.36, 25, 7, A); } c.strokeStyle = A; c.lineWidth = 4; c.beginPath(); c.moveTo(-22, 6); c.lineTo(-112, 18); c.stroke(); c.restore();
  for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? K : B === WH ? BL : B; c.beginPath(); c.arc(34 - i * 26, 34 - Math.abs(i - 1.2) * 3, 5.4, 0, TAU); c.fill(); }
  c.restore();
};
const GR = (() => { const r = mulberry32(66); return Array.from({length: 130}, () => ({x: 60 + r() * 1800, y: 850 + r() * 190, a: r() * 3, k: r()})); })();

export const K141DoveGrain: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = BG; c.fillRect(0, 0, W, H);
    // serambi melengkung bergaya rakyat
    for (let i = -1; i < 6; i++) { const x = i * 370 + 55; c.fillStyle = '#cfe0e4'; c.beginPath(); c.moveTo(x + 24, 690); c.lineTo(x + 24, 470); c.bezierCurveTo(x + 24, 350, x + 130, 330, x + 185, 276); c.bezierCurveTo(x + 240, 330, x + 346, 350, x + 346, 470); c.lineTo(x + 346, 690); c.fill(); c.strokeStyle = LB; c.lineWidth = 6; c.stroke(); c.fillStyle = '#dfeaec'; c.fillRect(x - 24, 440, 48, 250); c.strokeStyle = LB; c.lineWidth = 5; c.strokeRect(x - 24, 440, 48, 250); c.fillStyle = MU; c.fillRect(x - 32, 428, 64, 15); c.fillRect(x - 32, 676, 64, 15); flower(c, x, 560, 21, LB, WH, 0); flower(c, x + 185, 420, 40, WH, MU, TAU * t / 8); for (const s of [-1, 1]) { leaf(c, x + 185, 474, Math.PI / 2 + s * 0.8, 62, 13, '#a9c8d2'); leaf(c, x + 185, 500, Math.PI / 2 + s * 0.6, 62, 13, '#a9c8d2'); } }
    // jalur atas
    c.fillStyle = BL; c.fillRect(0, 676, W, 420); c.fillStyle = MU; c.fillRect(0, 676, W, 9);
    // jubin marmar berpetak
    for (let r = 0; r < 5; r++) { const k = [0.62, 0.8, 1, 1.24, 1.54][r], y0 = [690, 744, 814, 902, 1010][r], h = [50, 66, 84, 104, 130][r]; for (let i = -9; i < 10; i++) { const w = 170 * k, x = 960 + i * w; if (x > W + 40 || x + w < -40) continue; const e = ((i + r) % 2 + 2) % 2; poly(c, e ? WH : '#b8d0dc', [960 + (i * w), y0], [960 + (i + 1) * w, y0], [960 + (i + 1) * w * 1.1, y0 + h], [960 + i * w * 1.1, y0 + h]); c.save(); c.translate(960 + (i + 0.5) * w * 1.05, y0 + h / 2); c.scale(k, k * 0.5); flower(c, 0, 0, 42, e ? '#b8d0dc' : WH, e ? MU : BL, 0); c.restore(); } }
    for (const g of GR) { c.save(); c.translate(g.x, g.y); c.rotate(g.a); c.fillStyle = '#9d6a1c'; c.beginPath(); c.ellipse(1.5, 2.5, 8, 4.6, 0, 0, TAU); c.fill(); c.fillStyle = g.k > 0.5 ? MU : '#f5cb6a'; c.beginPath(); c.ellipse(0, 0, 8, 4.6, 0, 0, TAU); c.fill(); c.restore(); }
    [...DS].sort((a, b) => a.y - b.y).forEach((d) => Dove(c, d, t));
    // bijirin melompat bila dipatuk
    for (const d of DS) for (let i = 0; i < 4; i++) { const u = fr(t * d.k + d.p - 0.3 - i * 0.01) / 0.16; if (u > 1) continue; const x = d.x + d.f * d.s * (150 + (i - 1.5) * 46 * u), y = d.y + 74 * d.s - (30 + i * 9) * 4 * u * (1 - u); c.fillStyle = MU; c.beginPath(); c.ellipse(x, y, 8, 5, u * 7, 0, TAU); c.fill(); }
    // jambak daun gantung di atas
    for (let i = 0; i < 13; i++) { const x = i * 160, s = 0.05 * wave(t, 2, i * 0.11); leaf(c, x, -8, Math.PI / 2 + 0.5 + s, 96, 20, BL); leaf(c, x, -8, Math.PI / 2 - 0.5 + s, 96, 20, LB); leaf(c, x, -8, Math.PI / 2 + s, 122, 17, '#3c6f9e'); flower(c, x + 80, 14, 34, i % 2 ? RD : MU, WH, s * 2); }
    c.fillStyle = BL; c.fillRect(0, 0, W, 10);
  }} /></AbsoluteFill>;
};
