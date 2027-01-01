import {useLayoutEffect, useRef} from 'react';
import {H, TAU, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const draw = (c: any, t: number) => {
c.fillStyle = '#ff8a3c'; c.fillRect(0, 0, W, H); const g = 21, rb = (x: number, y: number, X: number, Y: number, w: number, h: number, r: number) => { const dx = Math.max(Math.abs(x - X - w / 2) - w / 2 + r, 0), dy = Math.max(Math.abs(y - Y - h / 2) - h / 2 + r, 0); return r - Math.hypot(dx, dy); }, s = (d: number, k = 12) => cl(d / k + 0.5), fy = [0, 1, 2].map((i) => 16 * wave(t, 1, i / 3));
const f = (x: number, y: number) => { let v = 0.1 + 0.07 * Math.sin(x / 130 + TAU * t) * Math.cos(y / 110 - TAU * t); const a = s(rb(x, y, 130, 170 + fy[0], 760, 460, 50)); if (a > 0) { let q = 0.34; const sx = 660, sy = 330 + fy[0], d = Math.hypot(x - sx, y - sy); if (d < 96) q = 1; const hl = 560 + fy[0] - 130 * Math.exp(-(((x - 380) / 150) ** 2)) - 80 * Math.exp(-(((x - 640) / 120) ** 2)) + 10 * Math.sin(x / 60 + TAU * t * 2); if (y > hl) q = 0.92; if (rb(x, y, 180, 226 + fy[0], 250, 30, 15) > 0) q = 1; v = lerp(v, q, a); } const b = s(rb(x, y, 560, 690 + fy[1], 480, 270, 44)); if (b > 0) { let q = 0.32; for (let i = 0; i < 6; i++) { const h = 60 + 120 * (0.5 + 0.5 * wave(t, 2, i * 0.17)); if (rb(x, y, 604 + i * 68, 914 + fy[1] - h, 44, h, 12) > 0) q = 1; } v = lerp(v, q, b); } const e = s(rb(x, y, 130, 690 + fy[2], 390, 270, 44)); if (e > 0) { let q = 0.32; const X = x - 325, Y = y - 825 - fy[2], r = Math.hypot(X, Y), an = mod(Math.atan2(Y, X) / TAU + 0.25); if (r < 104 && r > 62) q = an < 0.5 + 0.3 * wave(t, 1) ? 1 : 0.55; v = lerp(v, q, e); } return v; };
c.fillStyle = '#1b2fd0'; for (let j = -1; j < H / (g * 0.866) + 1; j++) for (let i = -1; i < W / g + 1; i++) { const x = i * g + (j % 2 ? g / 2 : 0), y = j * g * 0.866, r = Math.sqrt(f(x, y)) * g * 0.63; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
};
const Canvas = ({t}: {t: number}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true}) as any; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

export const U0325DuotoneDotsUI = () => { const t = useT(); return <><Canvas t={t} /></>; };
