import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0246WildRamps: React.FC = () => {
  const t = useT();
  const D = useMemo(() => { const r = mulberry32(64), o: number[][] = []; for (let i = 0; i < 5200; i++) { const y = r() * 700, x = r() * 1960 - 20; o.push([0, x, y, r(), r(), r()]); } for (let i = 0; i < 2600; i++) { const y = 560 + Math.pow(r(), 1.1) * 540, x = r() * 1960 - 20; o.push([1, x, y, r(), r(), r()]); } return o; }, []);
  const C = useMemo(() => { const r = mulberry32(6), o: number[][] = []; for (let j = 0; j < 6; j++) for (let i = 0; i < 17 - j * 1.6; i++) o.push([i * (118 + j * 16) + r() * 50 - 20, 700 + j * 74 + r() * 24, 0.42 + j * 0.15, r(), r()]); return o; }, []);
  const tr = [[90, 46], [330, 30], [520, 58], [800, 26], [1010, 40], [1290, 28], [1480, 64], [1760, 38]];
  const draw = (g: CanvasRenderingContext2D) => {
    g.fillStyle = '#c5dba0'; g.fillRect(0, 0, W, H); g.lineCap = 'round';
    const cx = (x: number, y: number) => { const b = (x + y * 0.5) / 520; return 0.5 + 0.5 * Math.sin(TAU * (b - t)) * Math.sin(b * 2.1 + 1); };
    for (const [k, x, y, a, b, c] of D) { if (k) continue; const s = cx(x, y), sw = wave(t, 1, a) * 5; g.strokeStyle = y < 420 ? mix(['#a9d15c', '#c6e27a', '#86bd58', '#e9f2a8', '#cfe9c9'][Math.floor(b * 5)], '#fffbd0', s * 0.5) : mix(['#9fbf78', '#b9cf8c', '#8fae86', '#cbd7a0', '#a9b98e'][Math.floor(b * 5)], '#fff6c0', s * 0.35); g.globalAlpha = 0.62; g.lineWidth = 9 + c * 9; g.beginPath(); g.moveTo(x + sw, y); g.lineTo(x + sw + 16 + a * 12, y - 6 + c * 14); g.stroke(); }
    g.globalAlpha = 1; for (const [x, w] of tr) { const r = mulberry32(x); for (let i = 0; i < 190; i++) { const y = r() * 790, u = r(); g.strokeStyle = mix(['#8b8478', '#a79d8c', '#6b665f', '#beb39e', '#7d8a86'][Math.floor(r() * 5)], u > 0.62 ? '#fff0c4' : '#4a4650', u > 0.62 ? 0.3 + cx(x, y) * 0.4 : 0.35 * (1 - u)); g.lineWidth = 7 + r() * 6; const X = x + (u - 0.5) * w + Math.sin(y / 160 + x) * 8; g.beginPath(); g.moveTo(X, y); g.lineTo(X + r() * 5 - 2, y + 22 + r() * 22); g.stroke(); } }
    for (const [k, x, y, a, b, c] of D) { if (!k) continue; g.strokeStyle = mix(['#7a5c3e', '#96754c', '#5d6b3a', '#a98d5a', '#6b8a46'][Math.floor(b * 5)], '#ffe9a0', cx(x, y) * 0.35); g.globalAlpha = 0.8; g.lineWidth = 8 + c * 9; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 18 + a * 20, y + c * 8 - 4); g.stroke(); } g.globalAlpha = 1;
    for (const [x, y, s, a, b] of C) { if (b > 0.8) { for (let i = 0; i < 6; i++) { const an = i * 1.05 + a; g.strokeStyle = ['#8a5fc9', '#a884e0', '#6b45aa'][i % 3]; g.lineWidth = 15 * s; g.beginPath(); g.moveTo(x, y - 50 * s); g.lineTo(x + Math.cos(an) * 15 * s, y - 50 * s + Math.sin(an) * 13 * s); g.stroke(); } g.fillStyle = '#ffd84a'; g.beginPath(); g.arc(x, y - 50 * s, 5 * s, 0, TAU); g.fill(); continue; }
      for (let l = 0; l < 3; l++) { const an = (l - 1) * (0.42 + 0.14 * wave(t, 1, a)) + (a - 0.5) * 0.3 + wave(t, 1, x / 900) * 0.07, L = (150 + b * 46) * s; for (let q = 0; q < 15; q++) { const u = q / 14, sd = ((q * 7) % 5) / 4 - 0.5, w = Math.sin(Math.min(1, 0.05 + u) * Math.PI) ** 0.8 * 46 * s, px0 = x + Math.sin(an * (0.7 + u * 0.6)) * L * u + sd * w, py = y - Math.cos(an * (0.7 + u * 0.6)) * L * u; g.strokeStyle = u < 0.18 ? '#b8487a' : mix(['#3f8f3c', '#5fb04a', '#2f7a42', '#86ca58'][(q + l) % 4], '#f4ffa8', Math.max(0, cx(px0, py) * 0.6 - 0.05 + sd * 0.3)); g.lineWidth = (u < 0.18 ? 9 : 19) * s; g.beginPath(); g.moveTo(px0, py); g.lineTo(px0 + Math.sin(an) * 24 * s, py - Math.cos(an) * 26 * s); g.stroke(); } } }
    for (let i = 0; i < 5; i++) { const x = 160 + i * 400 + wave(t, 1, i * 0.2) * 70, al = 0.1 + 0.08 * wave(t, 1, i * 0.37), q = g.createLinearGradient(x, 0, x - 260, 900); q.addColorStop(0, `rgba(255,250,190,${al + 0.1})`); q.addColorStop(1, 'rgba(255,250,190,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(x, -20); g.lineTo(x + 130, -20); g.lineTo(x - 110, 940); g.lineTo(x - 380, 940); g.fill(); }
  };
  return <Cv draw={draw} />;
};
