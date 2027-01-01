import {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const rr = (c: any, x: number, y: number, w: number, h: number, r: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); };

const r0 = mulberry32(31), BR = Array.from({length: 46}, (_, i) => ({o: (i / 45 - 0.5) * 2, w: 2 + r0() * 7, e: 0.72 + r0() * 0.3, a: 0.35 + r0() * 0.6, ph: r0(), g: r0()})), SP = Array.from({length: 46}, () => [r0(), r0(), r0() ** 3]), FB = Array.from({length: 420}, () => [r0() * 1920, r0() * 1080, r0() * 3.14, 20 + r0() * 60]);
const draw = (c: any, t: number) => {
const g = c.createRadialGradient(960, 520, 100, 960, 540, 1150); g.addColorStop(0, '#fbf6ea'); g.addColorStop(1, '#e6dac0'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.lineCap = 'round'; c.strokeStyle = 'rgba(150,120,70,.09)'; c.lineWidth = 2; for (const [x, y, a, l] of FB) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + 6, y + Math.sin(a) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); }
const m = mod(t), cx = 960, cy = 540, R = 330, one = (q: number, al: number) => { if (q <= 0 || al <= 0) return; const Q = 1 - (1 - q) ** 1.5; for (const b of BR) { const len = Math.min(Q, b.e) * 0.94; if (len <= 0) continue; c.strokeStyle = `rgba(24,20,20,${b.a * al})`; const n = Math.ceil(len * 90); let pen = false; c.lineWidth = b.w; c.beginPath(); for (let i = 0; i <= n; i++) { const k = len * i / n, wd = 34 * (0.75 + 0.5 * Math.sin(k * 5 + 0.6)) * (1 - 0.45 * k) * Math.min(1, k * 24 + 0.35), r = R + b.o * wd + 9 * Math.sin(k * 7), a = -0.2 + k, dry = k > 0.55 && Math.sin(k * 60 + b.ph * 40) * 0.5 + 0.5 < (k - 0.55) * 1.7 * b.g + 0.05; const p = pol(cx, cy, r, a); if (dry) { pen = false; continue; } if (!pen) { c.moveTo(p[0], p[1]); pen = true; } else c.lineTo(p[0], p[1]); } c.stroke(); }
for (const [a, d, s] of SP) { const k = a * 0.94; if (Q < k) continue; const e = Math.min(1, (Q - k) * 9), p = pol(cx, cy, R + (d - 0.5) * 210 * (0.5 + 0.5 * e), -0.2 + k); c.fillStyle = `rgba(24,20,20,${0.75 * al})`; c.beginPath(); c.arc(p[0], p[1], (1.5 + s * 13) * e, 0, TAU); c.fill(); } };
one(cl((m - 0.04) / 0.5), 1 - seg(m, 0.8, 0.97)); const q2 = cl((m - 0.04) / 0.5), Q = 1 - (1 - q2) ** 1.5, hp = pol(cx, cy, R + 9 * Math.sin(Q * 0.94 * 7), -0.2 + Q * 0.94), up = m < 0.04 ? 1 - m / 0.04 : m > 0.54 ? es((m - 0.54) / 0.08) : 0, ba = m > 0.64 && m < 0.9 ? 0 : 1 - (m > 0.54 ? seg(m, 0.56, 0.64) : 0) - 0; const al2 = m >= 0.9 ? seg(m, 0.9, 0.98) : ba;
const fa = m > 0.9 ? pol(cx, cy, R, -0.2) : hp; c.save(); c.globalAlpha = al2; c.fillStyle = 'rgba(40,30,20,.16)'; c.beginPath(); c.ellipse(fa[0] + 90 + up * 40, fa[1] + 60 + up * 40, 90, 26, 0.6, 0, TAU); c.fill(); c.translate(fa[0], fa[1] - up * 70); c.rotate(0.62 + 0.08 * Math.sin(Q * 9)); c.fillStyle = '#1c1716'; c.beginPath(); c.moveTo(0, 6); c.bezierCurveTo(-34, -40, -30, -96, -20, -124); c.lineTo(20, -124); c.bezierCurveTo(30, -96, 34, -40, 0, 6); c.fill(); c.fillStyle = '#c9a25a'; rr(c, -22, -164, 44, 44, 6); c.fill(); const w = c.createLinearGradient(-20, 0, 20, 0); w.addColorStop(0, '#7a3b22'); w.addColorStop(0.4, '#c27650'); w.addColorStop(1, '#5c2a17'); c.fillStyle = w; rr(c, -18, -470, 36, 310, 16); c.fill(); c.restore();
c.fillStyle = '#b8301f'; rr(c, 1560, 800, 74, 74, 10); c.fill(); c.strokeStyle = '#fbf6ea'; c.lineWidth = 6; c.strokeRect(1578, 818, 38, 38); c.fillStyle = '#fbf6ea'; c.fillRect(1590, 830, 14, 14);
};
const Canvas = ({t}: {t: number}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true}) as any; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

export const U0274InkRingLoader = () => { const t = (useT() + 0.6) % 1; return <><Canvas t={t} /></>; };
