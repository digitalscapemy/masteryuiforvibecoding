import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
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

const CX = 1290, CY = 560, R = 340;
type B = {lo: number; la: number; c: string; s: number};
const BD: B[] = (() => { const o: B[] = [], n = 31; for (let j = 0; j < n; j++) { const la = -Math.PI / 2 + ((j + 0.5) / n) * Math.PI, m = Math.max(6, Math.round((Math.cos(la) * 2 * n) / 8) * 8); for (let i = 0; i < m; i++) { const u = ((i + (j % 2) * 0.5) / m) * 8, f = Math.abs(u - Math.floor(u) - 0.5) * 2, v = Math.abs(la) / (Math.PI / 2); let c = '#c21f3a'; if (v > 0.86) c = '#e8b848'; else if (Math.abs(v - 0.62) < 0.05) c = '#fff2d0'; else if (Math.abs(v - 0.74) < 0.06) c = '#1f8a5f'; else if (v < 0.56) { const d = f * 0.56 + v; if (d < 0.2) c = '#fff2d0'; else if (d < 0.36) c = '#1f8a5f'; else if (d < 0.5) c = '#e8b848'; else if (f < 0.16 && v > 0.3) c = '#e8b848'; } o.push({lo: (u / 8) * TAU, la, c, s: (R * Math.PI) / n * 0.55}); } } return o; })();
const spr: Record<string, HTMLCanvasElement> = {};
const sprite = (k: string) => { if (spr[k]) return spr[k]; const s = document.createElement('canvas'); s.width = s.height = 96; const c = s.getContext('2d', {willReadFrequently: true})!, g = c.createRadialGradient(36, 32, 2, 48, 48, 46); g.addColorStop(0, mix(k, '#ffffff', 0.75)); g.addColorStop(0.3, mix(k, '#ffffff', 0.15)); g.addColorStop(0.72, mix(k, '#1a0410', 0.3)); g.addColorStop(1, mix(k, '#10020a', 0.72)); c.fillStyle = g; c.beginPath(); c.arc(48, 48, 46, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.ellipse(34, 28, 9, 6, -0.7, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 4; c.beginPath(); c.arc(48, 48, 37, 0.3, 1.5); c.stroke(); return (spr[k] = s); };
const draw = (c: CanvasRenderingContext2D, t: number) => {
  let g = c.createRadialGradient(CX, CY, 80, CX - 200, CY, 1400); g.addColorStop(0, '#7a1f38'); g.addColorStop(0.4, '#3f0f20'); g.addColorStop(1, '#14040b'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  rg(6, 26, (r, i) => { const a = 0.05 + 0.1 * (0.5 + 0.5 * wave(t, 1 + (i % 2), r())); c.fillStyle = `rgba(255,205,120,${a})`; c.beginPath(); c.arc(r() * W, r() * H, 14 + r() * 54, 0, TAU); c.fill(); return 0; });
  c.save(); c.translate(CX + 20, CY + R + 62); c.scale(1, 0.13); g = c.createRadialGradient(0, 0, 0, 0, 0, 420); g.addColorStop(0, 'rgba(0,0,0,.75)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(-420, -420, 840, 840); c.restore();
  c.fillStyle = '#14040b'; c.beginPath(); c.arc(CX, CY, R - 6, 0, TAU); c.fill(); const tl = 0.2;
  const P = BD.map((b) => { const a = b.lo + TAU * t, x = Math.cos(b.la) * Math.sin(a), z0 = Math.cos(b.la) * Math.cos(a), y0 = Math.sin(b.la), y = y0 * Math.cos(tl) - z0 * Math.sin(tl) * -1, z = z0 * Math.cos(tl) - y0 * Math.sin(tl); return {x, y, z, b}; }).filter((p) => p.z > -0.05).sort((a, b) => a.z - b.z);
  for (const p of P) { const s = p.b.s * (0.72 + 0.32 * p.z), X = CX + p.x * R, Y = CY + p.y * R; c.drawImage(sprite(p.b.c), X - s, Y - s, s * 2, s * 2); const sh = cl(0.62 - (p.x * -0.45 + p.y * -0.5 + p.z * 0.74)) * 0.75; if (sh > 0.02) { c.fillStyle = `rgba(16,2,10,${sh})`; c.beginPath(); c.arc(X, Y, s, 0, TAU); c.fill(); } }
  for (const p of P) { const k = Math.max(0, 1 - Math.hypot(p.x + 0.42 - 0.3 * wave(t, 1), p.y + 0.4) * 4) * Math.max(0, Math.sin(p.b.lo * 13 + p.b.la * 31 + TAU * 4 * t)) ** 3; if (k < 0.05) continue; const X = CX + p.x * R - 3, Y = CY + p.y * R - 4, L = 46 * k; c.fillStyle = `rgba(255,250,225,${k})`; c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? L * 0.09 : L, a = (i * Math.PI) / 4; c.lineTo(X + Math.cos(a) * q, Y + Math.sin(a) * q); } c.fill(); }
  g = c.createLinearGradient(CX - 54, 0, CX + 54, 0); g.addColorStop(0, '#7a5314'); g.addColorStop(0.35, '#ffe9a8'); g.addColorStop(0.65, '#c9922f'); g.addColorStop(1, '#5c3c0c'); c.fillStyle = g; c.beginPath(); c.moveTo(CX - 54, CY - R + 14); c.lineTo(CX - 46, CY - R - 42); c.lineTo(CX + 46, CY - R - 42); c.lineTo(CX + 54, CY - R + 14); c.fill(); c.strokeStyle = '#e8c070'; c.lineWidth = 7; c.beginPath(); c.ellipse(CX, CY - R - 62, 17, 24, 0, 0, TAU); c.stroke();
  rg(12, 40, (r, i) => { const p = mod(r() - t), k = Math.sin(p * Math.PI) * (0.3 + 0.5 * (0.5 + 0.5 * wave(t, 3, r()))); c.fillStyle = `rgba(255,222,150,${k})`; c.beginPath(); c.arc(r() * 1000 + 20 * wave(t, 1, r()), p * H, 1.5 + r() * 3, 0, TAU); c.fill(); return i; });
};
export const X0081BeadedBall: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#14040b'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
