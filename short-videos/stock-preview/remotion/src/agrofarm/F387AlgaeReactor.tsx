import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Fotobioreaktor alga: tiub kaca berlingkar mengelilingi tiang lampu, cecair hijau naik dengan gelembung mengikut lilitan. */
const CX = 1260, R = 300, TOPY = 150, BOT = 910, TURN = 6, RY = 0.2, TR = 38;
const pos = (u: number) => { const a = u * TURN * TAU + 0.4; return {x: CX + Math.cos(a) * R, y: BOT - u * (BOT - TOPY) + Math.sin(a) * R * RY, z: Math.sin(a), a}; };
const r0 = mulberry32(387);
const BUB = Array.from({length: 150}, () => ({p: r0(), k: 1, o: (r0() - 0.5) * 1.3, r: 3 + r0() * 8}));
const BOK = Array.from({length: 26}, () => ({x: r0() * W, y: r0() * H, r: 24 + r0() * 90, p: r0(), c: r0() > 0.5}));

export const F387AlgaeReactor: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'butt'; c.lineJoin = 'round';
    const bg = c.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#e9f8ff'); bg.addColorStop(0.5, '#b9e2f2'); bg.addColorStop(1, '#6fb6cf'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    for (const b of BOK) { const y = b.y + wave(t, 1, b.p) * 20, g = c.createRadialGradient(b.x, y, 0, b.x, y, b.r); g.addColorStop(0, b.c ? 'rgba(255,255,255,0.4)' : 'rgba(150,226,150,0.3)'); g.addColorStop(0.85, b.c ? 'rgba(255,255,255,0.24)' : 'rgba(150,226,150,0.2)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(b.x, y, b.r, 0, TAU); c.fill(); }
    // rangka rumah kaca kabur
    c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 12; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(i * 380 - 60, H); c.lineTo(i * 380 - 60, 260); c.lineTo(i * 380 + 130, 90); c.lineTo(i * 380 + 320, 260); c.stroke(); } c.beginPath(); c.moveTo(0, 520); c.lineTo(W, 520); c.stroke();
    // tiub menegak jauh
    for (let i = 0; i < 5; i++) { const x = 90 + i * 120, g = c.createLinearGradient(x - 28, 0, x + 28, 0); g.addColorStop(0, 'rgba(240,255,240,0.8)'); g.addColorStop(0.3, 'rgba(140,206,120,0.65)'); g.addColorStop(1, 'rgba(70,150,96,0.6)'); c.fillStyle = g; c.beginPath(); c.roundRect(x - 28, 330 + (i % 2) * 20, 56, 640, 28); c.fill(); for (let k = 0; k < 7; k++) { const u = (t * 2 + k / 7 + i * 0.13) % 1; c.fillStyle = `rgba(255,255,255,${0.6 * Math.sin(Math.PI * u)})`; c.beginPath(); c.arc(x + wave(t, 3, k * 0.2) * 9, 950 - u * 590, 5, 0, TAU); c.fill(); } }
    const fl = c.createLinearGradient(0, 930, 0, H); fl.addColorStop(0, '#dff3f5'); fl.addColorStop(1, '#7fb4c4'); c.fillStyle = fl; c.fillRect(0, 940, W, 140);
    const sd = c.createRadialGradient(CX, 0, 20, CX, 0, 480); sd.addColorStop(0, 'rgba(20,80,60,0.55)'); sd.addColorStop(1, 'rgba(20,80,60,0)'); c.save(); c.translate(0, 1000); c.scale(1, 0.14); c.fillStyle = sd; c.fillRect(CX - 500, -500, 1000, 1000); c.restore();
    // tapak
    const base = (y: number, rx: number, h: number) => { const g = c.createLinearGradient(CX - rx, 0, CX + rx, 0); g.addColorStop(0, '#f7fbfc'); g.addColorStop(0.35, '#c5d3d8'); g.addColorStop(0.6, '#eef4f6'); g.addColorStop(1, '#7d939b'); c.fillStyle = g; c.beginPath(); c.ellipse(CX, y, rx, rx * 0.17, 0, 0, Math.PI); c.lineTo(CX - rx, y - h); c.ellipse(CX, y - h, rx, rx * 0.17, 0, Math.PI, 0, true); c.fill(); c.fillStyle = '#e4edf0'; c.beginPath(); c.ellipse(CX, y - h, rx, rx * 0.17, 0, 0, TAU); c.fill(); };
    base(1000, 390, 34); base(966, 200, 26);
    const N = 540, seg = (back: boolean) => {
      c.lineCap = 'round';
      for (const pass of [0, 1, 2]) for (let i = 0; i < N; i++) {
        const u0 = i / N, p = pos(u0), q = pos(Math.min(1, (i + 1) / N)); if ((p.z < 0) !== back) continue;
        const k = 1 + p.z * 0.1, dim = back ? 0.62 : 1, w = 0.5 + 0.5 * Math.sin(TAU * (u0 * 14 - t * 6)), L = (x: number) => Math.round(x * dim + (back ? 60 : 0)), dy = pass === 2 ? -6 : 0;
        c.lineWidth = TR * [2, 1.72, 1.1][pass] * k; c.strokeStyle = pass === 0 ? (back ? '#a9d3cf' : '#e6fbf3') : pass === 1 ? `rgb(${L(28 + w * 20)},${L(134 + w * 26)},${L(62)})` : `rgb(${L(76 + w * 26)},${L(184 + w * 20)},${L(74)})`;
        c.beginPath(); c.moveTo(p.x, p.y + dy); c.lineTo(q.x, q.y + dy); c.stroke();
      }
      for (const b of BUB) { const u = (b.p + t * b.k) % 1, p = pos(u); if ((p.z < 0) !== back) continue; const o = Math.min(1, u * 20, (1 - u) * 20) * (back ? 0.45 : 0.95), y = p.y - 6 + b.o * TR * 0.7; c.fillStyle = `rgba(225,255,205,${o * 0.55})`; c.beginPath(); c.arc(p.x, y, b.r, 0, TAU); c.fill(); c.fillStyle = `rgba(255,255,255,${o})`; c.beginPath(); c.arc(p.x - b.r * 0.3, y - b.r * 0.35, b.r * 0.34, 0, TAU); c.fill(); }
      // kilauan kaca atas dan bawah tiub
      for (let i = 0; i < N; i++) { const p = pos(i / N), q = pos(Math.min(1, (i + 1.4) / N)); if ((p.z < 0) !== back) continue; const s = Math.max(0, Math.cos(p.a - 2.2)) ** 3, ez = Math.min(1, Math.abs(p.z) * 1.6) ** 1.5; c.lineCap = 'butt'; c.lineWidth = 9; c.strokeStyle = `rgba(255,255,255,${((back ? 0.2 : 0.38) + s * (back ? 0.2 : 0.5)) * ez})`; c.beginPath(); c.moveTo(p.x, p.y - TR * 0.56); c.lineTo(q.x, q.y - TR * 0.56); c.stroke(); c.lineWidth = 5; c.strokeStyle = `rgba(6,60,36,${0.3 * ez})`; c.beginPath(); c.moveTo(p.x, p.y + TR * 0.74); c.lineTo(q.x, q.y + TR * 0.74); c.stroke(); }
    };
    seg(true);
    // tiang lampu
    const gl = c.createRadialGradient(CX, 530, 20, CX, 530, 430), pw = 0.9 + 0.1 * wave(t, 2); gl.addColorStop(0, `rgba(255,255,226,${0.85 * pw})`); gl.addColorStop(0.4, 'rgba(240,255,190,0.4)'); gl.addColorStop(1, 'rgba(240,255,190,0)'); c.fillStyle = gl; c.fillRect(CX - 430, 90, 860, 880);
    const lp = c.createLinearGradient(CX - 46, 0, CX + 46, 0); lp.addColorStop(0, '#e9f7c0'); lp.addColorStop(0.5, '#ffffff'); lp.addColorStop(1, '#dcefa8'); c.fillStyle = lp; c.beginPath(); c.roundRect(CX - 44, 120, 88, 830, 30); c.fill(); for (let i = 0; i < 11; i++) { const o = 0.4 + 0.6 * Math.max(0, wave(t, 2, i / 11)); c.fillStyle = `rgba(255,226,120,${o})`; c.beginPath(); c.roundRect(CX - 26, 160 + i * 70, 52, 34, 12); c.fill(); }
    seg(false);
    // penyambung hujung dan penutup atas
    base(150, 128, 44); c.fillStyle = '#2f9e6a'; c.beginPath(); c.ellipse(CX, 106, 70, 11, 0, 0, TAU); c.fill();
    for (const u of [0.003, 0.997]) { const p = pos(u); const g = c.createLinearGradient(0, p.y - 50, 0, p.y + 50); g.addColorStop(0, '#fff'); g.addColorStop(1, '#8ea3ab'); c.fillStyle = g; c.beginPath(); c.roundRect(p.x - 26, p.y - 48, 52, 96, 14); c.fill(); }
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
