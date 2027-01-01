import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = useRef<HTMLCanvasElement>(null), d = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); draw(c, t);
  });
  return <canvas ref={ref} width={W * d} height={H * d} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

const CX = 660, CY = 560, R = 250;
type S = {x0: number; y0: number; x1: number; y1: number; c: string};
const ST: S[] = (() => { const o: S[] = [], r = mulberry32(6); const add = (x0: number, y0: number, x1: number, y1: number, c: string) => o.push({x0, y0, x1, y1, c});
  for (let i = 0; i < 9; i++) add(CX - 36 + i * 9, CY - R - 46, CX - 36 + i * 9, CY - R + 4, '#d9a93f');
  const n = 90; for (let i = 0; i < n; i++) { const v = -1 + (2 * (i + 0.5)) / n, h = Math.sqrt(1 - v * v) * R, y = CY + v * R, b = Math.abs(v) < 0.24 ? 1 : Math.abs(v) < 0.3 ? 2 : Math.abs(v) > 0.56 && Math.abs(v) < 0.62 ? 2 : 0; const c = b === 1 ? (i % 2 ? '#e9f1fa' : '#d5e4f4') : b === 2 ? '#d9a93f' : ['#2b5fae', '#2456a2', '#3a72c2'][Math.floor(r() * 3)]; const m = 3; for (let k = 0; k < m; k++) { const j = (i % 2) * 0.16; const a = k === 0 ? 0 : (k + j) / m, e = k === m - 1 ? 1 : (k + 1 + j) / m; add(CX - h + 2 * h * a, y, CX - h + 2 * h * Math.min(1, e), y, c); } }
  for (let q = -2; q <= 2; q++) { const x = CX + q * 92; for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, L = i % 2 ? 20 : 34; add(x + Math.cos(a) * 5, CY + Math.sin(a) * 5, x + Math.cos(a) * L, CY + Math.sin(a) * L, i % 2 ? '#d9a93f' : '#1d4788'); } } return o; })();
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = '#f3eee4'; c.fillRect(0, 0, W, H); for (let i = 0; i < W / 4; i++) { c.fillStyle = `rgba(140,120,90,${0.05 + 0.05 * Math.abs(Math.sin(i * 3.7))})`; c.fillRect(i * 4, 0, 1.4, H); } for (let j = 0; j < H / 4; j++) { c.fillStyle = `rgba(140,120,90,${0.05 + 0.05 * Math.abs(Math.sin(j * 2.9))})`; c.fillRect(0, j * 4, W, 1.4); }
  const v = c.createRadialGradient(CX, CY, 200, 960, 540, 1250); v.addColorStop(0, 'rgba(255,255,255,.5)'); v.addColorStop(1, 'rgba(110,85,50,.36)'); c.fillStyle = v; c.fillRect(0, 0, W, H); c.lineCap = 'round';
  c.strokeStyle = 'rgba(60,40,20,.28)'; c.lineWidth = 34; c.beginPath(); c.arc(CX + 10, CY + 16, 405, 0, TAU); c.stroke(); const wg = c.createLinearGradient(CX - 420, CY - 420, CX + 420, CY + 420); wg.addColorStop(0, '#e9c48c'); wg.addColorStop(0.5, '#c4935a'); wg.addColorStop(1, '#8f6434'); c.strokeStyle = wg; c.lineWidth = 32; c.beginPath(); c.arc(CX, CY, 405, 0, TAU); c.stroke(); c.strokeStyle = 'rgba(70,42,16,.6)'; c.lineWidth = 3; c.beginPath(); c.arc(CX, CY, 403, 0, TAU); c.stroke(); c.strokeStyle = 'rgba(255,240,210,.6)'; c.lineWidth = 3; c.beginPath(); c.arc(CX, CY, 417, 3.3, 5.2); c.stroke();
  c.fillStyle = '#b9a06a'; c.fillRect(CX - 34, CY - 446, 68, 34); c.fillStyle = '#d9c48c'; c.fillRect(CX - 10, CY - 462, 20, 60);
  c.setLineDash([7, 9]); c.strokeStyle = 'rgba(70,110,170,.5)'; c.lineWidth = 2; c.beginPath(); c.arc(CX, CY, R + 2, 0, TAU); c.stroke(); c.setLineDash([]);
  const u = mod(t + 0.66), n = cl((u - 0.03) / 0.66) * ST.length, e = ss(0.88, 0.99, u) * ST.length; let tip = [1180, 420], col = '#2b5fae', g = 0;
  ST.forEach((s, i) => { const k = cl(n - i); if (k <= 0 || i < e) return; const x = s.x0 + (s.x1 - s.x0) * k, y = s.y0 + (s.y1 - s.y0) * k; c.strokeStyle = 'rgba(20,30,60,.3)'; c.lineWidth = 8; c.beginPath(); c.moveTo(s.x0 + 1, s.y0 + 3); c.lineTo(x + 1, y + 3); c.stroke(); c.strokeStyle = s.c; c.lineWidth = 6.6; c.beginPath(); c.moveTo(s.x0, s.y0); c.lineTo(x, y); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.38)'; c.lineWidth = 1.7; c.beginPath(); c.moveTo(s.x0 + (x - s.x0) * 0.1, s.y0 + (y - s.y0) * 0.1 - 1.4); c.lineTo(s.x0 + (x - s.x0) * 0.8, s.y0 + (y - s.y0) * 0.8 - 1.4); c.stroke(); });
  if (n > 0 && n < ST.length) { const ph = n / ST.length, yy = ph < 0.03 ? CY - R : CY - R + cl((ph - 0.03) / 0.84) * R * 2, q = ST[Math.floor(n)]; g = ss(0.03, 0.07, u) * (1 - ss(0.63, 0.69, u)); const fl = ph > 0.87 ? CY : yy; tip = [1180 + (CX + 190 * wave(t, 12) - 1180) * g, 420 + (fl - 420) * g]; col = mix('#2b5fae', q.c, g); }
  c.save(); c.translate(tip[0], tip[1] + 6 * wave(t, 2) * (1 - g)); c.rotate(-0.5); c.strokeStyle = 'rgba(60,40,20,.2)'; c.lineWidth = 10; c.beginPath(); c.moveTo(20, 30); c.lineTo(270, 46); c.stroke(); c.strokeStyle = mix(col, '#10254a', 0.2); c.lineWidth = 7; c.beginPath(); c.moveTo(250, 0); c.bezierCurveTo(360, 80, 330, 220 + 20 * wave(t, 1), 470, 230); c.bezierCurveTo(600, 240, 620, 340, 760, 330); c.stroke(); c.strokeStyle = col; c.lineWidth = 4.6; c.stroke(); const ng = c.createLinearGradient(0, -7, 0, 7); ng.addColorStop(0, '#fff'); ng.addColorStop(0.5, '#c6ccd4'); ng.addColorStop(1, '#7c8591'); c.fillStyle = ng; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(130, -9, 258, -7); c.quadraticCurveTo(272, 0, 258, 7); c.quadraticCurveTo(130, 8, 0, 0); c.fill(); c.fillStyle = '#54483a'; c.beginPath(); c.ellipse(246, 0, 13, 2.4, 0, 0, TAU); c.fill(); c.restore();
  [[1420, 860, '#2b5fae'], [1610, 900, '#d9a93f'], [1780, 850, '#dfeaf6']].forEach(([x, y, k], i) => { c.save(); c.translate(x as number, y as number); c.rotate(0.3 * i - 0.3 + 0.04 * wave(t, 1, i / 3)); c.fillStyle = 'rgba(60,40,20,.25)'; c.fillRect(-52, -60, 128, 148); c.fillStyle = '#d9b07c'; c.fillRect(-66, -84, 132, 24); c.fillRect(-66, 60, 132, 24); c.fillStyle = k as string; c.fillRect(-52, -60, 104, 120); for (let j = 0; j < 15; j++) { c.strokeStyle = j % 2 ? 'rgba(255,255,255,.3)' : 'rgba(0,0,0,.14)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-52, -56 + j * 8); c.lineTo(52, -52 + j * 8); c.stroke(); } c.restore(); });
};
export const X0080StitchedBauble: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#f3eee4'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
