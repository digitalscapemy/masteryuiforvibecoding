import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0325RooibosBush: React.FC = () => {
  const t = useT();
  const Bs = useMemo(() => { const r = mulberry32(26), o: number[][] = []; for (let j = 0; j < 6; j++) for (let i = 0; i < 19 - j * 2; i++) o.push([i * (104 + j * 22) + r() * 36 - 20, 690 + j * 66 + j * j * 4, 0.34 + j * 0.2, r(), j]); return o; }, []);
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createLinearGradient(0, 0, 0, 640); b.addColorStop(0, '#5d6fa8'); b.addColorStop(0.45, '#d99aa0'); b.addColorStop(0.8, '#ffc68a'); b.addColorStop(1, '#ffe3b0'); g.fillStyle = b; g.fillRect(0, 0, W, H); const s = g.createRadialGradient(1380, 440, 20, 1380, 440, 420); s.addColorStop(0, 'rgba(255,246,214,1)'); s.addColorStop(0.18, 'rgba(255,240,196,.95)'); s.addColorStop(0.2, 'rgba(255,226,160,.5)'); s.addColorStop(1, 'rgba(255,226,160,0)'); g.fillStyle = s; g.fillRect(900, 0, 1020, 900);
    for (let i = 0; i < 5; i++) { const q = fr(t + i / 5), x = -400 + q * 2720, y = 120 + i * 62; g.fillStyle = 'rgba(255,236,220,.4)'; g.beginPath(); g.ellipse(x, y, 260, 15, 0, 0, TAU); g.ellipse(x + 90, y + 20, 170, 10, 0, 0, TAU); g.fill(); }
    const mt = (y: number, h: number, sd: number, c: string, c2: string) => { const r = mulberry32(sd), P: number[][] = []; let x = -40; while (x < W + 60) { const w = 60 + r() * 150, top = y - h * (0.35 + r() * 0.65); P.push([x, top + r() * 16], [x + w, top + r() * 12]); x += w + 30 + r() * 50; } g.fillStyle = c; g.beginPath(); g.moveTo(-40, 760); P.forEach((p) => g.lineTo(p[0], p[1])); g.lineTo(W + 60, 760); g.fill(); g.strokeStyle = c2; g.lineWidth = 5; for (let k = 1; k < 7; k++) { g.beginPath(); P.forEach((p, i) => { const Y = p[1] + k * 21 + Math.sin(i + k) * 5; i ? g.lineTo(p[0], Y) : g.moveTo(p[0], Y); }); g.stroke(); } }; mt(600, 250, 4, '#a8708c', 'rgba(255,214,196,.16)'); mt(640, 200, 9, '#8a4a5c', 'rgba(255,196,160,.17)'); mt(670, 120, 15, '#6b2f3c', 'rgba(255,170,130,.15)');
    const e = g.createLinearGradient(0, 640, 0, H); e.addColorStop(0, '#c9713f'); e.addColorStop(1, '#7a2f1c'); g.fillStyle = e; g.beginPath(); g.moveTo(0, 664); g.quadraticCurveTo(900, 630, W, 660); g.lineTo(W, H); g.lineTo(0, H); g.fill();
    g.lineCap = 'round'; let lj = -1; for (const [x, y, k, v, j] of Bs) { if (j !== lj) { lj = j; g.fillStyle = `rgba(90,30,16,${0.14 + j * 0.02})`; g.beginPath(); g.moveTo(0, y + 14); g.quadraticCurveTo(960, y - 10, W, y + 14); g.lineTo(W, y + 34 + j * 8); g.lineTo(0, y + 34 + j * 8); g.fill(); } const rd = ss(0.2, 0.8, 0.5 + 0.5 * Math.sin(TAU * (t - x / 2300 + j * 0.04))), r = mulberry32(Math.floor(v * 1e5)); g.fillStyle = 'rgba(60,16,10,.35)'; g.beginPath(); g.ellipse(x + 12 * k, y + 6, 78 * k, 12 * k, 0, 0, TAU); g.fill(); for (let i = 0; i < 46; i++) { const u = (i / 45 - 0.5) * 2, a = u * 1.15 + (r() - 0.5) * 0.2 + wave(t, 2, x / 700 + j * 0.1) * 0.07 * (1 - Math.abs(u) * 0.3), L = (96 + r() * 60) * k, X = x + Math.sin(a) * L, Y = y - Math.cos(a) * L * 0.92, c = mix(['#5f8a3c', '#7fa84a', '#46702f'][i % 3], ['#c93a1e', '#e0622c', '#8f2414'][i % 3], rd); g.strokeStyle = mix(c, '#3a140c', 0.35); g.lineWidth = 3.4 * k; g.beginPath(); g.moveTo(x + u * 9 * k, y); g.quadraticCurveTo(x + u * 20 * k, y - L * 0.5, X, Y); g.stroke(); g.strokeStyle = c; g.lineWidth = 2.2 * k + 0.5; g.beginPath(); for (let n = 0; n < 7; n++) { const q = 0.42 + n * 0.095, px0 = lerp(x + u * 14 * k, X, q), py = lerp(y, Y, q); for (const m of [-1, 1]) { g.moveTo(px0, py); g.lineTo(px0 + Math.sin(a + m * 0.5) * 23 * k, py - Math.cos(a + m * 0.5) * 23 * k); } } g.stroke(); } }
    for (let i = 0; i < 26; i++) { const q = fr(t + i / 26), x = -40 + q * 2000, y = 660 + (i * 97) % 360 + Math.sin(q * 10 + i) * 30; g.globalAlpha = 0.65 * Math.sin(q * Math.PI); g.strokeStyle = '#ffcf9a'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 16, y - 4 + Math.sin(q * 20 + i) * 7); g.stroke(); } g.globalAlpha = 1;
  };
  return <Cv draw={draw} />;
};
