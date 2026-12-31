import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mozek jubin: sotong kurita memegang kad dan syiling. Medan warna dikira setiap frame, dilukis sebagai jubin. */
const S = 20, NX = W / S, NY = H / S, r = mulberry32(23);
const T = Array.from({length: NX * NY}, () => ({v: (r() - 0.5) * 26, a: (r() - 0.5) * 0.24, s: 0.9 + r() * 0.12, dx: (r() - 0.5) * 2.4, dy: (r() - 0.5) * 2.4}));
const BUB = Array.from({length: 16}, (_, i) => ({x: 90 + r() * 1750, p: r(), s: 14 + r() * 30, k: 1 + (i % 2)}));
type Arm = {a: number; l: number; b: number; ph: number; it: number};
const ARMS: Arm[] = [{a: 200, l: 470, b: -70, ph: 0, it: 0}, {a: 168, l: 520, b: 60, ph: 0.2, it: 1}, {a: 135, l: 470, b: 74, ph: 0.45, it: 2}, {a: 108, l: 420, b: 40, ph: 0.62, it: 1}, {a: 74, l: 420, b: -44, ph: 0.8, it: 0}, {a: 47, l: 480, b: -72, ph: 0.3, it: 1}, {a: 14, l: 520, b: -58, ph: 0.1, it: 2}, {a: -20, l: 470, b: 70, ph: 0.55, it: 0}];

export const W118OctopusCards: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    // 1) lukis versi kecil (1 piksel = 1 jubin × 4) sebagai peta warna
    const K = 4, off = document.createElement('canvas'); off.width = NX * K; off.height = NY * K;
    const o = off.getContext('2d', {willReadFrequently: true})!; o.scale((NX * K) / W, (NY * K) / H);
    const bg = o.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#34c3bf'); bg.addColorStop(0.5, '#14879b'); bg.addColorStop(1, '#0b3d63'); o.fillStyle = bg; o.fillRect(0, 0, W, H);
    for (let i = 0; i < 5; i++) { const x = 160 + i * 380 + wave(t, 1, i * 0.2) * 60; o.fillStyle = 'rgba(190,255,236,.17)'; o.beginPath(); o.moveTo(x, -10); o.lineTo(x + 130, -10); o.lineTo(x + 20, H); o.lineTo(x - 260, H); o.fill(); }
    o.fillStyle = '#d9b36a'; o.beginPath(); o.moveTo(0, 1010); for (let x = 0; x <= W; x += 40) o.lineTo(x, 1000 + Math.sin(x / 170) * 22); o.lineTo(W, H); o.lineTo(0, H); o.fill();
    for (let i = 0; i < 9; i++) { const x = [60, 130, 210, 330, 1560, 1650, 1740, 1820, 1890][i], h = 150 + ((i * 67) % 170); o.strokeStyle = i % 2 ? '#e8556d' : '#2f9e62'; o.lineWidth = 26; o.lineCap = 'round'; o.beginPath(); o.moveTo(x, 1020); o.quadraticCurveTo(x + wave(t, 1, i * 0.13) * 30, 1020 - h * 0.5, x + wave(t, 1, i * 0.13 + 0.12) * 54, 1020 - h); o.stroke(); }
    BUB.forEach((b) => { const u = (t * b.k + b.p) % 1; o.strokeStyle = '#d6fff4'; o.lineWidth = 11; o.globalAlpha = Math.sin(Math.PI * u); o.beginPath(); o.arc(b.x + wave(t, 2, b.p) * 20, H - u * H, b.s, 0, TAU); o.stroke(); o.globalAlpha = 1; });
    const cx = 1080, cy = 480 + wave(t, 1) * 20;
    const item = (x: number, y: number, k: number, a: number) => { o.save(); o.translate(x, y); o.rotate(a); if (k === 0) { o.fillStyle = '#0c3357'; o.beginPath(); o.arc(0, 0, 70, 0, TAU); o.fill(); o.fillStyle = '#f7c53d'; o.beginPath(); o.arc(0, 0, 58, 0, TAU); o.fill(); o.strokeStyle = '#b8791b'; o.lineWidth = 12; o.beginPath(); o.arc(0, 0, 36, 0, TAU); o.stroke(); } else { o.fillStyle = '#0c3357'; o.fillRect(-112, -72, 224, 144); o.fillStyle = k === 1 ? '#f4efe2' : '#f0713e'; o.fillRect(-100, -60, 200, 120); o.fillStyle = k === 1 ? '#0f6f86' : '#7a1f3d'; o.fillRect(-100, -34, 200, 30); o.fillStyle = '#f7c53d'; o.fillRect(-80, 14, 44, 28); } o.restore(); };
    const arm = (m: Arm, pass: number) => { const n = 26, P: number[][] = []; let x = cx + Math.cos((m.a * TAU) / 360) * 90, y = cy + 90 + Math.sin((m.a * TAU) / 360) * 40, a = (m.a * TAU) / 360; for (let i = 0; i <= n; i++) { P.push([x, y]); const u = i / n; a += ((m.b * TAU) / 360 / n) * (1.4 - u) * 1.6 + (Math.cos(TAU * (t + m.ph - u * 0.9)) * 0.62) / n * (1 + u * 1.7); x += (Math.cos(a) * m.l) / n; y += (Math.sin(a) * m.l) / n; }
      if (pass === 0) { for (const [w, c] of [[24, '#3a1763'], [0, '#8d45bd']] as [number, string][]) for (let i = 0; i < n; i++) { o.strokeStyle = c; o.lineCap = 'round'; o.lineWidth = 88 * (1 - (i / n) * 0.68) + w; o.beginPath(); o.moveTo(P[i][0], P[i][1]); o.lineTo(P[i + 1][0], P[i + 1][1]); o.stroke(); }
        for (let i = 3; i < n; i += 2) { const d = Math.atan2(P[i][1] - P[i - 1][1], P[i][0] - P[i - 1][0]), q = 25 * (1 - (i / n) * 0.65); o.fillStyle = '#ffb3d1'; o.beginPath(); o.arc(P[i][0] - Math.sin(d) * q, P[i][1] + Math.cos(d) * q, 12 * (1 - (i / n) * 0.4), 0, TAU); o.fill(); } }
      const e = P[n]; if (pass === 1) item(e[0], e[1], m.it, a * 0.25 + wave(t, 1, m.ph) * 0.2); };
    ARMS.forEach((m) => arm(m, 0)); ARMS.forEach((m) => arm(m, 1));
    // kepala
    const hd = (g2: number, c: string) => { o.fillStyle = c; o.beginPath(); o.moveTo(cx - 150 - g2, cy + 110); o.bezierCurveTo(cx - 260 - g2, cy - 60, cx - 210 - g2, cy - 320 - g2, cx, cy - 326 - g2); o.bezierCurveTo(cx + 210 + g2, cy - 320 - g2, cx + 260 + g2, cy - 60, cx + 150 + g2, cy + 110); o.quadraticCurveTo(cx, cy + 180 + g2, cx - 150 - g2, cy + 110); o.fill(); };
    hd(14, '#3a1763'); hd(0, '#a257d4'); o.fillStyle = '#c58cf0'; o.beginPath(); o.ellipse(cx - 78, cy - 214, 62, 78, 0.5, 0, TAU); o.fill(); o.fillStyle = '#7b36aa'; [[90, -230, 26], [140, -150, 20], [40, -274, 18], [120, -80, 16]].forEach((q) => { o.beginPath(); o.arc(cx + q[0], cy + q[1], q[2], 0, TAU); o.fill(); });
    const bl = 1 - 0.9 * Math.max(Math.exp(-(((t - 0.35) / 0.012) ** 2)), Math.exp(-(((t - 0.8) / 0.012) ** 2)));
    [-82, 82].forEach((d) => { o.fillStyle = '#fff6dc'; o.beginPath(); o.ellipse(cx + d, cy - 10, 50, 50 * bl + 2, 0, 0, TAU); o.fill(); o.fillStyle = '#1b0b33'; o.beginPath(); o.ellipse(cx + d + wave(t, 1, 0.2) * 14, cy - 6, 24, 34 * bl, 0, 0, TAU); o.fill(); });
    // 2) baca piksel → jubin
    const D = o.getImageData(0, 0, NX * K, NY * K).data;
    g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#082a3f'; g.fillRect(0, 0, W, H);
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const q = T[j * NX + i]; let R = 0, G = 0, B = 0; for (const [a, b] of [[1, 1], [2, 1], [1, 2], [2, 2]]) { const k = ((j * K + b) * NX * K + i * K + a) * 4; R += D[k]; G += D[k + 1]; B += D[k + 2]; }
      const sh = q.v + 30 * Math.max(0, Math.sin(TAU * (t * 2 - (i + j) / 70 + q.v / 60))) ** 6, f = (v: number) => Math.max(0, Math.min(255, v / 4 + sh)) | 0, z = ((S - 2.6) / 2) * q.s;
      g.save(); g.translate(i * S + S / 2 + q.dx * 0.5, j * S + S / 2 + q.dy * 0.5); g.rotate(q.a * 0.6); g.fillStyle = `rgb(${f(R)},${f(G)},${f(B)})`; g.fillRect(-z, -z, z * 2, z * 2); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(-z, -z, z * 2, 2.4); g.fillRect(-z, -z, 2.4, z * 2); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(-z, z - 2.4, z * 2, 2.4); g.restore();
    }
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
