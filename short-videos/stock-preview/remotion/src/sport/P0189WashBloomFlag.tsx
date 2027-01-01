import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Tompokan warna air berlapis mengembang dari titik, tepi gelap; selepas itu memudar; titik percikan muncul. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
const WB = (() => { const r = mulberry32(44), o: {x: number; y: number; r: number; sy: number; c: number[]; d: number; q: number[]}[] = []; const add = (x: number, y: number, R: number, sy: number, c: number[], d: number) => { for (let k = 0; k < 5; k++) o.push({x: x + (r() - 0.5) * R * 0.3, y: y + (r() - 0.5) * R * 0.2 * sy, r: R * (0.66 + r() * 0.42), sy, c: c.map((v) => v + (r() - 0.5) * 26), d: d + r() * 0.04, q: A(9, () => r())}); }; for (let i = 0; i < 6; i++) add(260 + i * 300, 320 + (i % 2) * 90, 230, 0.5, [150, 204, 232], 0.02 + i * 0.012); for (let i = 0; i < 7; i++) add(120 + i * 290, 640 - (i % 3) * 30, 190, 0.5, [122, 178, 176], 0.07 + i * 0.01); for (let i = 0; i < 8; i++) add(60 + i * 260, 850 + (i % 2) * 40, 250, 0.5, i % 2 ? [122, 186, 96] : [88, 160, 92], 0.12 + i * 0.012); add(1180, 820, 300, 0.22, [188, 224, 120], 0.24); add(700, 880, 110, 0.3, [240, 214, 150], 0.27); add(360, 600, 110, 1, [70, 140, 96], 0.2); add(470, 620, 80, 1, [96, 164, 104], 0.22); add(1660, 590, 120, 1, [76, 146, 104], 0.21); return o; })();

export const P0189WashBloomFlag: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.45), fa = 1 - ss(0.78, 0.97, u), gr = (d: number, w = 0.22) => { const k = cl((u - d) / w); return 1 - (1 - k) ** 3; };
  return (
    <AbsoluteFill style={{background: '#fbf8f0'}}>
      <Cv d={(c) => {
        c.fillStyle = '#fbf8f0'; c.fillRect(0, 0, W, H); const sp = (b: typeof WB[0], k: number) => { c.beginPath(); const n = 64; for (let i = 0; i <= n; i++) { const a = (i / n) * TAU; let m = 1; for (let h = 0; h < 9; h++) m += ((0.15 / (1 + h * 0.5)) * Math.sin(a * (h + 2) + b.q[h] * TAU + 0.5 * k)) * (0.5 + b.q[8 - h]); const R = b.r * k * m; c.lineTo(b.x + Math.cos(a) * R, b.y + Math.sin(a) * R * b.sy); } c.closePath(); };
        for (const b of WB) { const k = gr(b.d); if (k < 0.01) continue; const q = b.c.map((v) => Math.round(v)).join(','); sp(b, k); const g = c.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * k * 1.15); g.addColorStop(0, `rgba(${q},0.16)`); g.addColorStop(0.75, `rgba(${q},0.27)`); g.addColorStop(1, `rgba(${q},0.4)`); c.globalAlpha = fa; c.fillStyle = g; c.fill(); c.strokeStyle = `rgba(${b.c.map((v) => Math.round(v * 0.75)).join(',')},0.26)`; c.lineWidth = 2; c.stroke(); } c.globalAlpha = 1;
        const kp = gr(0.34, 0.1), kf = gr(0.4, 0.2); c.globalAlpha = fa; c.strokeStyle = 'rgba(90,76,70,0.8)'; c.lineWidth = 7; c.lineCap = 'round'; if (kp > 0) { c.beginPath(); c.moveTo(1240, 816); c.lineTo(1240, 816 - 430 * kp); c.stroke(); } if (kf > 0) for (let l = 0; l < 5; l++) { const r = mulberry32(l + 3), w = (250 - l * 16) * kf; c.fillStyle = `rgba(${216 + l * 6},${72 + l * 14},${58 + l * 10},0.27)`; c.beginPath(); c.moveTo(1243, 390 + l * 4); for (let i = 1; i <= 10; i++) c.lineTo(1243 + (w * i) / 10, 390 + l * 4 + i * 7 + (r() - 0.5) * 9 + i * 1.2 * Math.sin(TAU * (2 * t - i * 0.1))); for (let i = 10; i >= 0; i--) c.lineTo(1243 + (w * i) / 10, 556 - l * 4 - i * 9 + (r() - 0.5) * 9 + i * 1.2 * Math.sin(TAU * (2 * t - i * 0.1))); c.fill(); }
        const ks = gr(0.3, 0.14); if (ks > 0) { c.fillStyle = 'rgba(96,110,130,0.3)'; c.beginPath(); c.ellipse(1086, 812, 24 * ks, 7 * ks, 0, 0, TAU); c.fill(); c.fillStyle = '#fffef9'; c.strokeStyle = 'rgba(96,120,140,0.75)'; c.lineWidth = 3; c.beginPath(); c.arc(1080, 792, 22 * ks, 0, TAU); c.fill(); c.stroke(); } for (let i = 0; i < 70; i++) { const r = mulberry32(i + 200), k = gr(0.12 + r() * 0.45, 0.05), x = r() * W, y = r() * H; if (k <= 0) continue; c.fillStyle = `rgba(${[[88, 160, 92], [120, 190, 226], [224, 96, 76], [188, 224, 120]][i % 4].join(',')},${0.2 + r() * 0.3})`; c.beginPath(); c.arc(x, y, (2 + r() * r() * 15) * k, 0, TAU); c.fill(); } c.globalAlpha = 1;
        for (let i = 0; i < 1500; i++) { c.fillStyle = i % 2 ? 'rgba(120,100,70,0.055)' : 'rgba(255,255,255,0.5)'; c.fillRect((i * 1237.7) % W, (i * 761.3) % H, 3 + (i % 5) * 2, 2); }
      }} />
    </AbsoluteFill>
  );
};
