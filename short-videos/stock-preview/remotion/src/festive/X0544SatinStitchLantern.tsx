import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const lin = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };

const X = 620, Y = 540;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lin(c, 0, 0, W, H, [[0, '#1f4a8c'], [0.5, '#173a74'], [1, '#0e2650']]); c.fillRect(0, 0, W, H); c.lineWidth = 1.4; for (let i = 0; i < W; i += 5) { c.strokeStyle = i % 10 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,20,0.1)'; c.beginPath(); c.moveTo(i, 0); c.lineTo(i, H); c.stroke(); } for (let i = 0; i < H; i += 5) { c.strokeStyle = i % 10 ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,20,0.09)'; c.beginPath(); c.moveTo(0, i); c.lineTo(W, i); c.stroke(); }
  const gx = mod(t) * (W + 1400) - 700; c.fillStyle = lin(c, gx - 500, 0, gx + 500, 300, [[0, 'rgba(160,200,255,0)'], [0.5, 'rgba(160,200,255,0.11)'], [1, 'rgba(160,200,255,0)']]); c.fillRect(0, 0, W, H); c.lineCap = 'round';
  const th = (x0: number, y0: number, x1: number, y1: number, col: string, w: number, s: number) => { const sh = Math.pow(0.5 + 0.5 * Math.sin(TAU * (t * 2 - (x0 + x1 + y0 * 0.6) / 900) + s), 5); c.strokeStyle = mix(col, '#140610', 0.42); c.lineWidth = w; c.beginPath(); c.moveTo(x0 + 1, y0 + 1.4); c.lineTo(x1 + 1, y1 + 1.4); c.stroke(); c.strokeStyle = mix(mix(col, '#ffffff', 0.05), '#ffffff', 0.5 * sh); c.lineWidth = w * 0.6; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
  const r = mulberry32(5), RED = ['#d8283a', '#b81c30', '#e8404a', '#c42234', '#e04450', '#b01a2c', '#d8283a'], e = (u: number, y: number) => X + u * (110 + 230 * Math.sqrt(Math.max(0, 1 - ((y - Y) / 268) ** 2))); c.save(); c.globalAlpha = 0.35; c.fillStyle = '#050a1c'; c.beginPath(); c.ellipse(X + 14, Y + 20, 346, 246, 0, 0, TAU); c.fill(); c.restore();
  for (let k = 0; k < 7; k++) for (let y = Y - 222; y <= Y + 222; y += 3.4) { const a = e(-1 + (k / 7) * 2, y), b = e(-1 + ((k + 1) / 7) * 2, y), j = r() * 3; th(a + 2 + j, y + 5, b - 2 - j * 0.6, y - 5, RED[k], 3.9, k * 0.5); }
  for (let k = 0; k <= 7; k++) for (let y = Y - 224; y < Y + 224; y += 8) { const a = e(-1 + (k / 7) * 2, y), b = e(-1 + (k / 7) * 2, y + 8); th(a - 3, y, b + 3, y + 8, '#f2c04c', 6, 1); }
  const sat = (x: number, y: number, w: number, h: number, col: string) => { for (let i = 0; i <= w; i += 3.6) th(x - w / 2 + i, y - h / 2 + r() * 2, x - w / 2 + i + 1, y + h / 2 - r() * 2, col, 4, 0.4); }; sat(X, Y - 246, 240, 34, '#f2c04c'); sat(X, Y + 246, 240, 34, '#f2c04c'); sat(X, Y - 276, 170, 20, '#d89a2c'); sat(X, Y + 276, 170, 20, '#d89a2c'); for (let y = Y - 290; y > Y - 400; y -= 7) th(X - 3, y, X + 3, y - 7, '#f2c04c', 6, 0); for (let a = 0; a < TAU; a += 0.17) th(X + Math.cos(a) * 24, Y - 426 + Math.sin(a) * 24, X + Math.cos(a) * 38, Y - 426 + Math.sin(a) * 38, '#f2c04c', 6, 0);
  for (let i = -7; i <= 7; i++) { let px = X + i * 9, py = Y + 288; for (let s = 1; s <= 11; s++) { const nx = X + i * (9 + s * 0.35), ny = py + 12.6 - Math.abs(i) * 0.25; th(px, py, nx, ny, i % 3 ? '#e03444' : '#f2c04c', 5.4, s * 0.1); px = nx; py = ny; } }
  const flo = (x: number, y: number, R: number, a0: number, col: string) => { for (let p = 0; p < 5; p++) { const a = a0 + (p / 5) * TAU; for (let q = -11; q <= 11; q++) { const u = q / 11, l = R * (0.62 + 0.38 * Math.cos(u * 1.35)), b = a + u * 0.56; th(x + Math.cos(b) * R * 0.24, y + Math.sin(b) * R * 0.24, x + Math.cos(b) * l, y + Math.sin(b) * l, mix(col, '#ffffff', 0.3 * (1 - Math.abs(u))), R * 0.065, p); } } for (let k = 0; k < 14; k++) { const a = k * 2.4, d = R * 0.045 * Math.sqrt(k) * 1.3; dot(c, x + Math.cos(a) * d + 1, y + Math.sin(a) * d + 1.5, R * 0.062, '#7a4a10'); dot(c, x + Math.cos(a) * d, y + Math.sin(a) * d, R * 0.055, '#ffd35c'); } };
  flo(X, Y, 104, -1.57, '#f6c8d0'); const lf = (x: number, y: number, a: number, L: number) => { const ca = Math.cos(a), sa = Math.sin(a); for (let i = 0; i <= 18; i++) { const u = i / 18, w = Math.sin(Math.PI * u ** 0.8) * L * 0.25, bx = x + ca * u * L, by = y + sa * u * L; for (const s of [-1, 1]) th(bx, by, bx + ca * 12 - sa * w * s, by + sa * 12 + ca * w * s, s > 0 ? '#4fae7c' : '#2f8a60', 5, 0.8); } };
  const P = [[960, 1000], [1120, 930], [1270, 960], [1430, 900], [1590, 940], [1760, 860], [1900, 880]]; for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < 12; j++) { const a = j / 12, b = (j + 1.3) / 12, y = (k: number) => lerp(P[i][1], P[i + 1][1], ss(0, 1, k)); th(lerp(P[i][0], P[i + 1][0], a), y(a), lerp(P[i][0], P[i + 1][0], b), y(b), '#2f8a60', 7, 0.3); } lf(1180, 940, -1.1, 110); lf(1360, 930, 0.9, 100); lf(1520, 920, -0.9, 120); lf(1680, 900, 0.8, 110); lf(1060, 960, 0.6, 90); flo(1270, 940, 84, 0.3, '#f08a9c'); flo(1590, 950, 96, 0.9, '#f6c8d0'); flo(1800, 850, 74, 0.1, '#f08a9c');
};
export const X0544SatinStitchLantern: React.FC = () => <Cv d={draw} />;
