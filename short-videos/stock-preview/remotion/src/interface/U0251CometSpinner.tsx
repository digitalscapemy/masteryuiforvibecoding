import {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, wave, useT, W} from '../lib';
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];

const r0 = mulberry32(5), pt = Array.from({length: 420}, () => [r0(), r0(), r0(), r0()]);
const draw = (c: any, t: number) => {
const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#030815'); g.addColorStop(0.62, '#0a1f3d'); g.addColorStop(0.63, '#06162c'); g.addColorStop(1, '#02060f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
const cx = 1180, cy = 430, R = 250, hz = 690; const glow = (x: number, y: number, r: number, a: number, col = '120,210,255') => { const q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${col},${a})`); q.addColorStop(0.35, `rgba(${col},${a * 0.3})`); q.addColorStop(1, `rgba(${col},0)`); c.fillStyle = q; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
glow(cx, cy, 620, 0.16); const ring = (fy: (y: number) => number, al: number, wob: number) => { for (let i = 0; i < 260; i++) { const k = i / 260, a = t * 3 - k * 0.72, p = pol(cx, cy, R, a), y = fy(p[1]), s = (1 - k) ** 1.5; c.fillStyle = `rgba(${Math.round(lerp(60, 235, s))},${Math.round(lerp(140, 250, s))},255,${al * s})`; c.beginPath(); c.arc(p[0] + wob * Math.sin(y * 0.09 + TAU * t * 4), y, 3 + 17 * s, 0, TAU); c.fill(); } for (const [a, b, d, e] of pt) { const u = mod(t * 3 + a), h = mod(u - a * 0), life = mod(t * 6 + b), ang = t * 3 - life * 0.16 - d * 0.03, rr2 = R + (e - 0.5) * 90 * life, p = pol(cx, cy, rr2, ang); c.fillStyle = `rgba(190,235,255,${al * (1 - life) * 0.8})`; c.fillRect(p[0], fy(p[1]), 3.4, 3.4); } };
c.strokeStyle = 'rgba(120,190,255,.1)'; c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.stroke(); ring((y) => y, 1, 0); const h = pol(cx, cy, R, t * 3); glow(h[0], h[1], 190, 0.75); glow(h[0], h[1], 46, 1, '240,252,255');
c.save(); c.beginPath(); c.rect(0, hz, W, H - hz); c.clip(); ring((y) => hz + (hz - y) * 0.62 + 20, 0.34, 9); glow(h[0], hz + (hz - h[1]) * 0.62 + 20, 150, 0.35);
for (let i = 0; i < 6; i++) { const q = mod(t * 2 + i / 6), rx = 80 + q * 760; c.strokeStyle = `rgba(150,215,255,${0.34 * (1 - q) * Math.min(1, q * 6)})`; c.lineWidth = 3.5 * (1 - q) + 0.6; c.beginPath(); c.ellipse(cx, hz + 130, rx, rx * 0.2, 0, 0, TAU); c.stroke(); }
for (let i = 0; i < 44; i++) { const y = hz + 6 + (i / 44) ** 1.7 * 390, w = 60 + 200 * mod(i * 0.618), x = mod(i * 0.382) * W + 30 * wave(t, 1, i / 9); c.fillStyle = `rgba(160,215,255,${0.05 + 0.05 * wave(t, 2, i / 7)})`; c.fillRect(x - w / 2, y, w, 2.2); } c.restore();
for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(200,230,255,${0.25 + 0.2 * wave(t, 2, i / 11)})`; c.beginPath(); c.arc(mod(i * 0.618) * W, mod(i * 0.413) * 640, 1 + (i % 3) * 0.7, 0, TAU); c.fill(); }
};
const Canvas = ({t}: {t: number}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true}) as any; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

export const U0251CometSpinner = () => { const t = useT(); return <><Canvas t={t} /></>; };
