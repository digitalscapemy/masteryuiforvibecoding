import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = useRef<HTMLCanvasElement>(null), d = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); draw(c, t);
  });
  return <canvas ref={ref} width={W * d} height={H * d} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

const CX = 960;
const ST = rg(44, 1500, (r) => { const l = Math.floor(r() ** 0.8 * 16), a = r() * TAU, L = (50 + l * 24) * (0.72 + r() * 0.34); return {y0: 200 + l * 42, x: Math.cos(a) * L, z: Math.sin(a), L, dr: 16 + L * 0.17 + r() * 30, h: r(), k: r(), l}; }).sort((a, b) => a.z - b.z);
const HUE = (h: number) => { const C = ['#3de0ff', '#7a6bff', '#ff5fd2', '#ff9d5c', '#7dffa8', '#3de0ff'], p = mod(h) * 5, i = Math.floor(p); return mix(C[i], C[i + 1], p - i); };
const draw = (c: CanvasRenderingContext2D, t: number) => {
  let g = c.createRadialGradient(CX, 560, 0, CX, 560, 1050); g.addColorStop(0, '#2b1a55'); g.addColorStop(0.5, '#120d2e'); g.addColorStop(1, '#06050f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#0a0818'; c.fillRect(0, 960, W, 120); c.save(); c.translate(CX, 985); c.scale(1, 0.12); g = c.createRadialGradient(0, 0, 0, 0, 0, 640); g.addColorStop(0, HUE(t) + 'aa'); g.addColorStop(1, '#00000000'); c.fillStyle = g; c.fillRect(-640, -640, 1280, 1280); c.restore();
  c.fillStyle = '#1c1836'; c.beginPath(); c.moveTo(CX - 60, 900); c.lineTo(CX + 60, 900); c.lineTo(CX + 84, 990); c.lineTo(CX - 84, 990); c.fill(); c.fillStyle = HUE(t); c.fillRect(CX - 66, 930, 132, 6);
  for (const s of ST) {
    const sw = 5 * wave(t, 1, s.k) + 3 * wave(t, 2, s.h), x = CX + s.x + sw, y = s.y0 + s.dr + s.z * 20, hue = s.h * 0.14 + s.l * 0.035 - t, col = HUE(hue), f = 0.5 + 0.5 * s.z, tw = 0.45 + 0.55 * (0.5 + 0.5 * wave(t, 3 + Math.floor(s.k * 4), s.h));
    c.strokeStyle = mix('#1d2a55', col, 0.18 + 0.22 * f); c.lineWidth = 1; c.beginPath(); c.moveTo(CX, s.y0 - 10); c.quadraticCurveTo(CX + s.x * 0.62, s.y0 - 26, x, y); c.stroke();
    const R = 2.3 + f * 2; c.fillStyle = col + '30'; c.beginPath(); c.arc(x, y, R * 3.4, 0, TAU); c.fill(); c.fillStyle = mix(col, '#ffffff', 0.55 * tw); c.globalAlpha = 0.35 + 0.65 * tw; c.beginPath(); c.arc(x, y, R * (0.7 + 0.5 * tw), 0, TAU); c.fill(); c.globalAlpha = 1;
  }
  for (let i = 0; i < 60; i++) { const u = i / 60, a = u * TAU * 4 + TAU * t, R = 24 + u * 330, z = Math.sin(a); if (z < -0.1) continue; const x = CX + Math.cos(a) * R, y = 250 + u * 600 + z * 24, col = HUE(u - t * 2); c.fillStyle = col + '40'; c.beginPath(); c.arc(x, y, 15, 0, TAU); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x, y, 4, 0, TAU); c.fill(); }
  g = c.createRadialGradient(CX, 158, 0, CX, 158, 170); g.addColorStop(0, '#ffffffee'); g.addColorStop(0.18, HUE(t * 2) + '99'); g.addColorStop(1, '#00000000'); c.fillStyle = g; c.fillRect(CX - 170, -12, 340, 340);
  for (let i = 0; i < 40; i++) { const a = (i / 40) * TAU, L = 34 + 26 * Math.abs(Math.sin(i * 2.7)) + 8 * wave(t, 2, i * 0.17), col = HUE(i / 40 + t); c.strokeStyle = col; c.lineWidth = 1.6; c.beginPath(); c.moveTo(CX, 158); c.lineTo(CX + Math.cos(a) * L, 158 + Math.sin(a) * L); c.stroke(); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(CX + Math.cos(a) * L, 158 + Math.sin(a) * L, 2.4, 0, TAU); c.fill(); }
};
export const X0035FiberOpticTree: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#06050f'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
