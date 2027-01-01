import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** awan bertukar jadi paus lalu awan | morf, hanyut */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const bgc = (c: CanvasRenderingContext2D, cols: string[], r?: number[]) => { const g = r ? c.createRadialGradient(r[0], r[1], 0, r[0], r[1], r[2]) : c.createLinearGradient(0, 0, 0, H); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const glc = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, al(col, a)); g.addColorStop(0.35, al(col, a * 0.42)); g.addColorStop(0.7, al(col, a * 0.1)); g.addColorStop(1, al(col, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };

const CP = R(12, 250, (r, i) => { let x = 0, y = 0, s = 0; for (let k = 0; k < 60; k++) { x = (r() - 0.5) * 1100; y = (r() - 0.5) * 560; const bd = (x / 400) ** 2 + (y / (168 * (1 - 0.3 * ss(0, 400, -x)))) ** 2 < 0.86, tl = x < -360 && x > -560 && Math.abs(y + 70 - (x + 360) * 0.45) < 26 + (-360 - x) * 0.02, fk = x < -500 && x > -640 && Math.abs(Math.abs(y + 165) - (-500 - x) * 0.62) < 30, fn = Math.hypot((x - 60) / 110, (y - 176 - (60 - x) * 0.5) / 36) < 1; if (bd || tl || fk || fn) { s = bd ? 54 + r() * 34 : 28 + r() * 12; break; } } const c = Math.floor(r() * 5); return {x, y, s, cx: [-700, -330, 60, 430, 640][c] + (r() - 0.5) * 330, cy: [-210, 190, -260, 170, -120][c] + (r() - 0.5) * 84, p: r(), o: r()}; }).sort((a, b) => b.y - a.y);
const draw0 = (c: CanvasRenderingContext2D, t0: number) => {
  const t = (t0 + 0.45) % 1;
bgc(c, ['#7fb8e8', '#b5d8f2', '#ffe3d3', '#ffd0b8']); glc(c, 1560, 860, 620, '#fff3d8', 0.8); N(3).forEach((i) => { const x = mod(i * 800 - 2400 * t, 2400) - 240; N(7).forEach((j) => glc(c, x + j * 70, 860 + i * 70 - 30 * Math.sin(j / 6 * Math.PI), 110, '#ffffff', 0.35)); });
const k = trap(t, 0.06, 0.38, 0.66, 0.96), X = 1200, Y = 470 + 18 * wave(t, 1), sw = 30 * wave(t, 3) * k;
const Q = CP.map((p) => { const e = ss(p.o * 0.25, 0.75 + p.o * 0.25, k), a = Math.sin(Math.PI * e) * 0.9, x0 = mix(p.cx + 60 * wave(t, 1, 0.2), p.x, e), y0 = mix(p.cy, p.y, e), tb = e * sw * ss(-100, -600, p.x); return [X + x0 + a * 60 * Math.cos(p.p * 9), Y + y0 + a * 60 * Math.sin(p.p * 9) + tb, p.s * mix(0.9, 1, e) * (1 + 0.04 * wave(t, 2, p.p))]; });
const puff = (q: number[], dx: number, dy: number, f: number, col: string, al2: number) => { const g = c.createRadialGradient(q[0] + dx, q[1] + dy, 0, q[0] + dx, q[1] + dy, q[2] * f); g.addColorStop(0, al(col, al2)); g.addColorStop(0.72, al(col, al2 * 0.94)); g.addColorStop(1, al(col, 0)); c.fillStyle = g; c.fillRect(q[0] + dx - q[2] * f, q[1] + dy - q[2] * f, q[2] * f * 2, q[2] * f * 2); };
Q.forEach((q) => puff(q, 8, 16, 1.14, '#9fb4d8', 0.95)); Q.forEach((q) => puff(q, 0, 0, 1.06, '#f4f7fd', 0.97)); Q.forEach((q) => puff(q, -q[2] * 0.2, -q[2] * 0.26, 0.66, '#ffffff', 0.9)); 
const fe = ss(0.82, 1, k); if (fe > 0) { const ex = X + 262, ey = Y - 6; c.globalAlpha = fe; c.fillStyle = '#3f5480'; c.beginPath(); c.ellipse(ex, ey, 13, 15 * (1 - 0.9 * pulse(mod(t * 3), 0.6, 0.03)), 0, 0, TAU); c.fill(); c.strokeStyle = al('#7f93bf', 0.8); c.lineWidth = 7; c.beginPath(); c.moveTo(X + 380, Y + 40); c.quadraticCurveTo(X + 320, Y + 78, X + 238, Y + 54); c.stroke(); c.strokeStyle = al('#a9b9d9', 0.6); c.lineWidth = 5; N(5).forEach((i) => { c.beginPath(); c.moveTo(X + 320 - i * 46, Y + 92 + i * 7); c.quadraticCurveTo(X + 200 - i * 46, Y + 128 + i * 4, X + 90 - i * 46, Y + 120); c.stroke(); }); c.globalAlpha = 1; N(12).forEach((i) => { const u = mod(t * 4 + i / 12), a = (i % 2 ? 1 : -1) * (0.15 + (i % 3) * 0.16); glc(c, X + 130 + Math.sin(a) * u * 190, Y - 150 - Math.sin(u * 2.4) * 130, 26 + 12 * u, '#ffffff', 0.9 * fe * (1 - u)); }); }
};

export const Z0730CloudWhale: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
