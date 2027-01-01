import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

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

const SW = 21, SH = 19, OX = 330, OY = 150;
// topeng stoking: baris 0 (atas) .. 42
const row = (j: number): [number, number] => { if (j < 26) return [6, 24]; if (j < 31) return [6 - (j - 26) * 0.6, 24 + (j - 26) * 0.2]; const k = (j - 31) / 11; return [Math.round(3 - 7 * Math.sin(Math.min(1, k * 1.6) * 1.57) + k * k * 6), Math.round(25 - k * k * 15)]; };
const NR = 43; const col = (i: number, j: number) => { const q = i - 6; if (j < 6) return '#fbf4e6'; if (j === 8 || j === 24) return (i % 2) ? '#fbf4e6' : '#c02d30'; if (j === 7 || j === 9 || j === 23 || j === 25) return '#2f6b4f'; if (j > 11 && j < 21) { const m = ((q % 18) + 18) % 18, a = Math.abs(m - 9), b = Math.abs(j - 16); if (a + b < 2 || (a === b && a < 5) || (a === 0 && b < 5) || (b === 0 && a < 6)) return '#fbf4e6'; } const [a, b] = row(j); if (j > 33 && i < a + 7) return '#fbf4e6'; if (j > 26 && j < 35 && i > b - 5) return '#fbf4e6'; return '#c02d30'; };
const V = (c: CanvasRenderingContext2D, x: number, y: number, k: string, w = SW, h = SH) => { const d = mix(k, '#3a0f14', 0.32), l = mix(k, '#ffffff', 0.28); for (const s of [-1, 1]) { c.fillStyle = d; c.beginPath(); c.ellipse(x + s * w * 0.25, y + 1.5, w * 0.31, h * 0.68, s * 0.5, 0, TAU); c.fill(); c.fillStyle = k; c.beginPath(); c.ellipse(x + s * w * 0.25, y, w * 0.26, h * 0.62, s * 0.5, 0, TAU); c.fill(); c.strokeStyle = l; c.lineWidth = w * 0.075; c.beginPath(); c.moveTo(x + s * w * 0.32, y - h * 0.38); c.lineTo(x + s * w * 0.14, y + h * 0.3); c.stroke(); } };
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = '#8fa9a0'; c.fillRect(0, 0, W, H); c.lineCap = 'round'; for (let j = -1; j < 20; j++) for (let i = 0; i < 27; i++) V(c, i * 74 + 30, j * 60 + 30, ((i % 8) > 5) ? '#86a298' : '#9fb8ae', 74, 60);
  const g0 = c.createRadialGradient(560, 480, 200, 900, 540, 1250); g0.addColorStop(0, 'rgba(255,250,235,.28)'); g0.addColorStop(1, 'rgba(30,50,46,.55)'); c.fillStyle = g0; c.fillRect(0, 0, W, H);
  const u = mod(t + 0.68), n = cl((u - 0.05) / 0.66) * NR - ss(0.86, 0.985, u) * NR, full = n >= NR - 0.01, J = Math.min(NR - 1, Math.floor(Math.max(0, n))), f = n - J;
  c.fillStyle = 'rgba(20,35,32,.35)'; for (let j = 0; j <= J; j++) { const [a, b] = row(j); c.fillRect(OX + a * SW + 12, OY + j * SH + 14, (b - a) * SW, SH + 4); }
  for (let j = 0; j <= J; j++) { const [a, b] = row(j), m = j < J || full ? b : a + (b - a) * f * 0 + (b - a); c.globalAlpha = j < J || full ? 1 : f; for (let i = a; i < m; i++) V(c, OX + (i + 0.5) * SW, OY + (j + 0.5) * SH, col(i, j)); }
  c.globalAlpha = 1; const r0 = row(J), r1 = row(Math.min(NR - 1, J + 1)), a = r0[0] + (r1[0] - r0[0]) * f, b = r0[1] + (r1[1] - r0[1]) * f, dir = 1, hx = OX + (a + (b - a) * (0.5 + 0.3 * wave(t, 6))) * SW, hy = OY + (Math.max(0, n) + 0.5) * SH, w = wave(t, 30) * (full || n <= 0 ? 0 : 1);
  const nd = (x: number, y: number, an: number, L: number) => { c.save(); c.translate(x, y); c.rotate(an); c.fillStyle = 'rgba(20,35,32,.35)'; c.fillRect(-10, 16, L, 16); const g = c.createLinearGradient(0, -10, 0, 10); g.addColorStop(0, '#f4d3a0'); g.addColorStop(0.5, '#cf9a5c'); g.addColorStop(1, '#8f6030'); c.fillStyle = g; c.beginPath(); c.moveTo(-46, 0); c.lineTo(-8, -9); c.lineTo(L, -9); c.lineTo(L, 9); c.lineTo(-8, 9); c.fill(); c.fillStyle = '#b03030'; c.beginPath(); c.arc(L + 8, 0, 20, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.arc(L + 2, -7, 5, 0, TAU); c.fill(); c.restore(); };
  c.strokeStyle = '#7d1a20'; c.lineWidth = 13; c.beginPath(); c.moveTo(hx, hy); c.bezierCurveTo(hx + 200, hy + 130 + 20 * wave(t, 2), 1150, 1010, 1420 + 20 * wave(t, 1), 900); c.stroke(); c.strokeStyle = '#d2444a'; c.lineWidth = 8; c.stroke();
  nd(hx + 6 * w, hy + 2, -0.34 + 0.05 * w, 520); nd(hx - 30 - 6 * w, hy + 6, Math.PI + 0.34 - 0.05 * w, 470); void dir;
  c.save(); c.translate(1520, 850); c.rotate(TAU * t); for (const q of [0, 1.05, 2.1]) { c.save(); c.rotate(q); c.fillStyle = '#a3262c'; if (q === 0) { c.beginPath(); c.arc(0, 0, 150, 0, TAU); c.fill(); } for (let k = 0; k < 7; k++) { c.strokeStyle = k % 2 ? '#c9373c' : '#d9565a'; c.lineWidth = 17; c.beginPath(); c.moveTo(-140 + k * 3, -48 + k * 16); c.quadraticCurveTo(0, -104 + k * 34, 140 - k * 3, -48 + k * 16); c.stroke(); } c.restore(); } c.restore();
};
export const X0059KnittedStocking: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#8fa9a0'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
