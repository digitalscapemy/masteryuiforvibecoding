import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Mozek kanvas: setiap petak berwarna ikut imej prosedural (rumah putih, kubah biru, laut), laut berkilau beralun, kincir berputar. */
const fr = (v: number) => ((v % 1) + 1) % 1;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
const S = 17, NX = Math.ceil(W / S) + 1, NY = Math.ceil(H / S) + 1;
const HS = [[1120, 560, 150, 120], [1280, 500, 170, 190], [1460, 440, 170, 250], [1640, 520, 190, 170], [1060, 700, 190, 130], [1260, 690, 200, 140], [1480, 680, 210, 150], [1700, 690, 220, 160], [1380, 360, 110, 120]];
const DM = [[1365, 500, 62], [1545, 440, 70], [1735, 520, 56], [1435, 360, 40]];
const col = (x: number, y: number): [string, number] => { /* warna asas + kod animasi: 1 laut, 2 bendera, 3 langit */
  const ed = 930 - (y - 420) * 0.34 + 26 * Math.sin(y / 46);
  for (const [a, b, r] of DM) if (y < b && y > b - r && Math.hypot(x - a, y - b) < r) return [x < a - r * 0.2 ? '#5f9fe6' : '#2f6fc9', 0];
  for (let i = HS.length - 1; i >= 0; i--) { const [a, b, w, h] = HS[i]; if (x > a && x < a + w && y > b && y < b + h) { const u = (x - a) / w, v = (y - b) / h; if (((u > 0.16 && u < 0.34) || (u > 0.62 && u < 0.8)) && v > 0.3 && v < 0.58) return ['#3b7fd0', 0]; if (u > 0.4 && u < 0.56 && v > 0.62) return ['#2a5fae', 0]; if (v < 0.08) return ['#ffffff', 0]; return [u > 0.82 ? '#cfd8e6' : '#f8f7f1', 0]; } }
  if (x > ed && y > 430) { if (y > 820) { const g = Math.hypot((x - 1330) / 430, (y - 940) / 92); if (g < 1) return [g < 0.72 ? '#a8d873' : '#7fbf5c', 0]; return [y > 1010 ? '#4f9a4f' : '#62ab55', 0]; } const n = Math.sin(x * 0.05) * Math.sin(y * 0.06); return [n > 0.3 ? '#e27aa8' : n < -0.45 ? '#6fae5a' : n > 0 ? '#d9b98c' : '#c9a273', 0]; }
  if (y > 520) return [y > 800 ? '#1f5fa8' : y > 650 ? '#2f7fc4' : '#4f9fd6', 1];
  const s = Math.hypot(x - 420, y - 250); if (s < 92) return ['#ffd35a', 0]; if (s < 122) return ['#ffe9a8', 0]; return [y > 400 ? '#ffe3c4' : y > 250 ? '#cfe8ee' : '#9fd2e8', 3]; };
const T = (() => { const r = mulberry32(33), o: [number, number, string, number, number, number][] = []; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const x = (i + 0.5) * S + (j % 2) * S * 0.5 - S * 0.5, y = (j + 0.5) * S, [c, k] = col(x, y); o.push([x, y, c, k, r(), (r() - 0.5) * 0.22]); } return o; })();

export const P0049AegeanCliff: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#dfe6e4'}}>
      <Cv d={(c) => {
        c.fillStyle = '#e4e2d8'; c.fillRect(0, 0, W, H); const h = S * 0.44;
        for (const [x, y, col0, k, r, a] of T) { c.fillStyle = col0; c.save(); c.translate(x, y); c.rotate(a); c.fillRect(-h, -h, 2 * h, 2 * h); let l = (r - 0.5) * 0.34; if (k === 1) l += 0.42 * Math.max(0, Math.sin(TAU * (2 * t - y / 120 + Math.sin(x / 130) * 0.3))) ** 3 * 1.3 + (Math.abs(x - 420) < 70 + (y - 520) * 0.2 ? 0.35 * Math.max(0, Math.sin(TAU * (3 * t + r))) : 0); if (k === 3) l += 0.3 * pulse(t, fr(x / W + y / 900), 0.06); c.fillStyle = l > 0 ? `rgba(255,255,255,${Math.min(0.85, l)})` : `rgba(10,30,60,${-l})`; c.fillRect(-h, -h, 2 * h, 2 * h); c.fillStyle = 'rgba(255,255,255,0.28)'; c.fillRect(-h, -h, 2 * h, 2); c.fillStyle = 'rgba(20,30,50,0.22)'; c.fillRect(-h, h - 2, 2 * h, 2); c.restore(); }
        const tile = (x: number, y: number, s: number, f: string, a = 0) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#e4e2d8'; c.fillRect(-s * 0.56, -s * 0.56, s * 1.12, s * 1.12); c.fillStyle = f; c.fillRect(-s * 0.45, -s * 0.45, s * 0.9, s * 0.9); c.fillStyle = 'rgba(255,255,255,0.3)'; c.fillRect(-s * 0.45, -s * 0.45, s * 0.9, 2); c.restore(); };
        for (let i = 0; i < 10; i++) for (let j = -3; j <= 3; j++) if (Math.abs(j) < 2.1 + i * 0.16) tile(1180 + j * 17, 560 - 165 + i * 17, 17, j > 1 ? '#cfd8e6' : '#f8f7f1'); for (let i = 0; i < 4; i++) for (let j = -i; j <= i; j++) tile(1180 + j * 17, 378 - 51 + i * 17, 17, '#a8623f');
        for (let b = 0; b < 8; b++) { const a = (b / 8) * TAU + (TAU * t) / 1, ca = Math.cos(a), sa = Math.sin(a); for (let i = 1; i < 8; i++) { tile(1180 + ca * i * 15, 410 + sa * i * 15, 9, '#6b4a38', a); if (i > 2) tile(1180 + ca * i * 15 - sa * 13, 410 + sa * i * 15 + ca * 13, 14, b % 2 ? '#ffffff' : '#ffe9c8', a); } } tile(1180, 410, 20, '#6b4a38');
        for (let i = 0; i < 17; i++) tile(1240, 930 - i * 15, 11, i % 2 ? '#ffffff' : '#f2f2ea'); for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++) tile(1257 + i * 15, 690 + j * 15 + 9 * Math.pow(i / 7, 0.8) * Math.sin(TAU * (2 * t - i / 7)), 14, (i + j) % 2 ? '#e0453a' : '#c9352e'); tile(1420, 952, 20, '#fff', 0.6); for (const d of [-1, 0, 1]) tile(1240 + d * 13, 936, 12, '#173a5c');
      }} />
    </AbsoluteFill>
  );
};
