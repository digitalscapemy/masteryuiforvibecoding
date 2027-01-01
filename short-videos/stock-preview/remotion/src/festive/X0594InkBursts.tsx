import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${Math.max(0, a).toFixed(3)})`;

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = rad(c, 960, 500, 1250, [[0, '#fbf6ea'], [0.7, '#f2e8d4'], [1, '#e0cfae']]); c.fillRect(0, 0, W, H); rng(3, 420, (r) => { c.strokeStyle = `rgba(140,110,70,${0.04 + r() * 0.08})`; c.lineWidth = 1 + r(); const x = r() * W, y = r() * H, a = r() * 6; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 14, y + 6, x + Math.cos(a) * 34, y + Math.sin(a) * 34); c.stroke(); });
  const B = [[330, 340, 300, '24,20,28', 0], [1610, 300, 280, '200,36,40', 0.25], [1500, 830, 240, '24,20,28', 0.5], [420, 830, 230, '200,36,40', 0.75], [960, 150, 130, '24,20,28', 0.62], [980, 950, 120, '200,36,40', 0.12]] as [number, number, number, string, number][];
  B.forEach(([x, y, R, col, p], b) => { const u = mod(t + p), e = 1 - Math.exp(-u * 7), o = ss(0, 0.02, u) * (1 - ss(0.55, 0.98, u)); if (o < 0.005) return; const r = mulberry32(b * 17 + 5), n = 54; for (let k = 0; k < 5; k++) { const q = R * (0.2 + 0.5 * e) * (0.7 + k * 0.12), a = r() * TAU, d = R * 0.1 * e; dot(c, x + Math.cos(a) * d, y + Math.sin(a) * d, q, rad(c, x + Math.cos(a) * d, y + Math.sin(a) * d, q, [[0, `rgba(${col},${0.2 * o})`], [0.75, `rgba(${col},${0.12 * o})`], [0.93, `rgba(${col},${0.2 * o})`], [1, `rgba(${col},0)`]])); } c.fillStyle = `rgba(${col},${0.88 * o})`; c.beginPath(); for (let i = 0; i <= 120; i++) { const a = (i / 120) * TAU, q = R * 0.2 * (0.5 + 0.5 * e) * (1 + 0.13 * Math.sin(a * 5 + b) + 0.09 * Math.sin(a * 11 + b * 2)); i ? c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q) : c.moveTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.fill();
    for (let i = 0; i < n; i++) { const a = (i / n) * TAU + (r() - 0.5) * 0.12, l = R * (0.45 + r() * 0.62) * e, w = (3 + r() * 9) * (0.5 + 0.5 * e), s = R * 0.13, bd = (r() - 0.5) * 0.14; c.fillStyle = `rgba(${col},${(0.45 + r() * 0.5) * o})`; c.beginPath(); c.moveTo(x + Math.cos(a - 0.06) * s, y + Math.sin(a - 0.06) * s); c.quadraticCurveTo(x + Math.cos(a + bd) * l * 0.6 - Math.sin(a) * w * 0.3, y + Math.sin(a + bd) * l * 0.6 + Math.cos(a) * w * 0.3, x + Math.cos(a) * l, y + Math.sin(a) * l); c.quadraticCurveTo(x + Math.cos(a + bd) * l * 0.6 + Math.sin(a) * w * 0.3, y + Math.sin(a + bd) * l * 0.6 - Math.cos(a) * w * 0.3, x + Math.cos(a + 0.06) * s, y + Math.sin(a + 0.06) * s); c.fill(); dot(c, x + Math.cos(a) * l, y + Math.sin(a) * l, w * 0.62, `rgba(${col},${(0.5 + r() * 0.4) * o})`); if (r() > 0.45) { const d = l * (1.08 + r() * 0.34); dot(c, x + Math.cos(a) * d, y + Math.sin(a) * d, 1.4 + r() * 5, `rgba(${col},${0.7 * o})`); } } if (u < 0.05) dot(c, x, y - (1 - u / 0.05) * 0, R * 0.1, `rgba(${col},${0.8 * o})`); });
  rng(41, 40, (r, i) => { const x = r() * W, y = mod(r() + t) * (H + 40) - 20, s = 1.4 + r() * 3; dot(c, x + wave(t, 1, r()) * 20, y, s, i % 2 ? 'rgba(200,36,40,0.4)' : 'rgba(24,20,28,0.32)'); });
};
export const X0594InkBursts: React.FC = () => <Cv d={draw} />;
