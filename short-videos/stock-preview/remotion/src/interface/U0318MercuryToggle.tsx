import {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); };

const draw = (c: any, t: number) => {
const k = hold(t, 0.12, 0.36, 0.6, 0.84), v = (hold(t + 0.01, 0.12, 0.36, 0.6, 0.84) - hold(t - 0.01, 0.12, 0.36, 0.6, 0.84)) * 6, X0 = 420, Y0 = 430, TW2 = 1080, TH = 360; let g: any = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b0c10'); g.addColorStop(0.7, '#17191f'); g.addColorStop(1, '#08090c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
const A = [lerp(70, 255, k), lerp(78, 44, k), lerp(96, 52, k)].map(Math.round); g = c.createRadialGradient(960, 610, 100, 960, 610, 900); g.addColorStop(0, `rgba(${A},${0.16 + 0.2 * k})`); g.addColorStop(1, `rgba(${A},0)`); c.fillStyle = g; c.fillRect(0, 0, W, H);
for (let i = 12; i > 0; i--) { c.fillStyle = 'rgba(0,0,0,.06)'; rr(c, X0 - i * 4, Y0 - i * 3 + 36, TW2 + i * 8, TH + i * 6, 180 + i * 3); c.fill(); } g = c.createLinearGradient(0, Y0 - 20, 0, Y0 + TH + 20); g.addColorStop(0, '#3a3e49'); g.addColorStop(1, '#14161b'); c.fillStyle = g; rr(c, X0 - 18, Y0 - 18, TW2 + 36, TH + 36, 198); c.fill(); c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 3; c.stroke(); g = c.createLinearGradient(0, Y0, 0, Y0 + TH); g.addColorStop(0, `rgb(${A.map((q) => Math.round(q * 0.28))})`); g.addColorStop(1, `rgb(${A.map((q) => Math.round(q * 0.75))})`); c.fillStyle = g; rr(c, X0, Y0, TW2, TH, 180); c.fill(); c.save(); rr(c, X0, Y0, TW2, TH, 180); c.clip(); for (let i = 0; i < 8; i++) { c.strokeStyle = `rgba(0,0,0,${0.16 - i * 0.018})`; c.lineWidth = 12 + i * 10; rr(c, X0 - 4, Y0 - 8, TW2 + 8, TH + 30, 184); c.stroke(); }
const x = lerp(X0 + 185, X0 + TW2 - 185, k), y = Y0 + 180, sp = Math.abs(v), R = 150, pts2 = (s: number) => Array.from({length: 90}, (_, i) => { const a = i / 90, cs = Math.cos(TAU * a), sn = Math.sin(TAU * a), tr = -Math.sign(v) * cs > 0 ? 1 + sp * 1.15 * (-Math.sign(v) * cs) ** 2.2 : 1 + sp * 0.12, w = 1 + 0.018 * Math.sin(TAU * (3 * a + 5 * t)) + 0.05 * sp * Math.sin(TAU * (5 * a + 8 * t)); return [x + R * s * cs * tr * w, y + R * s * sn * (1 - sp * 0.3 * Math.abs(cs)) * w]; }); const dr = (s: number, dx = 0, dy = 0) => { c.beginPath(); pts2(s).forEach((p, i) => i ? c.lineTo(p[0] + dx, p[1] + dy) : c.moveTo(p[0] + dx, p[1] + dy)); c.closePath(); };
for (let i = 8; i > 0; i--) { c.fillStyle = 'rgba(0,0,0,.07)'; dr(1 + i * 0.016, 8, 22); c.fill(); } const ST = [[0, '#ffffff'], [0.18, '#dfe5ee'], [0.34, '#6c7686'], [0.46, '#15181f'], [0.53, '#f6faff'], [0.66, '#98a4b6'], [0.82, '#2b313c'], [1, '#c9d2df']] as any[]; for (let i = 0; i < 28; i++) { const q = 1 - i / 28, lg = c.createLinearGradient(x - 50, y - R, x + 50, y + R), s = 0.07 * Math.sin(TAU * (t * 3 + q * 0.8)) + (1 - q) * 0.13; ST.forEach(([o, h]) => lg.addColorStop(cl(o + (o > 0 && o < 1 ? s : 0)), h)); c.fillStyle = lg; c.globalAlpha = i ? 0.33 : 1; dr(q); c.fill(); } c.globalAlpha = 1; c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 3.5; dr(0.985); c.stroke(); c.fillStyle = 'rgba(255,255,255,.95)'; c.beginPath(); c.ellipse(x - 48, y - 78, 42, 17, -0.5, 0, TAU); c.fill();
for (let i = 0; i < 5; i++) { const q = mod(k * 1 - 0.1 - i * 0.045, 1), dx = lerp(X0 + 185, X0 + TW2 - 185, cl(k - Math.sign(v) * (0.2 + i * 0.06) * Math.min(1, sp * 1.4))), r = (22 - i * 3.4) * Math.min(1, sp * 1.6); if (r > 1) { const l = c.createRadialGradient(dx - r * 0.3, y - r * 0.4 + 60 * Math.sin(i * 2), 1, dx, y + 60 * Math.sin(i * 2), r); l.addColorStop(0, '#fff'); l.addColorStop(0.5, '#8f9bad'); l.addColorStop(1, '#1c2028'); c.fillStyle = l; c.beginPath(); c.arc(dx, y + 60 * Math.sin(i * 2), r, 0, TAU); c.fill(); } } c.restore();
c.strokeStyle = 'rgba(255,255,255,.16)'; c.lineWidth = 5; c.beginPath(); c.moveTo(X0 + 190, Y0 - 8); c.lineTo(X0 + TW2 - 190, Y0 - 8); c.stroke();
};
const Canvas = ({t}: {t: number}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true}) as any; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

export const U0318MercuryToggle = () => { const t = useT(); return <><Canvas t={t} /></>; };
