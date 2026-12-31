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

/** Papercraft dari atas: barang haji meluncur masuk ke beg terbuka satu demi satu, kemudian keluar semula. */
const back = (x: number) => { if (x <= 0) return 0; if (x >= 1) return 1; const s = 1.35, y = x - 1; return 1 + (s + 1) * y * y * y + s * y * y; };
const sh = (c: C, o: number, b: number, x: number, y: number) => { c.shadowColor = `rgba(92,40,34,${o})`; c.shadowBlur = b; c.shadowOffsetX = x; c.shadowOffsetY = y; };
const ns = (c: C) => { c.shadowColor = 'transparent'; };
const rr = (c: C, f: string, x: number, y: number, w: number, h: number, r: number) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
type It = {x: number; y: number; a: number; fx: number; fy: number; fa: number; d: (c: C, L: number) => void};
const S = (c: C, L: number) => sh(c, 0.42 - 0.12 * L, 10 + 20 * L, 5 + 16 * L, 7 + 26 * L);
const ITEMS: It[] = [
  // kain ihram berlipat
  {x: -262, y: -120, a: 0, fx: -1300, fy: -300, fa: -0.5, d: (c, L) => { S(c, L); rr(c, '#e6dfd2', -132, -112, 264, 224, 16); ns(c); rr(c, '#f4efe4', -132, -112, 264, 206, 16); rr(c, '#fffdf7', -132, -112, 264, 186, 16); c.strokeStyle = '#d8cfbe'; c.lineWidth = 3; for (const y of [-60, -10, 40]) { c.beginPath(); c.moveTo(-118, y); c.lineTo(118, y); c.stroke(); } rr(c, '#3aa79a', -20, -116, 40, 228, 4); rr(c, '#e8b34b', -34, -22, 68, 44, 8); }},
  // sandal
  {x: -262, y: 140, a: 0, fx: -1250, fy: 420, fa: 0.7, d: (c, L) => { for (const s of [-1, 1]) { c.save(); c.translate(s * 58, 0); c.scale(s, 1); S(c, L); c.fillStyle = '#a4623c'; c.beginPath(); c.moveTo(-30, -96); c.bezierCurveTo(8, -124, 48, -98, 42, -40); c.bezierCurveTo(36, 0, 42, 30, 38, 62); c.bezierCurveTo(34, 106, -28, 106, -32, 62); c.bezierCurveTo(-38, 20, -44, -60, -30, -96); c.fill(); ns(c); c.fillStyle = '#d9995f'; c.beginPath(); c.moveTo(-22, -88); c.bezierCurveTo(8, -110, 38, -90, 33, -40); c.bezierCurveTo(28, 0, 34, 30, 30, 60); c.bezierCurveTo(26, 94, -20, 94, -24, 60); c.bezierCurveTo(-30, 20, -34, -56, -22, -88); c.fill(); c.strokeStyle = '#6d3a22'; c.lineWidth = 17; c.lineCap = 'round'; c.beginPath(); c.moveTo(-32, -6); c.quadraticCurveTo(-8, -40, 4, -66); c.quadraticCurveTo(20, -34, 38, -14); c.stroke(); c.restore(); } }},
  // botol air
  {x: 40, y: -146, a: 1.5708, fx: 200, fy: -1000, fa: 2.6, d: (c, L) => { S(c, L); rr(c, '#6cc4d8', -34, -104, 68, 200, 20); ns(c); rr(c, '#a5e0ea', -26, -98, 18, 186, 9); rr(c, '#fffaf0', -34, -36, 68, 74, 0); c.fillStyle = '#3aa79a'; c.beginPath(); c.moveTo(0, -24); c.bezierCurveTo(24, 6, 16, 26, 0, 26); c.bezierCurveTo(-16, 26, -24, 6, 0, -24); c.fill(); S(c, L * 0.2); rr(c, '#e8b34b', -20, -136, 40, 38, 8); ns(c); }},
  // payung lipat
  {x: 40, y: -30, a: 1.5708, fx: 900, fy: -900, fa: 0.2, d: (c, L) => { S(c, L); c.fillStyle = '#d95f4c'; c.beginPath(); c.moveTo(-26, 92); c.quadraticCurveTo(-34, -40, -14, -110); c.lineTo(14, -110); c.quadraticCurveTo(34, -40, 26, 92); c.fill(); ns(c); c.fillStyle = '#ee8069'; c.beginPath(); c.moveTo(-26, 92); c.quadraticCurveTo(-34, -40, -14, -110); c.lineTo(-4, -110); c.quadraticCurveTo(-12, -30, -8, 92); c.fill(); rr(c, '#fff2dc', -32, 6, 64, 18, 6); rr(c, '#7d4a30', -11, 88, 22, 48, 10); rr(c, '#7d4a30', -6, -130, 12, 24, 5); }},
  // mushaf kecil tertutup
  {x: 252, y: -112, a: 0, fx: 1300, fy: -360, fa: 0.6, d: (c, L) => { S(c, L); rr(c, '#1f6f5f', -86, -112, 172, 224, 12); ns(c); rr(c, '#f4ead2', 76, -104, 9, 208, 2); rr(c, '#257e6c', -86, -112, 158, 224, 12); c.strokeStyle = '#e8b34b'; c.lineWidth = 5; c.beginPath(); c.roundRect(-70, -96, 126, 192, 8); c.stroke(); c.fillStyle = '#e8b34b'; c.save(); c.translate(-7, 0); for (let k = 0; k < 2; k++) { c.rotate(TAU / 8); c.fillRect(-30, -30, 60, 60); } c.fillStyle = '#257e6c'; c.beginPath(); c.arc(0, 0, 21, 0, TAU); c.fill(); c.fillStyle = '#e8b34b'; c.beginPath(); c.arc(0, 0, 9, 0, TAU); c.fill(); c.restore(); }},
  // tasbih bergulung
  {x: 52, y: 92, a: 0, fx: -300, fy: 1100, fa: -2, d: (c, L) => { S(c, L); c.fillStyle = '#e8b34b'; for (let i = 0; i < 33; i++) { const a = (i / 33) * TAU; c.beginPath(); c.arc(Math.cos(a) * 66 + 7 * Math.sin(a * 3), Math.sin(a) * 54, 8.4, 0, TAU); c.fill(); } ns(c); c.fillStyle = '#fff0c4'; for (let i = 0; i < 33; i++) { const a = (i / 33) * TAU; c.beginPath(); c.arc(Math.cos(a) * 66 + 7 * Math.sin(a * 3) - 2.4, Math.sin(a) * 54 - 2.6, 3, 0, TAU); c.fill(); } c.strokeStyle = '#3aa79a'; c.lineWidth = 5; for (let i = -2; i < 3; i++) { c.beginPath(); c.moveTo(66, 0); c.lineTo(108, i * 8); c.stroke(); } }},
  // kotak sabun dan krim matahari
  {x: 212, y: 152, a: 0, fx: 1200, fy: 700, fa: -0.8, d: (c, L) => { S(c, L); rr(c, '#f2a65a', -126, -66, 72, 146, 16); rr(c, '#fffaf0', -112, 76, 44, 26, 6); rr(c, '#8ecfbf', -34, -52, 166, 120, 26); ns(c); rr(c, '#ffd08c', -118, -58, 14, 128, 7); c.fillStyle = '#fff6e2'; c.beginPath(); c.arc(-90, 6, 20, 0, TAU); c.fill(); c.strokeStyle = '#fff6e2'; c.lineWidth = 5; for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; c.beginPath(); c.moveTo(-90 + Math.cos(a) * 26, 6 + Math.sin(a) * 26); c.lineTo(-90 + Math.cos(a) * 34, 6 + Math.sin(a) * 34); c.stroke(); } rr(c, '#fdf6e6', -10, -32, 118, 80, 34); rr(c, '#ffffff', 2, -24, 60, 16, 8); }},
];

export const K131PackingCase: React.FC = () => {
  const t = fr(useT() + 0.62), CX = 960, CY = 560;
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = '#f3a58c'; c.fillRect(0, 0, W, H); const r = mulberry32(9); for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? '#f0987d' : '#f5ae96'; c.fillRect(0, i * 126, W, 122); for (let k = 0; k < 4; k++) { c.strokeStyle = 'rgba(190,86,66,0.2)'; c.lineWidth = 2.5; c.beginPath(); const y = i * 126 + 16 + r() * 90; c.moveTo(0, y); for (let x = 0; x <= W; x += 60) c.lineTo(x, y + 4 * Math.sin(x / 150 + k + i)); c.stroke(); } c.fillStyle = 'rgba(150,60,46,0.3)'; c.fillRect(r() * W, i * 126, 4, 122); }
    // daun hiasan kertas di bucu, bergoyang
    for (const [x, y, a, s] of [[40, 1050, -0.7, 1.25], [1890, 60, 2.45, 1.2], [1880, 1040, -2.3, 1]]) { for (let i = 0; i < 5; i++) { c.save(); c.translate(x, y); c.rotate(a + (i - 2) * 0.42 + 0.03 * wave(t, 1, i * 0.15)); c.scale(s, s); sh(c, 0.3, 12, 6, 9); c.fillStyle = ['#2f8a7a', '#54b09c', '#3aa79a'][i % 3]; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(80, -62, 220, -48, 290, 0); c.bezierCurveTo(220, 48, 80, 62, 0, 0); c.fill(); ns(c); c.strokeStyle = 'rgba(255,255,255,0.4)'; c.lineWidth = 4; c.beginPath(); c.moveTo(20, 0); c.lineTo(262, 0); c.stroke(); c.restore(); } }
    c.save(); c.translate(CX, CY); const sq = 1 + 0.006 * ITEMS.reduce((m, _, i) => m + pulse(t, 0.1 + i * 0.06, 0.012), 0); c.scale(sq, sq);
    // badan beg
    sh(c, 0.5, 34, 14, 22); rr(c, '#2f7f8c', -446, -316, 892, 632, 58); ns(c); rr(c, '#3d97a3', -438, -310, 876, 612, 54); rr(c, '#f7ead2', -410, -282, 820, 564, 40); rr(c, '#efdcbb', -396, -266, 792, 534, 32); for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) { c.save(); c.translate(-342 + i * 114, -214 + j * 107); c.rotate(TAU / 8); rr(c, 'rgba(217,149,96,0.24)', -11, -11, 22, 22, 3); c.restore(); }
    for (const x of [-250, 210]) { sh(c, 0.35, 6, 2, 4); rr(c, '#e8b34b', x, 296, 54, 32, 8); ns(c); } sh(c, 0.35, 10, 4, 7); c.strokeStyle = '#7d4a30'; c.lineWidth = 22; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-86, 318); c.lineTo(-74, 366); c.lineTo(74, 366); c.lineTo(86, 318); c.stroke(); ns(c); for (const [x, y] of [[-428, -298], [428, -298], [-428, 298], [428, 298]]) { rr(c, '#7d4a30', x - 30, y - 30, 60, 60, 18); }
    // tudung di atas
    sh(c, 0.42, 22, 8, 12); rr(c, '#2f7f8c', -440, -520, 880, 212, 40); ns(c); rr(c, '#f7ead2', -412, -494, 824, 176, 26); rr(c, '#e3caa0', -390, -470, 780, 130, 18); for (let i = 0; i < 24; i++) rr(c, i % 2 ? '#d5b684' : '#ead6b2', -386 + i * 32.4, -466, 26, 122, 8);
    // barang
    const order = ITEMS.map((it, i) => { const a = back((t - 0.04 - i * 0.06) / 0.1), b = Math.max(0, Math.min(1, (t - 0.74 - i * 0.022) / 0.1)), k = a * (1 - b * b * b); return {it, k}; }).sort((p, q) => q.k - p.k);
    for (const {it, k} of order) { const L = Math.min(1, Math.max(0, 1 - k) * 2.4); if (k < 0.01) continue; c.save(); c.translate(it.fx + (it.x - it.fx) * k, it.fy + (it.y - it.fy) * k); c.rotate(it.fa + (it.a - it.fa) * k); c.scale(1 + 0.12 * L, 1 + 0.12 * L); it.d(c, L); c.restore(); }
    c.restore();
  }} /></AbsoluteFill>;
};
