import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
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
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#0b3a6b'], [0.4, '#06204a'], [1, '#020817']]); c.fillRect(0, 0, W, H);
  ar(6, (i) => { const x = 700 + i * 240 + wave(t, 1, i * 0.2) * 40; c.fillStyle = lin(c, 0, 0, 0, 700, [[0, 'rgba(120,210,255,0.10)'], [1, 'rgba(120,210,255,0)']]); c.beginPath(); c.moveTo(x - 30, 0); c.lineTo(x + 60, 0); c.lineTo(x - 60, 700); c.lineTo(x - 260, 700); c.fill(); });
  rng(7, 200, (r, i) => { const z = r(), x = r() * W + wave(t, 1, r()) * 24, y = mod(r() - t * (1 + Math.floor(z * 2))) * (H + 40) - 20; dot(c, x, y, 1 + z * 2.6, rgba('#a8f0ff', 0.15 + 0.4 * (0.5 + 0.5 * wave(t, 1 + (i % 3), r())))); });
  const J = [[420, 760, 0.62, 0.1, '#4fd8ff'], [1700, 860, 0.55, 0.6, '#ff8fc2'], [860, 300, 0.42, 0.35, '#8fffcf'], [1250, 400, 1.35, 0, '#ffc45a']] as any[];
  J.forEach(([x0, y0, s, p, col], n) => {
    const ph = TAU * (t * 2 + p), sq = Math.sin(ph), x = x0 + wave(t, 1, p) * 34, y = y0 - Math.sin(ph - 1.1) * 26 * s + wave(t, 1, p + 0.3) * 26; c.save(); c.translate(x, y); c.rotate(wave(t, 1, p + 0.1) * 0.13); c.scale(s, s);
    c.globalCompositeOperation = 'lighter'; dot(c, 0, 20, 460, rad(c, 0, 20, 460, [[0, rgba(col, 0.42)], [0.4, rgba(col, 0.13)], [1, rgba(col, 0)]]));
    const w = 176 - sq * 24, h = 200 + sq * 18;
    for (let i = 0; i < 15; i++) { const u = (i / 14 - 0.5) * 2, L = 330 + 110 * Math.cos(i * 2.3); c.beginPath(); for (let j = 0; j <= 22; j++) { const k = j / 22, xx = u * w * (1 - k * 0.3) + Math.sin(ph - k * 6 + i * 0.6) * (5 + k * 30), yy = h * 0.5 + k * L; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.strokeStyle = lin(c, 0, h * 0.5, 0, h * 0.5 + L, [[0, rgba(col, 0.85)], [1, rgba(col, 0)]]); c.lineWidth = i % 3 ? 2.6 : 5; c.stroke(); for (let j = 3; j < 20; j += 4) { const k = j / 22, xx = u * w * (1 - k * 0.3) + Math.sin(ph - k * 6 + i * 0.6) * (5 + k * 30); if (i % 3 === 0) dot(c, xx, h * 0.5 + k * L, 5, rgba('#ffffff', (1 - k) * (0.5 + 0.5 * wave(t, 3, k + i * 0.1)))); } }
    for (let i = 0; i < 4; i++) { c.beginPath(); const u = (i - 1.5) * 34; for (let j = 0; j <= 30; j++) { const k = j / 30, xx = u + Math.sin(ph - k * 5 + i) * (8 + k * 26), yy = 70 + k * 300, ww = (20 + 9 * Math.sin(k * 26)) * (1 - k); j ? c.lineTo(xx + ww, yy) : c.moveTo(xx + ww, yy); } for (let j = 30; j >= 0; j--) { const k = j / 30, xx = u + Math.sin(ph - k * 5 + i) * (8 + k * 26), yy = 70 + k * 300, ww = (20 + 9 * Math.sin(k * 26 + 2)) * (1 - k); c.lineTo(xx - ww, yy); } c.fillStyle = lin(c, 0, 70, 0, 370, [[0, rgba(mix(col, '#ffffff', 0.5), 0.34)], [1, rgba(col, 0)]]); c.fill(); }
    const bell = new Path2D(`M0 ${-h}C${w * 0.5} ${-h} ${w * 0.62} ${-h * 0.5} ${w * 0.7} ${-h * 0.05}C${w * 0.76} ${h * 0.25} ${w * 0.98} ${h * 0.34} ${w * 1.1} ${h * 0.5}${ar(8, (i) => `q${-w * 0.1375} ${i % 2 ? 26 : 30} ${-w * 0.275} 0`).join('')}C${-w * 0.98} ${h * 0.34} ${-w * 0.76} ${h * 0.25} ${-w * 0.7} ${-h * 0.05}C${-w * 0.62} ${-h * 0.5} ${-w * 0.5} ${-h} 0 ${-h}Z`);
    c.globalCompositeOperation = 'source-over'; c.fillStyle = rad(c, -w * 0.2, -h * 0.3, h * 1.35, [[0, rgba(mix(col, '#ffffff', 0.45), 0.9)], [0.45, rgba(col, 0.6)], [1, rgba(mix(col, '#05102c', 0.5), 0.5)]]); c.fill(bell); c.strokeStyle = rgba(mix(col, '#ffffff', 0.7), 0.9); c.lineWidth = 4; c.stroke(bell);
    c.save(); c.clip(bell); ar(7, (i) => { const u = (i - 3) / 3; c.strokeStyle = rgba(mix(col, '#ffffff', 0.5), 0.34); c.lineWidth = 4; c.beginPath(); c.moveTo(u * 10, -h); c.bezierCurveTo(u * w * 0.6, -h * 0.7, u * w * 0.64, 0, u * w * 1.02, h * 0.56); c.stroke(); }); c.fillStyle = rgba('#fff6d8', 0.3); c.fillRect(-w * 1.2, h * 0.27, w * 2.4, 20); c.restore();
    dot(c, 0, h * 0.44, 36, rad(c, -8, h * 0.44 - 8, 40, [[0, '#ffffff'], [0.5, rgba(col, 0.95)], [1, rgba(col, 0.3)]])); dot(c, 0, -h - 12, 17, rgba(mix(col, '#ffffff', 0.5), 0.8)); dot(c, -w * 0.34, -h * 0.5, 44, rad(c, -w * 0.34, -h * 0.5, 44, [[0, 'rgba(255,255,255,0.7)'], [1, 'rgba(255,255,255,0)']])); c.restore();
  });
};
export const X0423JellyfishBells: React.FC = () => <Cv d={draw} />;
