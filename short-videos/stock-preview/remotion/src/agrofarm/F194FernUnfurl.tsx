import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pucuk paku: tangkai berkelengkungan logaritma terurai jadi pelepah, kemudian menggulung balik. */
type F = {x: number; y: number; L: number; w: number; d: number; p: number; z: number; lean: number};
const FR: F[] = [{x: 250, y: 1010, L: 560, w: 15, d: 1, p: 0.55, z: 0, lean: 0.02}, {x: 1130, y: 980, L: 520, w: 14, d: -1, p: 0.3, z: 0, lean: 0.05}, {x: 1500, y: 1000, L: 440, w: 12, d: 1, p: 0.75, z: 0, lean: -0.06}, {x: 330, y: 1130, L: 900, w: 30, d: 1, p: 0.08, z: 1, lean: -0.08}, {x: 960, y: 1150, L: 760, w: 26, d: -1, p: 0.88, z: 1, lean: 0.02}, {x: 640, y: 1160, L: 520, w: 22, d: 1, p: 0.5, z: 1, lean: 0.1}];
const spores = (() => { const r = mulberry32(14); return Array.from({length: 70}, () => ({x: r() * W, y: r(), r: 1.4 + r() * 4, p: r()})); })();
const TREE = (() => { const r = mulberry32(8); return Array.from({length: 17}, (_, i) => ({x: i * 122 + (r() - 0.5) * 80, w: 26 + r() * 60, z: i % 3, l: (r() - 0.5) * 50})); })();
const DAB = (() => { const r = mulberry32(38); return Array.from({length: 620}, () => ({x: r() * W, y: r(), s: 8 + r() * 26, a: -0.5 + r(), c: Math.floor(r() * 4)})); })();

export const F194FernUnfurl: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    const bg = g.createLinearGradient(0, 0, W * 0.4, H); bg.addColorStop(0, '#e9eccb'); bg.addColorStop(0.5, '#c3d1a6'); bg.addColorStop(1, '#7f9a6c'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (let z = 0; z < 3; z++) { for (const q of TREE) if (q.z === z) { g.fillStyle = ['rgba(150,172,132,.5)', 'rgba(116,146,108,.5)', 'rgba(82,116,86,.48)'][z]; g.beginPath(); g.moveTo(q.x - q.w * 0.4, -10); g.quadraticCurveTo(q.x + q.l * 0.4, 500, q.x + q.l - q.w * 0.7, 950); g.lineTo(q.x + q.l + q.w * 0.7, 950); g.quadraticCurveTo(q.x + q.w * 0.6 + q.l * 0.4, 500, q.x + q.w * 0.4, -10); g.fill(); }
      const my = 560 + z * 120, m = g.createLinearGradient(0, my - 210, 0, my + 190), sh = wave(t, 1, z * 0.3) * 60; m.addColorStop(0, 'rgba(238,242,214,0)'); m.addColorStop(0.5, `rgba(238,242,214,${0.72 - z * 0.12})`); m.addColorStop(1, 'rgba(238,242,214,0)'); g.fillStyle = m; g.beginPath(); g.moveTo(-20, my + 200); for (let x = -20; x <= W + 20; x += 40) g.lineTo(x, my - 170 + 44 * Math.sin((x + sh) / 210 + z * 2)); g.lineTo(W + 20, my + 200); g.fill(); }
    const ray = g.createLinearGradient(1500, 0, 900, H); ray.addColorStop(0, `rgba(255,252,214,${0.3 + 0.1 * wave(t, 1)})`); ray.addColorStop(1, 'rgba(255,252,214,0)'); g.fillStyle = ray; g.beginPath(); g.moveTo(1380, -10); g.lineTo(1840, -10); g.lineTo(1340, H); g.lineTo(560, H); g.fill();
    const ground = (y: number, c: string[], h: number, k: number) => { g.fillStyle = c[0]; g.beginPath(); g.moveTo(-10, H + 10); for (let x = -10; x <= W + 10; x += 30) g.lineTo(x, y + 26 * Math.sin(x / 230 + k) + 10 * Math.sin(x / 71 + k)); g.lineTo(W + 10, H + 10); g.fill(); for (const q of DAB) { const Y = y + 20 + q.y * h + 26 * Math.sin(q.x / 230 + k); g.fillStyle = c[1 + (q.c % (c.length - 1))]; g.globalAlpha = 0.5; g.beginPath(); g.ellipse(q.x, Y, q.s, q.s * 0.3, q.a * 0.6, 0, TAU); g.fill(); } g.globalAlpha = 1; };
    const fern = (f: F) => {
      const u = 0.5 + 0.5 * Math.cos(TAU * (t + f.p)), c = 1 - u * u * (3 - 2 * u), N = 130, P: number[][] = []; let x = f.x, y = f.y, a = -Math.PI / 2 + f.lean + wave(t, 1, f.p) * 0.03; const Lz = f.L * (0.74 + 0.26 * (1 - c));
      for (let i = 0; i <= N; i++) { const s = i / N; P.push([x, y, a, s]); const k = 0.25 + c * (0.35 + 1 * 24 * Math.pow(Math.max(0, s - 0.3 * (1 - c * 0.5)), 1.35) * 1.0) + (1 - c) * 1.5 * s; a += (f.d * k * 1.35) / N * (1 + 1.2 * c * s); x += (Math.cos(a) * Lz) / N * (1 - 0.35 * c * s); y += (Math.sin(a) * Lz) / N * (1 - 0.35 * c * s); }
      const far = f.z === 0, dk = far ? '#5d7f56' : '#23482c', md = far ? '#7f9f68' : '#4b8038', lt = far ? '#a9c184' : '#9cc65a', w = (s: number) => f.w * (1 - s * 0.82);
      // anak daun
      for (let i = 14; i < N - 1; i += 4) { const [X, Y, A, s] = P[i], open = Math.max(0, Math.min(1, (1 - c) * 1.9 - s * 0.85)), l = f.L * 0.27 * Math.pow(Math.sin(Math.PI * Math.min(1, s * 0.86 + 0.13)), 0.8) * (0.16 + 0.84 * open); if (l < 3) continue; for (const d of [-1, 1]) { const B = A + d * (0.5 + 0.8 * open) + 0.05 * wave(t, 2, s + f.p); g.save(); g.translate(X, Y); g.rotate(B); g.fillStyle = d * f.d > 0 ? md : dk; g.beginPath(); g.moveTo(0, -l * 0.06); const M = 6; for (let m = 0; m < M; m++) { const q0 = m / M, q1 = (m + 1) / M, h = l * 0.15 * (1 - q0 * 0.8); g.quadraticCurveTo(l * (q0 + 0.03), -h * 1.3, l * (q1 - 0.02), -h); g.lineTo(l * q1, -h * 0.5); } g.lineTo(l * 1.05, 0); for (let m = M - 1; m >= 0; m--) { const q0 = m / M, q1 = (m + 1) / M, h = l * 0.15 * (1 - q0 * 0.8); g.lineTo(l * (q1 - 0.02), h); g.quadraticCurveTo(l * (q0 + 0.03), h * 1.3, l * q0, h * 0.5); } g.closePath(); g.fill(); g.strokeStyle = lt; g.lineWidth = Math.max(0.8, l * 0.014); g.beginPath(); g.moveTo(0, 0); g.lineTo(l, 0); g.stroke(); g.restore(); } }
      // tangkai berlapis: gelap, tengah, kilau
      for (const [k, col, o] of [[2.3, dk, 0], [1.75, md, 0], [0.5, lt, -0.5]] as const) for (let i = 1; i <= N; i++) { const [X, Y, A, s] = P[i], [X0, Y0] = P[i - 1], q = o * w(s) * f.d; g.strokeStyle = col; g.lineWidth = Math.max(1, w(s) * k); g.beginPath(); g.moveTo(X0 - Math.sin(A) * q, Y0 + Math.cos(A) * q); g.lineTo(X - Math.sin(A) * q, Y + Math.cos(A) * q); g.stroke(); }
      if (!far) { g.strokeStyle = 'rgba(190,140,84,.8)'; g.lineWidth = 2; for (let i = 6; i < N; i += 2) { const [X, Y, A, s] = P[i], q = w(s) * 1.1, e = (i % 4 ? 1 : -1); g.beginPath(); g.moveTo(X - Math.sin(A) * q * e, Y + Math.cos(A) * q * e); g.lineTo(X - Math.sin(A) * (q + 10) * e + Math.cos(A) * 7, Y + Math.cos(A) * (q + 10) * e + Math.sin(A) * 7); g.stroke(); } }
    };
    ground(880, ['#86a06a', '#a2b87c', '#6f8c5c', '#b7c98e'], 120, 1); FR.filter((f) => !f.z).forEach(fern); const v = g.createLinearGradient(0, 640, 0, 1000); v.addColorStop(0, 'rgba(226,234,200,0)'); v.addColorStop(1, 'rgba(226,234,200,.55)'); g.fillStyle = v; g.fillRect(0, 640, W, 440);
    FR.filter((f) => f.z).forEach(fern); ground(1000, ['#3c5a34', '#557a3f', '#2c4629', '#6f9449'], 90, 3);
    for (const s of spores) { const y = (s.y - t + 1) % 1; g.globalAlpha = Math.sin(Math.PI * y) * 0.75; g.fillStyle = '#fffbe0'; g.beginPath(); g.arc(s.x + wave(t, 1, s.p) * 44, y * H, s.r, 0, TAU); g.fill(); } g.globalAlpha = 1;
  });
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
