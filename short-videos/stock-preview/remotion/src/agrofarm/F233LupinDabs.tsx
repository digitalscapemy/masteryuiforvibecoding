import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Lukisan impresionis: ladang lupin di tepi tasik; setiap calitan berus kekal, hanya beralun ditiup angin. */
type D = {x: number; y: number; w: number; h: number; a: number; c: string; m: number; p: number};
const col = (r: () => number, p: string[]) => p[Math.floor(r() * p.length)];
const SKY = (() => { const r = mulberry32(1), o: D[] = []; for (let i = 0; i < 1500; i++) { const y = r() ** 1.1 * 420, k = y / 420, cl = Math.sin(r() * 0.4 + y / 46) > 0.72; o.push({x: r() * (W + 80) - 40, y, w: 60 + r() * 80, h: 11 + r() * 12, a: (r() - 0.5) * 0.35 + Math.sin(y / 60) * 0.12, c: cl ? col(r, ['#fff3dc', '#ffdcc4', '#f7c8c0', '#ffe9c8']) : k < 0.4 ? col(r, ['#5b9ccf', '#6cabd6', '#4f8cc4', '#8abde0']) : k < 0.75 ? col(r, ['#8fc4de', '#a9d3e2', '#c7e0e0', '#f3d9c4']) : col(r, ['#fbe3c2', '#f8cfae', '#d9e4dc', '#f6bfa8']), m: 9, p: r()}); } return o; })();
const MT = (() => { const r = mulberry32(2), o: D[] = []; const f = (x: number) => 330 - Math.max(0, Math.sin(x / 330 + 0.4) * 120 + Math.sin(x / 120) * 34 + 30); for (let i = 0; i < 1500; i++) { const x = r() * (W + 60) - 30, t0 = f(x), y = t0 + r() * (440 - t0), sn = y - t0 < 46 && t0 < 250; o.push({x, y, w: 26 + r() * 32, h: 10 + r() * 8, a: 0.7 * (r() > 0.5 ? 1 : -1) + r() * 0.3, c: sn ? col(r, ['#fff8ee', '#e6ecf4', '#c9d6ea']) : y > 390 ? col(r, ['#4f7f78', '#5f9280', '#3f6a70']) : col(r, ['#6f7fb8', '#8794c6', '#5c6ca8', '#a79ac4']), m: 0, p: r()}); } return o.sort((a, b) => a.y - b.y); })();
const LK = (() => { const r = mulberry32(3), o: D[] = []; for (let i = 0; i < 800; i++) { const y = 430 + r() * 86; o.push({x: r() * (W + 80) - 40, y, w: 50 + r() * 70, h: 6 + r() * 6, a: (r() - 0.5) * 0.06, c: col(r, ['#5fb0b8', '#7cc6c4', '#3f8fa4', '#b8dcd0', '#f3d2bc', '#8794c6']), m: 16, p: r()}); } return o; })();
/** Lupin: spira terdiri daripada calitan bertingkat, makin besar ke depan. */
const LUP = (() => { const r = mulberry32(4), o: {x: number; y: number; s: number; h: number; pal: string[]; p: number; j: number[]}[] = []; const P = [['#5b3fa0', '#7a5cc4', '#9d84dc', '#3f2c80'], ['#c94f9a', '#e67fb8', '#f6b4d2', '#9a2f78'], ['#4a63c0', '#7d93e0', '#b0bff2', '#33459a'], ['#f2d6e6', '#ffffff', '#e6b4d4', '#c08ac0'], ['#8a4fb8', '#b07ad8', '#d8b0ee', '#5e2f8c']]; for (let i = 0; i < 560; i++) { const k = (i + r()) / 560, d = k ** 1.7, y = 520 + d * 640; const s = 0.13 + d * 1.0, x = r() * (W + 200) - 100, z = Math.sin(x / 300 + y / 90); o.push({x, y, s, h: 230 + r() * 90, pal: P[Math.floor(Math.max(0, Math.min(4.99, (z + 1) * 2 + r() * 2 - 0.6)))], p: r(), j: Array.from({length: 40}, () => r())}); } return o.sort((a, b) => a.y - b.y); })();

export const F233LupinDabs: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#7fb0c8'; g.fillRect(0, 0, W, H); g.lineCap = 'round';
    const dab = (x: number, y: number, w: number, h: number, a: number, c: string, hi = true) => { const ca = Math.cos(a) * w / 2, sa = Math.sin(a) * w / 2; g.strokeStyle = c; g.lineWidth = h; g.beginPath(); g.moveTo(x - ca, y - sa); g.lineTo(x + ca, y + sa); g.stroke(); if (hi && h > 6) { const nx = -Math.sin(a) * h * 0.26, ny = Math.cos(a) * h * 0.26; g.strokeStyle = 'rgba(255,255,255,0.2)'; g.lineWidth = h * 0.13; g.beginPath(); g.moveTo(x - ca * 0.9 - nx, y - sa * 0.9 - ny); g.lineTo(x + ca * 0.8 - nx, y + sa * 0.8 - ny); g.stroke(); g.strokeStyle = 'rgba(30,20,60,0.14)'; g.beginPath(); g.moveTo(x - ca * 0.8 + nx, y - sa * 0.8 + ny); g.lineTo(x + ca * 0.9 + nx, y + sa * 0.9 + ny); g.stroke(); } };
    for (const d of SKY) dab(d.x + Math.sin(TAU * (t + d.y / 500 + d.p * 0.2)) * d.m, d.y, d.w, d.h, d.a, d.c);
    dab(1330, 210, 30, 74, 0, '#fff0c0'); dab(1330, 210, 16, 50, 0, '#fffbe6', false);
    for (const d of MT) dab(d.x, d.y, d.w, d.h, d.a, d.c);
    g.fillStyle = '#4f9aa8'; g.fillRect(0, 430, W, 90); for (const d of LK) dab(d.x + Math.sin(TAU * (t * 2 + d.p)) * d.m, d.y, d.w * (0.8 + 0.2 * Math.sin(TAU * (t * 2 + d.p * 3))), d.h, d.a, d.c);
    g.fillStyle = '#3f6a3c'; g.fillRect(0, 514, W, H); { const r = mulberry32(9); for (let i = 0; i < 1500; i++) { const k = i / 1500, y = 514 + k ** 1.4 * 600, s = 0.3 + k * 1.2; dab(r() * W, y, 44 * s, 11 * s, -1.2 + r() * 0.8, col(r, ['#4c7a3e', '#6b9a4a', '#355c38', '#8fb058', '#2b4a3a']), k > 0.3); } }
    for (const q of LUP) {
      const wind = Math.sin(TAU * (q.x / 900 + q.y / 1400 - t * 2)) * 0.5 + Math.sin(TAU * (q.x / 400 - t * 3 + q.p * 0.2)) * 0.22, H0 = q.h * q.s, n = Math.max(5, Math.round(7 + q.s * 13));
      const px = (u: number) => q.x + (wind * 40 + (q.p - 0.5) * 24) * q.s * u * u, py = (u: number) => q.y - H0 * u;
      g.strokeStyle = '#48703c'; g.lineWidth = 6 * q.s; g.beginPath(); g.moveTo(q.x, q.y + 20 * q.s); g.quadraticCurveTo(px(0.4), py(0.4), px(0.95), py(0.95)); g.stroke();
      if (q.s > 0.3) for (let i = 0; i < 6; i++) { const a = -Math.PI * (0.06 + i * 0.176) + wind * 0.16; dab(q.x + Math.cos(a) * 34 * q.s, q.y - 24 * q.s + Math.sin(a) * 24 * q.s, 58 * q.s, 13 * q.s, a, ['#6fa050', '#8dbb62', '#4f8248'][i % 3]); }
      for (let i = 0; i < n; i++) { const u = 0.3 + 0.7 * i / (n - 1), w = 25 * q.s * (1 - (u - 0.3) * 1.12), x = px(u), y = py(u), a = -0.5; for (const e of [-1, 1, 0]) dab(x + e * w * 0.72, y + (e ? 5 * q.s : 0), w * 1.25 + 2 * q.s, 12.5 * q.s * (1.15 - u * 0.55), e ? e * -a + (q.j[(i * 3 + e + 1) % 40] - 0.5) * 0.5 : 0.1, q.pal[Math.floor(q.j[(i * 5 + e * 2 + 9) % 40] * 3.99)]); }
    }
    g.fillStyle = 'rgba(255,214,160,0.07)'; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#7fb0c8'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
