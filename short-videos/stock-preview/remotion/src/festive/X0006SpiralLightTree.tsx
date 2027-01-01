import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = useRef<HTMLCanvasElement>(null), d = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); draw(c, t);
  });
  return <canvas ref={ref} width={W * d} height={H * d} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

const P = rg(17, 2300, (r) => { const u = r() ** 0.72; return {u, a: u * TAU * 5.5, j: (r() - 0.5), q: (r() - 0.5), s: 0.6 + r() * r() * 2.4, ph: r(), k: 1 + Math.floor(r() * 3), c: r()}; });
const DU = rg(23, 260, (r) => ({a: r() * TAU, R: 120 + r() * 760, y: r(), s: 0.6 + r() * 1.6, ph: r()}));
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const cx = W / 2, top = 170, bot = 850, f = 1500;
  const g = c.createRadialGradient(cx, 560, 0, cx, 560, 900); g.addColorStop(0, '#2a2147'); g.addColorStop(0.45, '#120f2b'); g.addColorStop(1, '#05040f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.globalCompositeOperation = 'lighter';
  const pool = c.createRadialGradient(0, 0, 0, 0, 0, 620); pool.addColorStop(0, 'rgba(255,190,90,.42)'); pool.addColorStop(1, 'rgba(255,150,60,0)'); c.save(); c.translate(cx, bot + 20); c.scale(1, 0.14); c.fillStyle = pool; c.fillRect(-620, -620, 1240, 1240); c.restore();
  const dot = (x: number, y: number, s: number, al: number, w: number) => { const col = w > 0.86 ? '180,215,255' : w > 0.5 ? '255,214,130' : '255,176,72'; c.fillStyle = `rgba(${col},${al * 0.16})`; c.beginPath(); c.arc(x, y, s * 4, 0, TAU); c.fill(); c.fillStyle = `rgba(${col},${al})`; c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); };
  const put = (a: number, R: number, yy: number, s: number, al: number, w: number) => { const z = Math.sin(a) * R, x = Math.cos(a) * R, k = f / (f + z), y = (yy - 440) * k + 440 + z * 0.16 * k; dot(cx + x * k, y, s * k, al * (0.55 + 0.45 * (1 - (z / R + 1) / 2)), w); if (yy > 260) dot(cx + x * k, 2 * (bot + 24) - y + z * 0.3, s * k, al * 0.16 * ss(260, bot, yy), w); };
  for (const p of P) { const R = 12 + p.u * 400 + p.j * (8 + 34 * p.u), al = (0.35 + 0.65 * (0.5 + 0.5 * wave(t, p.k + 1, p.ph))); put(p.a + TAU * t + p.q * 0.12, R, top + p.u * (bot - top) + p.q * 26 * p.u, p.s, al, p.c); }
  for (let i = 0; i < 3; i++) for (let k = 0; k < 70; k++) { const u = 1 - mod(t + i / 3) + k * 0.0022; if (u < 0 || u > 1) continue; put(u * TAU * 5.5 + TAU * t, 12 + u * 400, top + u * (bot - top), 4.4 * (1 - k / 70), (1 - k / 70) * Math.min(1, u * 8, (1 - u) * 8 + 0.02), 0.6); }
  for (const d of DU) { const y = mod(d.y - t) * 900 + 80; put(d.a + TAU * t, d.R, y, d.s, 0.5 * Math.sin(Math.PI * mod(d.y - t)) * (0.5 + 0.5 * wave(t, 3, d.ph)), d.ph); }
  const st = c.createRadialGradient(cx, 150, 0, cx, 150, 190); st.addColorStop(0, 'rgba(255,236,180,.95)'); st.addColorStop(0.12, 'rgba(255,205,110,.5)'); st.addColorStop(1, 'rgba(255,170,70,0)'); c.fillStyle = st; c.fillRect(cx - 200, -50, 400, 400);
  c.fillStyle = '#fff4cf'; c.beginPath(); const tw = TAU * t / 5; for (let i = 0; i < 10; i++) { const q = i % 2 ? 15 : 46, b = (i * Math.PI) / 5 + tw - Math.PI / 2; c.lineTo(cx + Math.cos(b) * q, 150 + Math.sin(b) * q); } c.closePath(); c.fill();
  c.globalCompositeOperation = 'source-over';
};
export const X0006SpiralLightTree: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#05040f'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
