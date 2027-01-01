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

const PP = [[430, 700, 190, ['#f3e8d4', '#fffaf0', '#d9c7a6'], 0], [960, 640, 240, ['#c42f33', '#e8565a', '#8a1a22'], 0.33], [1500, 710, 200, ['#2f7a58', '#56a883', '#1c5239'], 0.66]] as [number, number, number, string[], number][];
const HA = PP.map((_, k) => rg(30 + k, 1500, (r) => { const a = r() * TAU, q = Math.sqrt(r()); return {a, q, L: 0.2 + r() * 0.16, c: Math.floor(r() * 3), j: (r() - 0.5) * 0.7, o: r()}; }).sort((a, b) => b.q - a.q));
const draw = (c: CanvasRenderingContext2D, t: number) => {
  let g = c.createLinearGradient(0, 0, 0, 860); g.addColorStop(0, '#f6dfc9'); g.addColorStop(1, '#e6bd9c'); c.fillStyle = g; c.fillRect(0, 0, W, 870); for (let i = 0; i < 24; i++) { c.fillStyle = 'rgba(255,255,255,.14)'; c.fillRect(i * 80, 0, 40, 866); } g = c.createLinearGradient(0, 860, 0, H); g.addColorStop(0, '#b87f54'); g.addColorStop(1, '#8a5836'); c.fillStyle = g; c.fillRect(0, 860, W, 220); c.fillStyle = '#e0b088'; c.fillRect(0, 860, W, 6); c.strokeStyle = 'rgba(80,45,22,.35)'; c.lineWidth = 3; for (const y of [930, 1000]) { c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(600, y + 14, 1300, y - 12, W, y + 4); c.stroke(); } c.lineCap = 'round';
  PP.forEach(([x, y, R0, C, p], k) => {
    const gr = 0.62 + 0.38 * (0.5 - 0.5 * Math.cos(TAU * (t + p))), R = R0 * gr, rot = TAU * t * (k % 2 ? -1 : 1) * 2, by = y + R0 * 0.98 - R * 0.98; c.save(); c.translate(x + 20, y + R0 + 6); c.scale(1, 0.14); g = c.createRadialGradient(0, 0, 0, 0, 0, R * 1.2); g.addColorStop(0, 'rgba(60,28,10,.6)'); g.addColorStop(1, 'rgba(60,28,10,0)'); c.fillStyle = g; c.fillRect(-R * 1.3, -R * 1.3, R * 2.6, R * 2.6); c.restore();
    const ya = rot * 1.5, ex = x + Math.cos(ya) * R * 0.94, ey = by + Math.sin(ya) * R * 0.94, sx = x + (k === 2 ? 1 : -1) * 0 + (k - 1) * 40, sy = -20; c.strokeStyle = C[2]; c.lineWidth = 9; c.beginPath(); c.moveTo(sx, sy); c.bezierCurveTo(sx + 60 * wave(t, 2, p), 200, ex + 40, ey - 220, ex, ey); c.stroke(); c.strokeStyle = C[1]; c.lineWidth = 5; c.setLineDash([12, 7]); c.lineDashOffset = -t * 19 * 40; c.stroke(); c.setLineDash([]);
    c.fillStyle = C[2]; c.beginPath(); c.arc(x, by, R * 0.84, 0, TAU); c.fill();
    for (const h of HA[k]) { const a = h.a + rot, q = h.q * 0.86, x0 = x + Math.cos(a) * R * q, y0 = by + Math.sin(a) * R * q, L = R * h.L * (0.45 + 0.6 * h.q), b = a + h.j, li = cl(0.5 - (Math.cos(a) * 0.45 + Math.sin(a) * 0.6) * h.q * 0.75), col = mix(mix(C[2], C[h.c], 0.3 + li * 0.7), C[1], li * li * 0.55); c.strokeStyle = col; c.lineWidth = 4.6; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x0 + Math.cos(b) * L * 0.6, y0 + Math.sin(b) * L * 0.6, x0 + Math.cos(b + h.j * 0.4) * L, y0 + Math.sin(b + h.j * 0.4) * L); c.stroke(); }
    c.fillStyle = C[1]; c.beginPath(); c.arc(ex, ey, 7, 0, TAU); c.fill();
  });
  for (let i = 0; i < 40; i++) { const r = mulberry32(i + 5), x = r() * W, p = mod(r() + t), y = 120 + p * 900, a = r() * TAU + TAU * t, L = 9 + r() * 12; c.strokeStyle = [PP[0][3][0], PP[1][3][1], PP[2][3][1]][i % 3]; c.globalAlpha = Math.sin(p * Math.PI) * 0.7; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * L, y + Math.sin(a) * L, x + Math.cos(a + 1) * L, y + Math.sin(a + 1) * L); c.stroke(); } c.globalAlpha = 1;
};
export const X0100PomPomWool: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#f6dfc9'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
