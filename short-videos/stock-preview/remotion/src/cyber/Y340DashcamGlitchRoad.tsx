import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Synthwave: pandangan dashcam lebuh raya malam, bingkai kesan objek, dan ledakan glitch berkala. */
const HZ = 560, VX = 960;
const STAR = (() => { const r = mulberry32(1); return Array.from({length: 150}, () => [r() * W, r() * 430, r(), 1 + r() * 2]); })();
const MT = (() => { const r = mulberry32(8); return Array.from({length: 41}, (_, i) => [i * 48, HZ - 30 - r() * 130 * (Math.abs(i - 20) / 20 + 0.15)]); })();

export const Y340DashcamGlitchRoad: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const cv = ref.current!, c = cv.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1;
    const cur = 170 * Math.sin(TAU * t);
    const pr = (x: number, z: number, h = 0): [number, number] => { const s = 1 / z; return [VX + cur * (1 - s) ** 2 * (z > 1 ? 1 : 0) + x * s, HZ + (520 - h) * s]; };
    let g = c.createLinearGradient(0, 0, 0, HZ); g.addColorStop(0, '#12072e'); g.addColorStop(0.55, '#4a126b'); g.addColorStop(1, '#ff4fa3'); c.fillStyle = g; c.fillRect(0, 0, W, HZ);
    STAR.forEach(([x, y, p, s]) => { c.fillStyle = `rgba(255,230,255,${0.35 + 0.4 * Math.sin(TAU * (2 * t + p))})`; c.fillRect(x, y, s, s); });
    // bandar neon di ufuk
    for (let i = 0; i < 34; i++) { const h = 40 + ((i * 53) % 120), x = 380 + i * 34 + cur * 0.9; c.fillStyle = '#1c0a3d'; c.fillRect(x, HZ - h, 30, h); for (let k = 0; k < h / 16 - 1; k++) for (let j = 0; j < 3; j++) if (Math.sin(i * 7 + k * 5 + j * 3) > 0.1) { c.fillStyle = (i + k) % 3 ? 'rgba(90,230,255,0.85)' : 'rgba(255,120,200,0.85)'; c.fillRect(x + 4 + j * 9, HZ - h + 8 + k * 16, 5, 6); } }
    c.fillStyle = '#260b4a'; c.beginPath(); c.moveTo(0, HZ); MT.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(W, HZ); c.fill(); c.strokeStyle = '#ff7ad0'; c.lineWidth = 3; c.beginPath(); MT.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
    // tanah grid
    g = c.createLinearGradient(0, HZ, 0, H); g.addColorStop(0, '#5a1277'); g.addColorStop(0.3, '#230848'); g.addColorStop(1, '#0d0322'); c.fillStyle = g; c.fillRect(0, HZ, W, H - HZ);
    const N = 24, sp = 0.5, mv = (t * 40) % 1; // 40 unit setiap gelung
    c.lineWidth = 2; for (let i = N * 2; i > 0; i--) { const z = 0.6 + (i - mv) * sp; if (z < 0.6) continue; const y = pr(0, z)[1]; c.strokeStyle = `rgba(255,70,190,${Math.min(0.8, 2.2 / z)})`; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    // jalan
    const quad = (x1: number, x2: number, z1: number, z2: number, f: string) => { const a = pr(x1, z2), b = pr(x2, z2), d = pr(x2, z1), e = pr(x1, z1); c.fillStyle = f; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.lineTo(...d); c.lineTo(...e); c.fill(); };
    for (let i = 60; i > 0; i--) { const z1 = 0.9 + (i - 1) * 0.42, z2 = z1 + 0.44; quad(-1000, 1000, z1, z2, '#140a2b'); quad(-1040, -985, z1, z2, '#27e7ff'); quad(985, 1040, z1, z2, '#27e7ff'); }
    for (let i = 30; i >= 0; i--) { const z1 = Math.max(0.9, 0.4 + (i - ((t * 20) % 1)) * 1), z2 = 0.4 + (i - ((t * 20) % 1)) * 1 + 0.45; if (z2 > 0.92) { quad(-345, -315, z1, z2, '#fff'); quad(315, 345, z1, z2, '#fff'); } }
    // tiang lampu
    for (let i = 14; i >= 0; i--) { const z = 0.95 + (i - ((t * 8) % 1)) * 1.9; if (z < 1) continue; [-1, 1].forEach((s) => { const a = pr(s * 1220, z), b = pr(s * 1220, z, 900), d = pr(s * 860, z, 940), w = 24 / z; c.strokeStyle = '#6b2fa0'; c.lineWidth = w; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.lineTo(...d); c.stroke(); const q = c.createRadialGradient(d[0], d[1], 1, d[0], d[1], 170 / z); q.addColorStop(0, 'rgba(255,240,255,1)'); q.addColorStop(0.15, 'rgba(120,240,255,0.7)'); q.addColorStop(1, 'rgba(120,240,255,0)'); c.fillStyle = q; c.fillRect(d[0] - 170 / z, d[1] - 170 / z, 340 / z, 340 / z); }); }
    // kereta hadapan + bingkai kesan
    const cars = [{x: 620, z: 3.2 + 0.7 * Math.sin(TAU * t), p: 0}, {x: -640, z: 5 + 1.1 * Math.sin(TAU * (t + 0.35)), p: 0.4}, {x: 0, z: 7.5 + 1 * Math.sin(TAU * (2 * t + 0.6)), p: 0.7}].sort((a, b) => b.z - a.z);
    const burst = Math.max(0, Math.sin(TAU * t * 2 - 1.2)) ** 6;
    cars.forEach((q) => { const [x, y] = pr(q.x, q.z), s = 1 / q.z, w = 480 * s, h = 300 * s; c.fillStyle = 'rgba(0,0,0,0.6)'; c.fillRect(x - w * 0.55, y - 8 * s, w * 1.1, 34 * s); c.fillStyle = '#2b1656'; c.beginPath(); c.moveTo(x - w * 0.36, y - h); c.lineTo(x + w * 0.36, y - h); c.lineTo(x + w * 0.47, y - h * 0.55); c.lineTo(x + w * 0.5, y - h * 0.08); c.lineTo(x - w * 0.5, y - h * 0.08); c.lineTo(x - w * 0.47, y - h * 0.55); c.fill(); c.fillStyle = '#7b3fd0'; c.beginPath(); c.moveTo(x - w * 0.31, y - h * 0.93); c.lineTo(x + w * 0.31, y - h * 0.93); c.lineTo(x + w * 0.38, y - h * 0.6); c.lineTo(x - w * 0.38, y - h * 0.6); c.fill(); c.fillStyle = '#0a0418'; c.fillRect(x - w * 0.42, y - h * 0.1, w * 0.18, h * 0.16); c.fillRect(x + w * 0.24, y - h * 0.1, w * 0.18, h * 0.16); c.fillStyle = '#ff2f5e'; c.fillRect(x - w * 0.46, y - h * 0.46, w * 0.92, h * 0.09); [-1, 1].forEach((k) => { const r = c.createRadialGradient(x + k * w * 0.4, y - h * 0.41, 1, x + k * w * 0.4, y - h * 0.41, w * 0.42); r.addColorStop(0, 'rgba(255,60,100,0.85)'); r.addColorStop(1, 'rgba(255,60,100,0)'); c.fillStyle = r; c.fillRect(x + k * w * 0.4 - w * 0.42, y - h * 0.41 - w * 0.42, w * 0.84, w * 0.84); });
      const off = burst * 90 * Math.sin(TAU * (t * 14 + q.p)), a = w * 0.66 + 14, X = x + off, Y0 = y - h - 26 * s - 10, Y1 = y + 22 * s + 8; c.strokeStyle = burst > 0.25 ? '#ff3a5e' : '#5dffcf'; c.lineWidth = Math.max(3, 9 * s + 1.5); const l = a * 0.42; c.beginPath(); [[X - a, Y0, 1, 1], [X + a, Y0, -1, 1], [X - a, Y1, 1, -1], [X + a, Y1, -1, -1]].forEach(([u, v, i, j]) => { c.moveTo(u + i * l, v); c.lineTo(u, v); c.lineTo(u, v + j * l); }); c.stroke(); });
    // papan pemuka dan kap
    c.fillStyle = '#08031a'; c.beginPath(); c.moveTo(0, 1010); c.quadraticCurveTo(960, 900, W, 1010); c.lineTo(W, H); c.lineTo(0, H); c.fill(); c.strokeStyle = '#ff4fb0'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 1010); c.quadraticCurveTo(960, 900, W, 1010); c.stroke();
    // glitch: salin jalur dari kanvas sendiri dengan anjakan
    const st = Math.floor(t * 40), r = mulberry32(st * 97 + 5);
    if (burst > 0.04) for (let i = 0; i < 16; i++) { const y = Math.floor(r() * 940), h = 8 + Math.floor(r() * 46), dx = Math.round((r() - 0.5) * 320 * burst); c.drawImage(cv, 0, y * 2, W * 2, h * 2, dx, y, W, h); if (r() > 0.55) { c.fillStyle = ['rgba(255,45,120,0.55)', 'rgba(40,235,255,0.5)', 'rgba(255,255,255,0.35)'][Math.floor(r() * 3)]; c.fillRect(r() * 1700, y, 60 + r() * 380, h * 0.6); } }
    // garis imbasan + bingkai rakaman
    c.fillStyle = 'rgba(0,0,0,0.16)'; for (let y = 0; y < H; y += 6) c.fillRect(0, y, W, 2); c.fillStyle = 'rgba(255,255,255,0.06)'; c.fillRect(0, ((t * 3) % 1) * (H + 160) - 160, W, 120);
    c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 6; c.beginPath(); [[70, 60, 1, 1], [W - 70, 60, -1, 1], [70, H - 60, 1, -1], [W - 70, H - 60, -1, -1]].forEach(([u, v, i, j]) => { c.moveTo(u + i * 90, v); c.lineTo(u, v); c.lineTo(u, v + j * 70); }); c.stroke();
    if (Math.sin(TAU * t * 5) > 0) { c.fillStyle = '#ff2f4e'; c.beginPath(); c.arc(130, 118, 18, 0, TAU); c.fill(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#12072e'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
