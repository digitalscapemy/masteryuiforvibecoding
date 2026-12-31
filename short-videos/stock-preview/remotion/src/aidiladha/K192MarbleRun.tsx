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

/** Larian guli kayu berbentuk menara: guli bergolek zigzag turun, lif mengangkatnya semula. */
const R = 25, N = 6, TX = 1270, LV = 7, Y0 = 330, DY = 92, HWD = 168;
/** Kedudukan guli pada fasa u: 0..0.7 zigzag turun, kemudian lif di kanan. */
const pos = (u: number): [number, number, number] => {
  if (u < 0.72) { const v = (u / 0.72) * LV, k = Math.min(LV - 1, Math.floor(v)), f = v - k, d = k % 2 ? -1 : 1; const roll = Math.min(1, f / 0.8), e = roll * roll * (0.35) + roll * 0.65, x0 = -d * HWD, x = x0 + d * e * (HWD * 2 - 6), y = Y0 + k * DY + e * 34; const dr = Math.max(0, (f - 0.8) / 0.2); return [TX + x + d * 6 * Math.sin(dr * Math.PI) * 1, y + dr * dr * (DY - 34), (d * e * HWD * 2) / R]; }
  if (u < 0.77) { const f = (u - 0.72) / 0.05; return [TX + HWD - 0 + f * 96, Y0 + LV * DY + 4 * f, f * 4]; }
  if (u < 0.97) { const f = (u - 0.77) / 0.2; return [TX + HWD + 96, Y0 + LV * DY + 4 - f * (LV * DY + 4 + 62), 4]; }
  const f = (u - 0.97) / 0.03; return [TX + HWD + 96 - f * (HWD * 2 + 96), Y0 - 62 + f * f * 62, 4 - f * 16];
};
const BC = ['#e4453a', '#2f7fd6', '#f6c02f', '#33a866', '#e4453a', '#2f7fd6'];
const wood = (c: C, x: number, y: number, w: number, h: number, r: number, a = '#f0cf9c', b = '#d6a566') => { c.fillStyle = lin(c, x, y, x, y + h, [0, a], [1, b]); c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); c.save(); c.clip(); c.strokeStyle = 'rgba(140,84,34,0.24)'; c.lineWidth = 2; const n = Math.max(2, Math.floor(Math.min(w, h) / 9)); for (let i = 1; i < n; i++) { c.beginPath(); if (w > h) { c.moveTo(x, y + (i / n) * h); c.quadraticCurveTo(x + w / 2, y + (i / n) * h + 5 * Math.sin(i * 2 + x), x + w, y + (i / n) * h); } else { c.moveTo(x + (i / n) * w, y); c.quadraticCurveTo(x + (i / n) * w + 5 * Math.sin(i * 2 + y), y + h / 2, x + (i / n) * w, y + h); } c.stroke(); } c.restore(); c.strokeStyle = 'rgba(255,244,214,0.7)'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x + r, y + 1.6); c.lineTo(x + w - r, y + 1.6); c.stroke(); };

export const K192MarbleRun: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, 0, 900, [0, '#bfe3ea'], [1, '#e6f3ee']); c.fillRect(0, 0, W, H); c.fillStyle = '#f7dfae'; c.beginPath(); c.arc(1270, 480, 430, 0, TAU); c.fill(); for (let i = 0; i < 16; i++) { const a = (i / 16 + t / 8) * TAU; c.save(); c.translate(1270, 480); c.rotate(a); c.fillStyle = i % 2 ? '#fbeecb' : '#f3cf8c'; c.beginPath(); c.arc(0, -478, 13, 0, TAU); c.fill(); c.restore(); }
    // rak meja
    c.fillStyle = lin(c, 0, 970, 0, H, [0, '#e7a55f'], [1, '#b8703a']); c.fillRect(0, 1000, W, 80); c.fillStyle = '#ffd79c'; c.fillRect(0, 994, W, 10);
    // blok mainan di sekeliling
    const bl = (x: number, y: number, w: number, h: number, k: string, d: string) => { c.fillStyle = k; c.beginPath(); c.roundRect(x, y, w, h, 9); c.fill(); c.fillStyle = d; c.beginPath(); c.roundRect(x + w * 0.72, y, w * 0.28, h, [0, 9, 9, 0]); c.fill(); c.fillStyle = 'rgba(255,255,255,0.4)'; c.fillRect(x + 9, y + 6, w - 18, 4); }; bl(120, 884, 110, 110, '#e4453a', '#bb3028'); bl(238, 884, 110, 110, '#f6c02f', '#d29a16'); c.fillStyle = '#2f7fd6'; c.beginPath(); c.moveTo(116, 884); c.quadraticCurveTo(120, 790, 175, 756); c.quadraticCurveTo(230, 790, 234, 884); c.fill(); c.fillStyle = 'rgba(16,50,110,0.28)'; c.beginPath(); c.moveTo(188, 884); c.quadraticCurveTo(204, 806, 175, 756); c.quadraticCurveTo(230, 790, 234, 884); c.fill(); bl(356, 934, 150, 60, '#33a866', '#23834c'); c.fillStyle = '#fff4dc'; for (const x of [293]) { c.beginPath(); c.moveTo(x - 24, 994); c.lineTo(x - 24, 946); c.quadraticCurveTo(x, 912, x + 24, 946); c.lineTo(x + 24, 994); c.fill(); }
    // struktur menara: tapak, tiang, belakang
    c.fillStyle = 'rgba(120,70,30,0.22)'; c.beginPath(); c.ellipse(TX + 60, 1006, 420, 16, 0, 0, TAU); c.fill(); wood(c, TX - 286, 962, 660, 38, 10); wood(c, TX - 230, Y0 - 18, 460, LV * DY + 0, 6, '#fbe9c6', '#efd19c'); c.fillStyle = 'rgba(190,130,70,0.28)'; for (let k = 0; k < LV; k++) for (const x of [-90, 0, 90]) { const y = Y0 + k * DY - 6; c.beginPath(); c.moveTo(TX + x - 19, y + 40); c.lineTo(TX + x - 19, y + 16); c.quadraticCurveTo(TX + x, y - 12, TX + x + 19, y + 16); c.lineTo(TX + x + 19, y + 40); c.fill(); }
    // lif berantai di kanan dengan cawan
    const lx = TX + HWD + 96, ly0 = Y0 - 66, ly1 = Y0 + LV * DY + 12; wood(c, lx + 34, ly0 - 40, 22, ly1 - ly0 + 80, 8, '#e4b77a', '#c98f4e'); const lc = (y: number) => { c.fillStyle = '#e4453a'; c.beginPath(); c.arc(lx, y, 32, -0.1, Math.PI + 0.1); c.lineTo(lx - 32, y - 4); c.closePath(); c.fill(); c.fillStyle = '#bb3028'; c.fillRect(lx + 24, y - 8, 20, 14); }; c.strokeStyle = '#8c5a2e'; c.lineWidth = 6; c.setLineDash([12, 9]); c.lineDashOffset = fr(t * 6) * 21 * 10; c.beginPath(); c.moveTo(lx + 45, ly0 - 10); c.lineTo(lx + 45, ly1 + 20); c.stroke(); c.setLineDash([]); for (const y of [ly0 - 22, ly1 + 26]) { c.save(); c.translate(lx + 45, y); c.rotate(-t * TAU * 3); c.fillStyle = '#f6c02f'; for (let i = 0; i < 10; i++) { c.rotate(TAU / 10); c.fillRect(-6, -36, 12, 14); } c.beginPath(); c.arc(0, 0, 28, 0, TAU); c.fill(); c.fillStyle = '#8c5a2e'; c.beginPath(); c.arc(0, 0, 8, 0, TAU); c.fill(); for (let i = 0; i < 4; i++) { c.rotate(TAU / 4); c.beginPath(); c.arc(0, -17, 5, 0, TAU); c.fill(); } c.restore(); }
    // laluan zigzag
    const track = (k: number, front: boolean) => { const d = k % 2 ? -1 : 1, x0 = TX - d * (HWD + 34), x1 = TX + d * (HWD - 36), y0 = Y0 + k * DY + R, y1 = y0 + 34; if (!front) { poly(c, 'rgba(140,84,34,0.3)', [x0, y0 + 16], [x1, y1 + 16], [x1, y1 + 32], [x0, y0 + 32]); } else { poly(c, '#d6a566', [x0, y0 + 3], [x1, y1 + 3], [x1, y1 + 21], [x0, y0 + 21]); poly(c, '#f7dcae', [x0, y0], [x1, y1], [x1, y1 + 8], [x0, y0 + 8]); c.fillStyle = '#b8803f'; for (const f of [0.12, 0.88]) { c.beginPath(); c.arc(x0 + (x1 - x0) * f, y0 + 34 * f + 13, 4.4, 0, TAU); c.fill(); } } }; for (let k = 0; k < LV; k++) track(k, false);
    // guli
    const mb = (x: number, y: number, a: number, k: string) => { c.fillStyle = 'rgba(110,60,20,0.26)'; c.beginPath(); c.arc(x + 7, y + 7, R, 0, TAU); c.fill(); c.fillStyle = k; c.beginPath(); c.arc(x, y, R, 0, TAU); c.fill(); c.save(); c.beginPath(); c.arc(x, y, R, 0, TAU); c.clip(); c.translate(x, y); c.save(); c.rotate(a); c.fillStyle = 'rgba(255,255,255,0.75)'; c.beginPath(); c.moveTo(-R, -4); c.quadraticCurveTo(0, -19, R, 2); c.quadraticCurveTo(0, -2, -R, 9); c.fill(); c.fillStyle = 'rgba(0,0,0,0.15)'; c.beginPath(); c.moveTo(-R, 9); c.quadraticCurveTo(0, 4, R, 14); c.quadraticCurveTo(0, 20, -R, 17); c.fill(); c.restore(); c.fillStyle = rad(c, -8, -9, 40, [0, 'rgba(255,255,255,0.55)'], [0.35, 'rgba(255,255,255,0)'], [1, 'rgba(20,0,30,0.45)']); c.fillRect(-R, -R, R * 2, R * 2); c.restore(); c.fillStyle = 'rgba(255,255,255,0.95)'; c.beginPath(); c.ellipse(x - 9, y - 10, 6, 4, -0.7, 0, TAU); c.fill(); };
    const ps = Array.from({length: N}, (_, i) => pos(fr(t + i / N))); ps.forEach(([x, y, a], i) => mb(x, y, a, BC[i]));
    // cawan lif: naik bersama guli, turun kosong di belakang
    for (let i = 0; i < N; i++) { const u = fr(t + i / N); if (u > 0.77 && u < 0.97) { const f = (u - 0.77) / 0.2, s = Math.min(1, f * 8, (1 - f) * 8); c.save(); c.translate(lx, pos(u)[1] + 10); c.scale(1, s); c.translate(-lx, 0); lc(0); c.restore(); } }
    for (let k = 0; k < LV; k++) track(k, true);
    // penampan hujung laluan
    for (let k = 0; k < LV; k++) { const d = k % 2 ? -1 : 1; if (k === LV - 1) continue; const x = TX + d * (HWD + 38); c.fillStyle = ['#2f7fd6', '#33a866', '#f6c02f'][k % 3]; c.beginPath(); c.roundRect(x - 9, Y0 + k * DY + 10, 18, 74, 9); c.fill(); }
    // puncak menara: serambi, kubah, bulan sabit
    wood(c, TX - 262, Y0 - 64, 524, 26, 9, '#e4453a', '#c0342b'); for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? '#f6c02f' : '#fff4dc'; c.beginPath(); c.arc(TX - 236 + i * 59, Y0 - 32, 13, 0, Math.PI); c.fill(); } { const y = Y0 - 96, D = () => { c.beginPath(); c.moveTo(TX - 128, y); c.bezierCurveTo(TX - 176, y - 84, TX - 66, y - 122, TX, y - 174); c.bezierCurveTo(TX + 66, y - 122, TX + 176, y - 84, TX + 128, y); c.closePath(); }; c.fillStyle = '#fbe9c6'; c.fillRect(TX - 130, y - 2, 260, 36); for (let i = 0; i < 6; i++) { c.fillStyle = '#d6a566'; c.beginPath(); c.arc(TX - 105 + i * 42, y + 18, 10, 0, TAU); c.fill(); } D(); c.fillStyle = '#2f7fd6'; c.fill(); c.save(); D(); c.clip(); c.fillStyle = 'rgba(12,44,110,0.3)'; c.beginPath(); c.ellipse(TX + 150, y - 60, 120, 160, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 6; for (const k of [-0.6, 0, 0.6]) { c.beginPath(); c.moveTo(TX + k * 120, y); c.quadraticCurveTo(TX + k * 180, y - 90, TX, y - 172); c.stroke(); } c.restore(); c.fillStyle = '#f6c02f'; c.beginPath(); c.arc(TX, y - 178, 11, 0, TAU); c.fill(); }
    // biri-biri kayu mainan bergoyang
    c.save(); c.translate(690, 994); c.rotate(0.06 * wave(t, 2)); c.fillStyle = '#8c5a2e'; for (const x of [-46, -20, 22, 46]) c.fillRect(x - 7, -52, 14, 46); wood(c, -72, -128, 144, 86, 40, '#fffaf0', '#f1e2c6'); c.fillStyle = '#5a3d2a'; c.beginPath(); c.ellipse(80, -112, 32, 23, 0.4, 0, TAU); c.fill(); c.beginPath(); c.ellipse(56, -128, 16, 8, -0.5, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(86, -118, 5, 0, TAU); c.fill(); c.strokeStyle = '#e4453a'; c.lineWidth = 10; c.beginPath(); c.moveTo(48, -98); c.quadraticCurveTo(54, -82, 68, -80); c.stroke(); c.restore();
  }} /></AbsoluteFill>;
};
