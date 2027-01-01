import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const mk = (f: (c: C) => void, w = W, h = H, s = 2) => { const k = document.createElement('canvas'); k.width = w * s; k.height = h * s; const c = k.getContext('2d', {willReadFrequently: true})!; c.scale(s, s); f(c); return k; };
const Cv: React.FC<{draw: (c: C, t: number) => void; bg?: (c: C) => void}> = ({draw, bg}) => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), base = useMemo(() => (bg ? mk(bg) : null), [bg]);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true, alpha: false})! as C;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    if (base) c.drawImage(base, 0, 0);
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.save(); draw(c, t); c.restore();
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
type Stop = string | [number, string];
const st = (g: CanvasGradient, s: Stop[]) => { s.forEach((q, i) => (typeof q === 'string' ? g.addColorStop(s.length > 1 ? i / (s.length - 1) : 0, q) : g.addColorStop(q[0], q[1]))); return g; };
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: Stop[]) => st(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** Jasad putaran tampak depan: prof [jejari, y]; col = gradien melintang; ry = nisbah elips. */
const lathe = (c: C, x: number, prof: number[][], col: Stop[], ry = 0.16) => {
  const R = Math.max(...prof.map((p) => p[0])), a = prof[0], z = prof[prof.length - 1];
  c.beginPath(); c.moveTo(x - a[0], a[1]); prof.forEach((p) => c.lineTo(x - p[0], p[1])); c.ellipse(x, z[1], z[0], z[0] * ry, 0, Math.PI, 0, true); [...prof].reverse().forEach((p) => c.lineTo(x + p[0], p[1])); c.closePath();
  c.fillStyle = lg(c, x - R, 0, x + R, 0, ...col); c.fill();
};
/** Licinkan profil (Catmull-Rom). */
const crv = (p: number[][], n = 10) => { const o: number[][] = []; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], d = p[i + 1], e = p[Math.min(p.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const u = k / n; o.push(b.map((_, j) => 0.5 * (2 * b[j] + (d[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * u * u + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * u * u * u))); } } o.push(p[p.length - 1]); return o; };

/** Orb pelancaran plasma di atas pedestal: kilat elektrik bergerak dalam sfera dan cincin cahaya berputar. */
const X = 1300, Y = 440, R = 210; const bg = (c: C) => { full(c, rg(c, X, 460, 1250, '#2a1c66', '#120c34', '#05030f')); const r = mulberry32(4); for (let i = 0; i < 90; i++) el(c, r() * W, r() * 800, 1 + r() * 2, 1 + r() * 2, `rgba(200,190,255,${r() * 0.5})`); c.fillStyle = lg(c, 0, 880, 0, H, '#1c1448', '#070416'); c.fillRect(0, 880, W, 200); rr(c, 0, 878, W, 5, 0, 'rgba(150,120,255,.5)'); for (let i = -12; i < 13; i++) ln(c, [[X + i * 90, 880], [X + i * 260, H]], 'rgba(140,120,255,.17)', 2); for (let i = 0; i < 5; i++) ln(c, [[0, 900 + i * i * 11], [W, 900 + i * i * 11]], 'rgba(140,120,255,.14)', 2); };
const draw = (c: C, t: number) => {
  c.save(); c.translate(X, 930); c.scale(1, 0.24); for (let i = 0; i < 4; i++) { const u = fr(t * 2 + i / 4); es(c, 0, 0, 200 + 620 * u, 200 + 620 * u, ca('#8f7aff', 0.6 * (1 - u)), 9); } glow(c, 0, 0, 620, '#6a5aff', 0.6); c.restore(); lathe(c, X, [[190, 900], [210, 930], [210, 950]], ['#16103a', '#5f4ab8', '#b9a8ff', '#4a3898', '#120c30'], 0.18); lathe(c, X, crv([[150, 690], [104, 712], [92, 800], [120, 880], [176, 906]], 8), ['#120c30', [0.15, '#4a3a98'], [0.32, '#cfc4ff'], [0.46, '#5f4ab8'], [0.8, '#2a1f66'], '#0e0926'], 0.16); el(c, X, 690, 150, 24, '#cfc4ff'); el(c, X, 690, 132, 19, '#3a2c88'); glow(c, X, 680, 200, '#9fd0ff', 0.7); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI; el(c, X - Math.cos(a) * 112, 800 + Math.sin(a) * 17, 5, 5, mx('#3a2c88', '#bff0ff', Math.max(0, wave(t, 3, i / 12)))); }
  glow(c, X, Y, 560, '#6a6aff', 0.5 + 0.05 * wave(t, 3)); const ring = (rr0: number, tl: number, rot: number, h: string, front: boolean) => { const P = arr(91, (i) => { const a = (i / 90) * TAU + rot, x = Math.cos(a) * rr0, z = Math.sin(a) * rr0; return [X + x * Math.cos(tl) - z * 0.24 * Math.sin(tl), Y + x * Math.sin(tl) + z * 0.24 * Math.cos(tl), z, i]; }); for (let i = 0; i < 90; i++) { if (P[i][2] > 0 !== front) continue; const k = 0.5 + 0.5 * Math.sin((i / 90) * TAU * 3), q = (i % 15 < 11 ? 1 : 0.12); ln(c, [P[i], P[i + 1]], ca(h, 0.2 * q), 17); ln(c, [P[i], P[i + 1]], ca(mx(h, '#ffffff', 0.4 * k), 0.95 * q), 5); } for (let i = 0; i < 3; i++) { const p = P[i * 30]; if (p[2] > 0 === front) { glow(c, p[0], p[1], 44, h, 0.9); el(c, p[0], p[1], 7, 7, '#ffffff'); } } }; ring(330, -0.28, TAU * t, '#5fd6ff', false); ring(290, 0.4, -TAU * t, '#c07aff', false);
  el(c, X, Y, R, R, rg(c, X - 60, Y - 70, R * 1.5, 'rgba(120,110,255,.42)', 'rgba(50,30,140,.55)', 'rgba(190,170,255,.34)')); c.save(); c.beginPath(); c.arc(X, Y, R - 3, 0, TAU); c.clip(); c.globalCompositeOperation = 'lighter'; for (let b = 0; b < 11; b++) { const a = (b / 11) * TAU + 0.6 * Math.sin(TAU * t + b * 1.9) + 0.25 * Math.sin(TAU * 2 * t + b), P = arr(17, (i) => { const u = i / 16, w = Math.sin(Math.PI * Math.min(1, u * 1.2)) * 30; return [X + Math.cos(a) * R * u + Math.cos(a + 1.57) * w * (Math.sin(u * 9 + TAU * 5 * t + b * 2) + 0.6 * Math.sin(u * 21 - TAU * 8 * t + b)), Y + Math.sin(a) * R * u + Math.sin(a + 1.57) * w * (Math.sin(u * 9 + TAU * 5 * t + b * 2) + 0.6 * Math.sin(u * 21 - TAU * 8 * t + b))]; }); const h = b % 3 ? '#8a7aff' : '#5fd6ff'; ln(c, P, ca(h, 0.16), 19); ln(c, P, ca(h, 0.4), 8); ln(c, P, ca('#ffffff', 0.85), 2.6); glow(c, P[16][0], P[16][1], 46, h, 0.9); } glow(c, X, Y, 110, '#ffffff', 0.9); c.restore(); es(c, X, Y, R, R, 'rgba(210,200,255,.85)', 4); el(c, X - 84, Y - 110, 50, 24, 'rgba(255,255,255,.4)', -0.65); es(c, X, Y, R - 13, R - 13, 'rgba(255,255,255,.34)', 7, 0, 0.5, 1.3);
  ring(330, -0.28, TAU * t, '#5fd6ff', true); ring(290, 0.4, -TAU * t, '#c07aff', true); for (let i = 0; i < 46; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618), a = i * 2.4, r = R + 30 + 430 * (1 - u); el(c, X + Math.cos(a + u * 2) * r, Y + Math.sin(a + u * 2) * r * 0.8, 2.8, 2.8, ca('#bfe0ff', 0.9 * Math.sin(Math.PI * u))); }
};
export const C0517LaunchOrb: React.FC = () => <Cv draw={draw} bg={bg} />;
