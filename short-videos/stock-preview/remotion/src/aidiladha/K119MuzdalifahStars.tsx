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

/** Dedahan panjang: jejak bintang berputar di atas padang Muzdalifah dengan tikar dan lampu suluh kecil. */
const PX = 1180, PY = 470, SY = 6;
const ST = (() => { const r = mulberry32(88), out: {r: number; a: number; w: number; l: number; c: string; o: number}[] = []; const cs = ['236,242,255', '255,226,190', '176,204,255', '255,255,255', '206,190,255']; for (let i = 0; i < 128; i++) { const R = 14 + Math.sqrt(r()) * 1480; const s = {r: R, a: r() * (TAU / SY), w: 0.7 + r() * r() * 3, l: 0.24 + r() * 0.42, c: cs[Math.floor(r() * 5)], o: 0.25 + r() * 0.65}; for (let k = 0; k < SY; k++) out.push({...s, a: s.a + (k * TAU) / SY}); } return out; })();
const PEB = (() => { const r = mulberry32(14); return Array.from({length: 620}, () => { const u = r(), y = 800 + u * u * 300; return {x: r() * W, y, s: (2 + r() * 7) * (0.35 + (y - 790) / 190), k: r()}; }).sort((a, b) => a.y - b.y); })();
const MATS = [[250, 866, 0.8, '#7e4a5c', 0.1], [640, 850, 0.66, '#3f6a72', -0.06], [930, 872, 0.84, '#8a7142', 0.04], [1330, 852, 0.7, '#594a80', -0.1], [1690, 868, 0.82, '#3f6a72', 0.08], [430, 960, 1.35, '#59597f', -0.05], [1130, 980, 1.5, '#7e4a5c', 0.07], [1700, 985, 1.5, '#6d6a42', -0.06]] as [number, number, number, string, number][];

export const K119MuzdalifahStars: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, 0, 800, [0, '#050820'], [0.5, '#131a4a'], [0.82, '#3b3a78'], [1, '#8a5f8a']); c.fillRect(0, 0, W, H);
    // jalur Bima Sakti lembut
    c.save(); c.translate(PX, PY); c.rotate(-0.7); for (let i = 0; i < 9; i++) { c.save(); c.translate(-1300 + i * 320, 40 * Math.sin(i)); c.scale(1, 0.36); c.fillStyle = rad(c, 0, 0, 330, [0, `rgba(150,130,220,${0.13 + 0.04 * wave(t, 1, i * 0.2)})`], [1, 'rgba(150,130,220,0)']); c.beginPath(); c.arc(0, 0, 330, 0, TAU); c.fill(); c.restore(); } c.restore();
    c.lineCap = 'round'; const rot = -(TAU / SY) * t;
    for (const s of ST) { const a = s.a + rot; const hx = PX + Math.cos(a) * s.r, hy = PY + Math.sin(a) * s.r; if (hy > 1000 && hx > -200) { /* di bawah ufuk */ } for (let k = 0; k < 3; k++) { c.strokeStyle = `rgba(${s.c},${s.o * [0.2, 0.3, 0.55][k]})`; c.lineWidth = s.w * [0.7, 0.9, 1.1][k]; c.beginPath(); c.arc(PX, PY, s.r, a, a + s.l * [1, 0.6, 0.25][k]); c.stroke(); } c.fillStyle = `rgba(255,255,255,${s.o})`; c.beginPath(); c.arc(hx, hy, s.w * 0.95, 0, TAU); c.fill(); }
    c.fillStyle = '#fff'; c.beginPath(); c.arc(PX, PY, 3, 0, TAU); c.fill();
    // bukit dan cahaya ufuk
    c.fillStyle = lin(c, 0, 600, 0, 810, [0, 'rgba(255,170,130,0)'], [1, 'rgba(255,180,130,0.4)']); c.fillRect(0, 600, W, 210);
    poly(c, '#1d1c44', [0, 830], [0, 690], [150, 640], [290, 700], [430, 620], [600, 716], [780, 676], [960, 740], [1160, 716], [1330, 750], [1500, 690], [1660, 726], [1800, 650], [1920, 690], [1920, 830]);
    poly(c, '#14143a', [0, 830], [0, 752], [220, 716], [420, 764], [700, 744], [900, 776], [1250, 760], [1520, 772], [1750, 730], [1920, 756], [1920, 830]);
    for (let i = 0; i < 26; i++) { const x = 60 + i * 74 + (i % 3) * 17, y = 768 + (i % 4) * 7; c.fillStyle = `rgba(255,214,140,${0.55 + 0.35 * wave(t, 2, i * 0.23)})`; c.beginPath(); c.arc(x, y, 2.6, 0, TAU); c.fill(); }
    // padang batu
    c.fillStyle = lin(c, 0, 788, 0, H, [0, '#3b3358'], [1, '#191633']); c.fillRect(0, 788, W, H);
    for (const p of PEB) { c.fillStyle = 'rgba(8,8,28,0.6)'; c.beginPath(); c.ellipse(p.x + p.s * 0.4, p.y + p.s * 0.35, p.s * 1.15, p.s * 0.5, 0, 0, TAU); c.fill(); c.fillStyle = ['#5a4f78', '#6d6088', '#4a416a'][Math.floor(p.k * 3)]; c.beginPath(); c.ellipse(p.x, p.y, p.s, p.s * 0.6, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(190,190,255,0.28)'; c.beginPath(); c.ellipse(p.x - p.s * 0.25, p.y - p.s * 0.2, p.s * 0.5, p.s * 0.22, 0, 0, TAU); c.fill(); }
    MATS.forEach(([x, y, s, k, a], i) => {
      c.save(); c.translate(x, y); c.scale(s, s); c.transform(1, 0, a * 3 - 0.35, 1, 0, 0); c.fillStyle = 'rgba(8,8,28,0.55)'; c.fillRect(-114, -18, 240, 50); c.fillStyle = k; c.fillRect(-120, -24, 240, 48); c.fillStyle = 'rgba(255,240,220,0.24)'; for (let q = 0; q < 6; q++) c.fillRect(-108 + q * 40, -24, 9, 48); c.strokeStyle = 'rgba(255,240,220,0.4)'; c.lineWidth = 2; c.strokeRect(-113, -19, 226, 38);
      c.fillStyle = '#d9d4e8'; c.beginPath(); c.roundRect(-112, -34, 62, 28, 12); c.fill(); c.fillStyle = 'rgba(60,50,100,0.35)'; c.beginPath(); c.roundRect(-112, -18, 62, 12, 6); c.fill();
      // selimut bergulung dan lampu
      c.fillStyle = '#b9b1d2'; c.beginPath(); c.roundRect(20, -34, 76, 30, 15); c.fill(); c.strokeStyle = '#8279a8'; c.lineWidth = 3; c.beginPath(); c.arc(83, -19, 9, 0, 5); c.stroke(); c.restore();
      const g = 0.75 + 0.2 * wave(t, 3, i * 0.31) + 0.06 * wave(t, 7, i * 0.2), lx = x + (i % 2 ? 150 : -150) * s, ly = y - 8 * s; c.save(); c.translate(lx, ly); c.scale(1, 0.42); c.fillStyle = rad(c, 0, 0, 190 * s, [0, `rgba(255,190,96,${0.55 * g})`], [1, 'rgba(255,170,80,0)']); c.beginPath(); c.arc(0, 0, 190 * s, 0, TAU); c.fill(); c.restore();
      c.save(); c.translate(lx, ly); c.scale(s, s); c.fillStyle = '#2b2440'; c.fillRect(-11, -4, 22, 8); c.fillRect(-9, -42, 18, 6); c.fillStyle = `rgba(255,214,128,${g})`; c.fillRect(-8, -36, 16, 32); c.fillStyle = '#fff6d6'; c.beginPath(); c.ellipse(0, -18, 4, 9, 0, 0, TAU); c.fill(); c.strokeStyle = '#2b2440'; c.lineWidth = 3; c.beginPath(); c.arc(0, -44, 9, Math.PI, 0); c.stroke(); c.restore();
    });
    c.fillStyle = lin(c, 0, 0, 0, 300, [0, 'rgba(3,5,24,0.55)'], [1, 'rgba(3,5,24,0)']); c.fillRect(0, 0, W, 300);
  }} /></AbsoluteFill>;
};
