import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Imbasan rupa bumi wireframe: tirai laser toska menyapu lembah, tiga anomali merah terdedah lalu dikunci sasaran. */
const NX = 92, NZ = 62;
const hills = (x: number, z: number) => 1.7 * Math.exp(-(((x + 9) / 6) ** 2) - ((z - 26) / 8) ** 2) * 2.1 + 3.4 * Math.exp(-(((x - 11) / 7) ** 2) - ((z - 33) / 7) ** 2) + 1.4 * Math.exp(-(((x - 3) / 4) ** 2) - ((z - 19) / 5) ** 2) + 0.55 * Math.sin(x * 0.55 + 1) * Math.cos(z * 0.42) + 0.3 * Math.sin(x * 1.3 + z * 0.8) + 4.4 * Math.exp(-(((z - 47) / 6) ** 2)) * (0.6 + 0.4 * Math.sin(x * 0.4 + 2));
const AN = [[-5.4, 17], [6.8, 22.5], [0.4, 30]];

export const Y277TerrainScan: React.FC = () => {
  const t = (useT() + 0.62) % 1, ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    let b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#05070d'); b.addColorStop(0.36, '#0c2230'); b.addColorStop(0.42, '#0d2c38'); b.addColorStop(1, '#030507'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 130; i++) { g.fillStyle = `rgba(190,240,245,${0.22 + 0.2 * Math.sin(TAU * (2 * t + i * 0.13))})`; g.fillRect((i * 491) % W, (i * 137) % 340, 1.6 + (i % 2), 1.6 + (i % 2)); }
    const pr = (x: number, y: number, z: number): [number, number] => { const a = 0.36, Y = y - 9.5, zz = z * Math.cos(a) - Y * Math.sin(a), yy = Y * Math.cos(a) + z * Math.sin(a); return [W / 2 + (x * 1180) / zz, 560 - (yy * 1180) / zz]; };
    // imbasan z dari dekat ke jauh 0..0.7, pudar hingga 1
    const sc = t / 0.7, sz = 7 + sc * 44, glowT = (z: number) => { const d = sz - z; return d < 0 ? 0 : Math.exp(-d * 0.12) * (t > 0.7 ? Math.max(0, 1 - (t - 0.7) / 0.28) : 1); };
    const P: [number, number][][] = [], Hh: number[][] = [], Z: number[] = []; for (let j = 0; j < NZ; j++) { const z = 7 + (j / (NZ - 1)) ** 1.25 * 44, r: [number, number][] = [], h: number[] = []; for (let i = 0; i < NX; i++) { const x = ((i / (NX - 1)) * 2 - 1) * (z * 0.95 + 4), y = hills(x, z); r.push(pr(x, y, z)); h.push(y); } P.push(r); Hh.push(h); Z.push(z); }
    // lukis dari jauh ke dekat, isi gelap untuk sorokan
    for (let j = NZ - 1; j > 0; j--) {
      const s = glowT(Z[j]), f = 1 - j / NZ, A = P[j], B = P[j - 1]; g.fillStyle = `rgb(${(5 + 6 * s) | 0},${(12 + 40 * s) | 0},${(18 + 44 * s) | 0})`; g.beginPath(); g.moveTo(A[0][0], A[0][1]); for (let i = 1; i < NX; i++) g.lineTo(A[i][0], A[i][1]); for (let i = NX - 1; i >= 0; i--) g.lineTo(B[i][0], B[i][1]); g.fill();
      g.strokeStyle = `rgba(${(40 + 130 * s) | 0},${(120 + 135 * s) | 0},${(135 + 100 * s) | 0},${0.24 + 0.24 * f + 0.55 * s})`; g.lineWidth = 0.9 + 1.2 * f + 0.8 * s; g.beginPath(); g.moveTo(A[0][0], A[0][1]); for (let i = 1; i < NX; i++) g.lineTo(A[i][0], A[i][1]); for (let i = 0; i < NX; i += 1) { g.moveTo(A[i][0], A[i][1]); g.lineTo(B[i][0], B[i][1]); } g.stroke();
      if (s > 0.35) { g.fillStyle = `rgba(225,255,250,${s})`; for (let i = j % 2; i < NX; i += 2) { const q = 1.2 + 2 * f; g.fillRect(A[i][0] - q / 2, A[i][1] - q / 2, q, q); } }
    }
    // tirai laser
    if (t < 0.72) { const al = Math.min(1, sc * 9, (1 - sc) * 9 + 0.1); g.beginPath(); const top: [number, number][] = []; for (let i = 0; i < NX; i++) { const x = ((i / (NX - 1)) * 2 - 1) * (sz * 0.95 + 4), q = pr(x, hills(x, sz), sz); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); top.push(pr(x, hills(x, sz) + 5.5, sz)); } const mid = pr(0, 2, sz)[1]; g.strokeStyle = `rgba(80,255,225,${0.3 * al})`; g.lineWidth = 16; g.stroke(); g.strokeStyle = `rgba(235,255,250,${al})`; g.lineWidth = 4; g.stroke(); for (let i = NX - 1; i >= 0; i--) g.lineTo(top[i][0], top[i][1]); b = g.createLinearGradient(0, mid - 190, 0, mid + 60); b.addColorStop(0, 'rgba(80,255,225,0)'); b.addColorStop(1, `rgba(80,255,225,${0.36 * al})`); g.fillStyle = b; g.fill(); }
    // dron pengimbas
    { const [dx, dy] = pr(4 * Math.sin(TAU * t), 8.4 + 0.2 * Math.sin(TAU * 3 * t), 26); g.strokeStyle = '#bff7ee'; g.lineWidth = 4; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(dx, dy); g.lineTo(dx + s * 46, dy - 12); g.stroke(); g.beginPath(); g.ellipse(dx + s * 46, dy - 16, 30 * Math.abs(Math.sin(TAU * 40 * t + 0.6)) + 6, 4, 0, 0, TAU); g.stroke(); } g.fillStyle = '#123a44'; g.beginPath(); g.roundRect(dx - 26, dy - 12, 52, 24, 10); g.fill(); g.stroke(); g.fillStyle = '#50ffe1'; g.beginPath(); g.arc(dx, dy + 5, 6, 0, TAU); g.fill(); if (t < 0.72) { const L = pr(-sz * 0.5, hills(-sz * 0.5, sz), sz), Rr = pr(sz * 0.5, hills(sz * 0.5, sz), sz); b = g.createLinearGradient(0, dy, 0, L[1]); b.addColorStop(0, 'rgba(80,255,225,0.2)'); b.addColorStop(1, 'rgba(80,255,225,0.03)'); g.fillStyle = b; g.beginPath(); g.moveTo(dx, dy + 8); g.lineTo(L[0], L[1]); g.lineTo(Rr[0], Rr[1]); g.fill(); } }
    // anomali
    AN.forEach(([x, z], i) => { const h = hills(x, z), d = (sz - z) / 44, on = Math.min(1, Math.max(0, d * 14)) * (t > 0.86 ? Math.max(0, 1 - (t - 0.86) / 0.12) : 1); if (on <= 0) return; const [px, py] = pr(x, h, z), s = 26 / z, q = [pr(x, h + 1.7 + 0.15 * Math.sin(TAU * 3 * t + i), z)][0]; g.globalAlpha = on; b = g.createRadialGradient(px, py, 0, px, py, 150 * s); b.addColorStop(0, 'rgba(255,70,70,0.75)'); b.addColorStop(1, 'rgba(255,70,70,0)'); g.fillStyle = b; g.fillRect(px - 150 * s, py - 150 * s, 300 * s, 300 * s); g.strokeStyle = '#ff6a5e'; g.lineWidth = 3; g.beginPath(); g.moveTo(px, py); g.lineTo(q[0], q[1]); g.stroke(); const r = 20 * s; g.fillStyle = '#ff4a44'; g.beginPath(); g.moveTo(q[0], q[1] - r * 1.5); g.lineTo(q[0] + r, q[1]); g.lineTo(q[0], q[1] + r * 1.5); g.lineTo(q[0] - r, q[1]); g.fill(); g.fillStyle = '#ffc0b8'; g.beginPath(); g.moveTo(q[0], q[1] - r * 1.5); g.lineTo(q[0], q[1] + r * 1.5); g.lineTo(q[0] - r, q[1]); g.fill();
      const e = 1 - Math.min(1, Math.max(0, d * 5)), B = (58 + 90 * e) * s; g.strokeStyle = '#ffd6d0'; g.lineWidth = 4; for (const [a, c] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { g.beginPath(); g.moveTo(q[0] + a * B, q[1] + c * (B - 22 * s)); g.lineTo(q[0] + a * B, q[1] + c * B); g.lineTo(q[0] + a * (B - 22 * s), q[1] + c * B); g.stroke(); } const u = (t * 4 + i * 0.3) % 1; g.strokeStyle = `rgba(255,106,94,${1 - u})`; g.lineWidth = 4 * (1 - u) + 0.5; g.beginPath(); g.ellipse(px, py, 120 * u * s, 44 * u * s, 0, 0, TAU); g.stroke(); g.globalAlpha = 1; });
    b = g.createRadialGradient(W / 2, 640, 520, W / 2, 640, 1200); b.addColorStop(0, 'rgba(2,4,8,0)'); b.addColorStop(1, 'rgba(2,4,8,0.85)'); g.fillStyle = b; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#05070d'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
