import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = useRef<HTMLCanvasElement>(null), d = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); draw(c, t);
  });
  return <canvas ref={ref} width={W * d} height={H * d} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

const S0 = 22, CX = 960;
const reg = (x: number, y: number): string => {
  const d = Math.hypot(x - CX, y - 176); if (d < 36 || (d < 92 && Math.cos(Math.atan2(y - 176, x - CX) * 8) > 0.45 + (d / 92) * 0.45)) return 's';
  if (y > 905) return Math.abs(x - CX) < 90 - (y - 905) * 0.25 && y < 990 ? 'p' : 'f'; if (y > 850 && Math.abs(x - CX) < 36) return 'k';
  for (const [a, b, p, q] of [[232, 430, 12, 168], [384, 640, 70, 268], [580, 860, 120, 380]]) { if (y < a || y > b) continue; const w = p + (q - p) * ((y - a) / (b - a)); if (Math.abs(x - CX) < w) { for (const [bx, by, c] of [[-50, 380, 'r'], [60, 400, 'b'], [-140, 590, 'b'], [0, 530, 'r'], [140, 590, 'r'], [-240, 800, 'r'], [-70, 740, 'b'], [110, 760, 'r'], [250, 815, 'b']] as [number, number, string][]) if (Math.hypot(x - CX - bx, y - by) < 27) return c; if (y > b - 30) return 'e'; return 't'; } }
  return 'g';
};
const C: Record<string, string[]> = {s: ['#fff3b0', '#ffe27a', '#fff9dc'], p: ['#a33327', '#c24a32', '#862319'], f: ['#8b6a3a', '#a07c44', '#6f5430', '#b9925a'], k: ['#7b4a2a', '#5f371f'], r: ['#d8322e', '#f0564a', '#b3211f'], b: ['#2f6fd0', '#5a98ee', '#1f4f9e'], e: ['#8fd08a', '#b8e6a0', '#6bbf7a'], t: ['#12703f', '#1c8a50', '#0d5a36', '#2aa05c', '#187a5a'], g: ['#c9962f', '#dcae45', '#b07d22', '#e9c56a', '#a8741f', '#d3a23a']};
const TL = (() => { const r = mulberry32(19), o: {x: number; y: number; a: number; c: string; k: number; q: string; w: number}[] = []; for (let j = -1; j * S0 < H + 30; j++) for (let i = -1; i * S0 < W + 30; i++) { const x = (i + 0.5) * S0 + (j % 2) * 7, y = (j + 0.5) * S0, q = reg(x, y), L = C[q], d = Math.hypot(x - CX, y - 176); const c = q === 'g' && Math.floor(d / 88) % 4 === 3 ? '#8a5a1c' : L[Math.floor(r() * L.length)]; o.push({x: x + (r() - 0.5) * 2.4, y: y + (r() - 0.5) * 2.4, a: (r() - 0.5) * 0.2, c, k: r(), q, w: S0 - 3.4 - r() * 1.6}); } return o; })();
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = '#3a2812'; c.fillRect(0, 0, W, H);
  for (const q of TL) { const d = Math.hypot(q.x - CX, q.y - 176), rip = pulse(t, mod(d / 1500 + q.k * 0.05), 0.045) + pulse(t, mod(d / 1500 + q.k * 0.05 + 0.5), 0.045), gl = 0.5 + 0.5 * wave(t, 2 + Math.floor(q.k * 3), q.k * 7), met = q.q === 'g' || q.q === 's'; const k = cl(rip * (met ? 0.75 : 0.5) + gl * (met ? 0.2 : 0.12)); c.fillStyle = mix(mix(q.c, '#1a0f04', 0.16 * (1 - gl)), q.q === 't' ? '#8ff0b0' : '#fff6cf', k); const s = q.w / 2; c.save(); c.translate(q.x, q.y); c.rotate(q.a); c.fillRect(-s, -s, q.w, q.w); c.fillStyle = `rgba(255,255,255,${0.14 + 0.3 * k})`; c.fillRect(-s, -s, q.w, 2.4); c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(-s, s - 2.6, q.w, 2.6); c.restore(); }
  const v = c.createRadialGradient(CX, 480, 300, CX, 540, 1180); v.addColorStop(0, 'rgba(40,20,0,0)'); v.addColorStop(1, 'rgba(30,14,0,.62)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
};
export const X0020TileTree: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#3a2812'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
