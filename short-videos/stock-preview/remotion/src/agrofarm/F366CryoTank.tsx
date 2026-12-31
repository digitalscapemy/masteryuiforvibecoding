import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tangki krio benih: rak berisi tiub benih naik keluar dari leher tangki keluli, wap nitrogen tumpah dan menjalar di lantai. */
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * u * (u * (u * 6 - 15) + 10); };
const r0 = mulberry32(366), CX = 720, NECK = 500, FL = 960;
const SPILL = Array.from({length: 74}, () => ({p: r0(), k: 1 + Math.floor(r0() * 2), s: r0() > 0.5 ? 1 : -1, v: r0(), r: 46 + r0() * 74, o: 0.05 + r0() * 0.1}));
const FLOOR = Array.from({length: 46}, () => ({x: r0(), p: r0(), k: 1, d: r0() > 0.5 ? 1 : -1, r: 110 + r0() * 190, y: FL - 16 + r0() * 130, o: 0.07 + r0() * 0.1}));
const FROST = Array.from({length: 260}, () => ({a: (r0() - 0.5) * 2, y: r0() ** 2, s: 1 + r0() * 4, o: 0.2 + r0() * 0.6}));

export const F366CryoTank: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalCompositeOperation = 'source-over'; c.lineCap = 'round';
    const up = ss(0.2, 0.46, t) - ss(0.56, 0.8, t), lid = ss(0, 0.1, t) - ss(0.9, 1, t), hook = ss(0.09, 0.2, t) - ss(0.8, 0.9, t);
    const bg = c.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#c9d8e2'); bg.addColorStop(0.5, '#a3b8c8'); bg.addColorStop(1, '#6d8599'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    // dinding panel makmal
    for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? 'rgba(255,255,255,0.12)' : 'rgba(40,70,95,0.06)'; c.fillRect(i * 250 - 40, 0, 244, 850); c.fillStyle = 'rgba(40,70,95,0.2)'; c.fillRect(i * 250 - 44, 0, 4, 850); }
    const lg = c.createRadialGradient(CX, 240, 20, CX, 300, 900); lg.addColorStop(0, 'rgba(255,255,255,0.75)'); lg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = lg; c.fillRect(0, 0, W, 900);
    // tangki jauh
    for (const [x, s] of [[1330, 0.62], [1590, 0.58], [110, 0.55]]) { const w = 190 * s, g = c.createLinearGradient(x - w, 0, x + w, 0); g.addColorStop(0, '#8ea5b6'); g.addColorStop(0.3, '#d5e2ea'); g.addColorStop(1, '#6b8396'); c.fillStyle = g; c.beginPath(); c.roundRect(x - w, 852 - 560 * s, w * 2, 560 * s, [80 * s, 80 * s, 24, 24]); c.fill(); c.beginPath(); c.roundRect(x - w * 0.42, 852 - 640 * s, w * 0.84, 90 * s, 10); c.fill(); }
    const fl = c.createLinearGradient(0, 850, 0, H); fl.addColorStop(0, '#8ba1b2'); fl.addColorStop(1, '#4c6376'); c.fillStyle = fl; c.fillRect(0, 850, W, 230); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(0, 849, W, 3);
    const steel = (x: number, w: number) => { const g = c.createLinearGradient(x - w, 0, x + w, 0); g.addColorStop(0, '#5f7485'); g.addColorStop(0.1, '#b9c9d4'); g.addColorStop(0.28, '#ffffff'); g.addColorStop(0.42, '#aebfcb'); g.addColorStop(0.68, '#dfe8ee'); g.addColorStop(0.86, '#7e94a5'); g.addColorStop(1, '#3f5363'); return g; };
    c.fillStyle = 'rgba(20,40,58,0.4)'; c.beginPath(); c.ellipse(CX + 20, FL + 18, 380, 50, 0, 0, TAU); c.fill();
    // badan tangki
    c.fillStyle = steel(CX, 310); c.beginPath(); c.moveTo(CX - 310, FL - 24); c.lineTo(CX - 310, 700); c.bezierCurveTo(CX - 310, 600, CX - 210, 590, CX - 128, 560); c.lineTo(CX + 128, 560); c.bezierCurveTo(CX + 210, 590, CX + 310, 600, CX + 310, 700); c.lineTo(CX + 310, FL - 24); c.bezierCurveTo(CX + 300, FL + 24, CX - 300, FL + 24, CX - 310, FL - 24); c.fill();
    for (const y of [712, 880]) { c.strokeStyle = 'rgba(40,62,80,0.5)'; c.lineWidth = 9; c.beginPath(); c.moveTo(CX - 310, y); c.quadraticCurveTo(CX, y + 46, CX + 310, y); c.stroke(); c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 3; c.beginPath(); c.moveTo(CX - 310, y + 6); c.quadraticCurveTo(CX, y + 52, CX + 310, y + 6); c.stroke(); }
    // tolok aras (tiada huruf)
    c.fillStyle = '#20384a'; c.beginPath(); c.roundRect(CX - 36, 770, 72, 96, 14); c.fill(); for (let i = 0; i < 5; i++) { c.fillStyle = i >= 4 - Math.floor(3.4 + wave(t, 2) * 0.6) ? '#59d8ff' : '#3f5a6c'; c.beginPath(); c.roundRect(CX - 22, 784 + i * 15, 44, 9, 4); c.fill(); }
    // bahagian belakang leher (lubang)
    c.fillStyle = '#12283a'; c.beginPath(); c.ellipse(CX, NECK, 122, 30, 0, 0, TAU); c.fill();
    // rak naik, dipotong di leher
    const ry = NECK + 28 - up * 400; c.save(); c.beginPath(); c.rect(CX - 300, -50, 600, NECK + 50); c.ellipse(CX, NECK, 118, 28, 0, 0, Math.PI); c.clip();
    c.strokeStyle = '#dfeaf1'; c.lineWidth = 13; c.beginPath(); c.moveTo(CX, -60); c.lineTo(CX, -60 + (ry + 60) * hook); c.stroke(); c.strokeStyle = '#7f98a9'; c.lineWidth = 4; c.beginPath(); c.moveTo(CX + 4, -60); c.lineTo(CX + 4, -60 + (ry + 60) * hook); c.stroke(); c.fillStyle = '#ff8a4c'; c.beginPath(); c.roundRect(CX - 24, -84 + (ry + 60) * hook, 48, 34, 9); c.fill();
    for (let q = 0; q < 3; q++) { const y = ry + q * 132; c.fillStyle = steel(CX, 98); c.beginPath(); c.ellipse(CX, y + 104, 96, 21, 0, 0, Math.PI); c.lineTo(CX - 96, y + 92); c.ellipse(CX, y + 92, 96, 21, 0, Math.PI, 0, true); c.fill(); c.fillStyle = '#c9d8e2'; c.beginPath(); c.ellipse(CX, y + 92, 96, 21, 0, 0, TAU); c.fill();
      for (let k = 0; k < 9; k++) { const row = k < 4 ? 0 : 1, n = row ? 5 : 4, i = row ? k - 4 : k, x = CX + (i - (n - 1) / 2) * 37, yy = y + 92 + (row ? 10 : -7), cc = [['#ffcf5a', '#e0912a'], ['#8fd45c', '#4a9a3a'], ['#ff8f6a', '#d2503a'], ['#d9b48a', '#9a6a44']][(k + q) % 4]; const g = c.createLinearGradient(x - 14, 0, x + 14, 0); g.addColorStop(0, 'rgba(255,255,255,0.95)'); g.addColorStop(0.4, 'rgba(215,238,250,0.5)'); g.addColorStop(1, 'rgba(130,165,190,0.85)'); for (let z = 0; z < 7; z++) { c.fillStyle = cc[z % 2]; c.beginPath(); c.ellipse(x - 5 + (z % 3) * 5, yy - 8 - Math.floor(z / 3) * 11 - (z % 2) * 3, 6, 5, z, 0, TAU); c.fill(); } c.fillStyle = g; c.globalAlpha = 0.62; c.beginPath(); c.roundRect(x - 14, yy - 66, 28, 66, [3, 3, 13, 13]); c.fill(); c.globalAlpha = 1; c.fillStyle = cc[1]; c.beginPath(); c.roundRect(x - 15, yy - 82, 30, 20, 5); c.fill(); c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(x - 11, yy - 80, 5, 15); }
      for (const s of [-1, 1]) { c.strokeStyle = '#e9f1f6'; c.lineWidth = 6; c.beginPath(); c.moveTo(CX + s * 94, y + 94); c.lineTo(CX + s * 94, y - 34); c.stroke(); } }
    c.restore();
    // bibir leher hadapan
    c.fillStyle = steel(CX, 140); c.beginPath(); c.moveTo(CX - 128, 566); c.lineTo(CX - 128, NECK + 6); c.ellipse(CX, NECK, 128, 33, 0, Math.PI, 0, true); c.lineTo(CX + 128, 566); c.quadraticCurveTo(CX, 604, CX - 128, 566); c.fill(); c.strokeStyle = '#f7fbfd'; c.lineWidth = 9; c.beginPath(); c.ellipse(CX, NECK, 126, 32, 0, 0, Math.PI); c.stroke(); c.strokeStyle = 'rgba(230,242,248,0.65)'; c.lineWidth = 6; c.beginPath(); c.ellipse(CX, NECK, 126, 32, 0, Math.PI, Math.PI * 1.22); c.stroke(); c.beginPath(); c.ellipse(CX, NECK, 126, 32, 0, -0.7, 0); c.stroke();
    for (const f of FROST) { c.fillStyle = `rgba(255,255,255,${f.o})`; c.fillRect(CX + f.a * (128 + f.y * 150), 520 + f.y * 210 + 14 * (1 - f.a * f.a), f.s, f.s); }
    // penutup di sisi: terangkat pada engsel
    c.save(); c.translate(CX + 138, NECK + 4); c.rotate((lid * 112) * Math.PI / 180); c.fillStyle = steel(-136, 134); c.beginPath(); c.roundRect(-268, -44, 268, 40 + 40 * (1 - Math.min(1, lid * 3)), 16); c.fill(); c.fillStyle = '#eaf6fb'; c.beginPath(); c.roundRect(-232, -6, 196, 2 + 32 * Math.min(1, lid * 3), 6); c.fill(); c.fillStyle = '#ff8a4c'; c.beginPath(); c.roundRect(-166, -70, 66, 28, 12); c.fill(); c.fillStyle = '#4c6376'; c.beginPath(); c.arc(0, -4, 15, 0, TAU); c.fill(); c.restore();
    // wap
    const puff = (x: number, y: number, r: number, o: number, sq = 0.8) => { if (o <= 0.003) return; c.save(); c.translate(x, y); c.scale(1, sq); const g = c.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, `rgba(255,255,255,${o})`); g.addColorStop(0.55, `rgba(240,250,255,${o * 0.55})`); g.addColorStop(1, 'rgba(230,246,255,0)'); c.fillStyle = g; c.fillRect(-r, -r, r * 2, r * 2); c.restore(); };
    const amt = 0.35 + 0.65 * (ss(0.04, 0.24, t) - ss(0.84, 1, t));
    for (const p of SPILL) { const u = (t * p.k * 2 + p.p) % 1, v = u * u; let x: number, y: number; if (u < 0.22) { const q = u / 0.22; x = CX + p.s * (p.v * 90 + q * 62); y = NECK - 12 - Math.sin(q * Math.PI) * 22; } else { const q = (u - 0.22) / 0.78; x = CX + p.s * (120 + p.v * 32 + 190 * Math.min(1, q * 1.5) ** 0.8 + 90 * q ** 4); y = NECK + q * q * 440 + q * 30; } void v; puff(x, y, p.r * (0.5 + u * 0.9), p.o * 2.6 * Math.sin(Math.PI * u) ** 0.8 * amt); }
    for (let i = 0; i < 16; i++) { const u = (t * 2 + i / 16) % 1; puff(CX + Math.sin(i * 2.4) * 84 + wave(t, 1, i * 0.1) * 12, NECK - u * 230 * up - 14, 40 + u * 66, 0.24 * Math.sin(Math.PI * u) * (0.35 + 0.65 * up)); }
    for (const f of FLOOR) { const u = (f.x + t * f.k * f.d + 3) % 1, e = Math.min(1, u * 7, (1 - u) * 7); puff(-320 + u * (W + 640), f.y + wave(t, 1, f.p) * 12, f.r, f.o * 2.1 * e, 0.36); }
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
