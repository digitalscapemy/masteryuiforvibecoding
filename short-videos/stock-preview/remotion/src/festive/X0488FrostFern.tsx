import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const lin = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };

type B = {x: number; y: number; X: number; Y: number; w: number; s: number; e: number};
const SEGS: B[] = (() => { const o: B[] = [], r = mulberry32(12); const grow = (x: number, y: number, a: number, l: number, d: number, s: number) => { const n = Math.max(4, Math.round(l / 13)), cu = (r() - 0.5) * 0.05; let px = x, py = y, q = a; for (let i = 0; i < n; i++) { q += cu + (r() - 0.5) * 0.04; const st = (l / n), nx = px + Math.cos(q) * st, ny = py + Math.sin(q) * st, k = i / n; const u = s + k * (d ? 0.1 : 0.34); o.push({x: px, y: py, X: nx, Y: ny, w: (d === 0 ? 5 : d === 1 ? 2.8 : 1.6) * (1 - k * 0.7), s: u, e: u + 0.05}); if (d < 2 && i > 0 && o.length < 90000) for (const f of [-1, 1]) { const L = l * (d ? 0.3 : 0.27) * (1 - k * 0.72) * (0.8 + r() * 0.4); if (L > 11) grow(nx, ny, q + f * (0.98 + r() * 0.16), L, d + 1, u + 0.015); } px = nx; py = ny; } }; for (let i = 0; i < 22; i++) { const u = i / 22, side = i % 4, v = (Math.floor(i / 4) + 0.5 + (r() - 0.5) * 0.6) / 5.6; const [x, y, a] = side === 0 ? [v * W, -10, Math.PI / 2] : side === 1 ? [v * W, H + 10, -Math.PI / 2] : side === 2 ? [-10, v * H, 0] : [W + 10, v * H, Math.PI]; grow(x, y, a + (r() - 0.5) * 1, 340 + r() * 190, 0, 0.02 + u * 0 + r() * 0.24); } return o; })();
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lin(c, 0, 0, W, H, [[0, '#12305e'], [0.5, '#2f6ea8'], [1, '#14284f']]); c.fillRect(0, 0, W, H); dot(c, 1180, 420, 640, rad(c, 1180, 420, 640, [[0, 'rgba(255,214,150,0.5)'], [0.4, 'rgba(255,190,120,0.16)'], [1, 'rgba(255,190,120,0)']])); rng(3, 26, (r, i) => { const x = r() * W, y = mod(r() + t * (1 + (i % 2))) * (H + 120) - 60, R = 16 + r() * 34; dot(c, x + wave(t, 1, r()) * 30, y, R, rad(c, x + wave(t, 1, r()) * 30, y, R, [[0, 'rgba(220,240,255,0.24)'], [0.8, 'rgba(220,240,255,0.14)'], [1, 'rgba(220,240,255,0)']])); });
  const k = 0.5 - 0.5 * Math.cos(TAU * t), g = k * 0.82, mel = t > 0.5; c.strokeStyle = 'rgba(214,238,255,0.10)'; c.lineWidth = 90 * k + 8; c.strokeRect(-20, -20, W + 40, H + 40); c.lineWidth = 220 * k + 8; c.strokeRect(-20, -20, W + 40, H + 40); c.lineCap = 'round'; const P = [new Path2D(), new Path2D(), new Path2D()]; for (const s of SEGS) { const u = clamp((g - s.s) / 0.04); if (u <= 0) continue; const p = P[s.w > 3 ? 0 : s.w > 1.5 ? 1 : 2]; p.moveTo(s.x, s.y); p.lineTo(lerp(s.x, s.X, u), lerp(s.y, s.Y, u)); } c.strokeStyle = 'rgba(160,210,250,0.22)'; c.lineWidth = 13; c.stroke(P[0]); c.lineWidth = 7; c.stroke(P[1]); [['#f4fbff', 4.4], ['#dcf0ff', 2.5], ['#bfe2fb', 1.5]].forEach(([f, w]: any, i) => { c.strokeStyle = f; c.globalAlpha = [0.95, 0.85, 0.7][i]; c.lineWidth = w; c.stroke(P[i]); }); c.globalAlpha = 1;
  for (let i = 0; i < 150; i++) { const s = SEGS[(i * 61) % SEGS.length], on = clamp((g - s.s) / 0.04) * Math.max(0, wave(t, 3 + (i % 3), i * 0.17)); if (on > 0.1) { dot(c, s.X, s.Y, 11 * on, rad(c, s.X, s.Y, 11 * on, [[0, 'rgba(255,255,255,0.95)'], [1, 'rgba(200,235,255,0)']])); } } if (mel || t < 0.5) { c.fillStyle = 'rgba(0,0,0,0)'; }
  c.fillStyle = rad(c, 960, 540, 1180, [[0.5, 'rgba(0,0,0,0)'], [1, 'rgba(4,10,34,0.5)']]); c.fillRect(0, 0, W, H);
};
export const X0488FrostFern: React.FC = () => <Cv d={draw} />;
