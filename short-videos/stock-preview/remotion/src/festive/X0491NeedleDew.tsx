import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const lin = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${Math.max(0, a).toFixed(3)})`;

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lin(c, 0, 0, W, H, [[0, '#cfe6c9'], [0.45, '#6fa67f'], [1, '#1c4a3c']]); c.fillRect(0, 0, W, H);
  rng(4, 46, (r, i) => { const x = r() * W + wave(t, 1, r()) * 24, y = r() * H + wave(t, 1, r()) * 18, R = 50 + r() * 190, k = ['#e8f6d8', '#3f8a62', '#c8323f', '#ffe6a8', '#1f5a46'][i % 9 === 0 ? 2 : i % 5 === 2 ? 0 : i % 5]; dot(c, x, y, R, rad(c, x, y, R, [[0, rgba(k, 0.42)], [0.75, rgba(k, 0.26)], [1, rgba(k, 0)]])); });
  const nd = (x0: number, y0: number, a: number, l: number, w: number, col: string, ph: number, bl = 0) => { const s = wave(t, 1, ph) * 0.02, q = a + s, x1 = x0 + Math.cos(q) * l, y1 = y0 + Math.sin(q) * l + l * 0.05, mx = (x0 + x1) / 2 - Math.sin(q) * l * 0.05, my = (y0 + y1) / 2 - Math.cos(q) * l * 0.04; c.lineCap = 'round'; c.globalAlpha = bl ? 0.4 : 1; [[w, mix(col, '#04201a', 0.55)], [w * 0.72, col], [w * 0.24, mix(col, '#f4ffe0', 0.6)]].forEach(([ww, f]: any, i) => { c.strokeStyle = f; c.lineWidth = ww; c.beginPath(); c.moveTo(x0, y0 - i * w * 0.07); c.quadraticCurveTo(mx, my - i * w * 0.07, x1, y1 - i * w * 0.07); c.stroke(); }); c.globalAlpha = 1; return [x1, y1]; };
  rng(6, 24, (r, i) => nd(-60 + r() * 500, -80 + r() * 1100, -0.3 + r() * 0.9, 700 + r() * 500, 26, '#2f7a56', r(), 1));
  const B = [[-80, 130], [1040, 330]]; c.strokeStyle = '#4a2f1c'; c.lineWidth = 58; c.beginPath(); c.moveTo(-60, 60); c.quadraticCurveTo(500, 190, 1000, 330 + wave(t, 1) * 6); c.stroke(); c.strokeStyle = '#8a5f3a'; c.lineWidth = 26; c.beginPath(); c.moveTo(-60, 48); c.quadraticCurveTo(500, 176, 1000, 318 + wave(t, 1) * 6); c.stroke(); if (!B) return;
  const tips: number[][] = []; rng(9, 46, (r, i) => { const k = 0.03 + (i / 46) * 0.97, x = lerp(-60, 1000, k), y = 60 + 250 * k ** 1.25 + 12, up = i % 3 === 0, a = up ? -0.75 - r() * 0.35 + k * 0.35 : 0.62 + r() * 0.7 - k * 0.42, e = nd(x, y, a, (up ? 300 : 430) + r() * 230, 15 + r() * 6, ['#2f8a5c', '#46a56c', '#1f6e4c', '#6fc07f'][i % 4], r() * 0.5); if (!up && i % 3 === 1 && e[1] < 940 && e[0] > 120) tips.push([e[0], e[1], i]); });
  const drop = (x: number, y: number, R: number, st: number) => { if (R < 1) return; c.save(); c.translate(x, y); const p = new Path2D(`M0 ${-R * (1.05 + st)}C${R * 0.34} ${-R * (0.6 + st * 0.4)} ${R} ${-R * 0.2} ${R} ${R * 0.28}C${R} ${R * 0.9} ${R * 0.5} ${R * 1.2} 0 ${R * 1.2}C${-R * 0.5} ${R * 1.2} ${-R} ${R * 0.9} ${-R} ${R * 0.28}C${-R} ${-R * 0.2} ${-R * 0.34} ${-R * (0.6 + st * 0.4)} 0 ${-R * (1.05 + st)}Z`); c.save(); c.clip(p); c.fillStyle = lin(c, 0, -R, 0, R * 1.2, [[0, '#123c30'], [0.4, '#3f8f66'], [0.75, '#b5e0b0'], [1, '#f4ffe6']]); c.fillRect(-R * 1.2, -R * 2.2, R * 2.4, R * 3.6); c.strokeStyle = 'rgba(20,70,50,0.6)'; c.lineWidth = R * 0.09; for (let i = -2; i < 3; i++) { c.beginPath(); c.moveTo(i * R * 0.4, R * 1.2); c.quadraticCurveTo(i * R * 0.2, R * 0.3, i * R * 0.55 + R * 0.2, -R * 0.5); c.stroke(); } dot(c, R * 0.34, R * 0.5, R * 0.17, 'rgba(210,40,55,0.9)'); c.restore(); c.strokeStyle = 'rgba(8,40,30,0.5)'; c.lineWidth = Math.max(1, R * 0.05); c.stroke(p); dot(c, -R * 0.38, -R * 0.14, R * 0.26, rad(c, -R * 0.38, -R * 0.14, R * 0.26, [[0, '#ffffff'], [0.6, 'rgba(255,255,255,0.85)'], [1, 'rgba(255,255,255,0)']])); dot(c, R * 0.42, R * 0.78, R * 0.1, 'rgba(255,255,255,0.85)'); c.restore(); };
  tips.forEach(([x, y], i) => { const p = mod(t * (1 + (i % 2)) + i * 0.37), m = 24 + (i * 17) % 20, g = ss(0, 0.72, p), f = clamp((p - 0.76) / 0.24); if (f <= 0) drop(x, y + m * g * 0.9, m * (0.25 + 0.75 * g), 0.12 + 0.3 * ss(0.6, 0.76, p)); else { drop(x, y + m * 0.9 + f * f * (H + 140 - y), m * 0.92, 0.25); drop(x, y + 4, m * 0.25, 0.1); } });
  rng(15, 60, (r, i) => { const k = 0.05 + r() * 0.9, x = lerp(-40, 980, k), y = 50 + 260 * k ** 1.25 - 12 + r() * 30, R = 4 + r() * 10; dot(c, x, y, R, rad(c, x - R * 0.3, y - R * 0.3, R * 1.3, [[0, '#ffffff'], [0.3, 'rgba(200,240,210,0.8)'], [1, 'rgba(20,70,50,0.6)']])); });
};
export const X0491NeedleDew: React.FC = () => <Cv d={draw} />;
