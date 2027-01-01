import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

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
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const mx = (a: string, b: string, k: number) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const clip = (c: C, d: string, f: () => void) => { c.save(); c.clip(new Path2D(d)); f(); c.restore(); };

/** Gaya batik: cucuk satay berpusing atas bara, kipas anyaman mengipas, asap berbentuk awan mega mendung. */
const IN = '#1d2f57', SO = '#8a4a22', CRM = '#f6e7c6';
const mega = (c: C, x: number, y: number, s: number, cols: string[], f = 1) => at(c, x, y, 0, [s * f, s], () => cols.forEach((h, i) => { const k = 1 - i * 0.16; c.save(); c.translate(0, i * 5); c.scale(k, k); pf(c, 'M-260 60C-300 20 -260 -30 -210 -20C-220 -80 -130 -110 -90 -60C-80 -130 30 -150 60 -80C100 -120 190 -90 180 -30C240 -40 280 20 240 60C190 90 120 60 60 76C0 96 -60 60 -120 80C-170 96 -230 90 -260 60Z', h); c.restore(); }));
const bg = (c: C) => {
  full(c, IN); for (let y = -1; y < 9; y++) for (let x = -1; x < 17; x++) { const X = x * 124 + (y % 2) * 62, Y = y * 124; c.strokeStyle = 'rgba(120,150,205,.16)'; c.lineWidth = 3; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(X + [0, 62, 0, -62][i], Y + [-62, 0, 62, 0][i], 62, (i * Math.PI) / 2 + Math.PI / 4, (i * Math.PI) / 2 + (Math.PI * 3) / 4); c.stroke(); } for (let i = 0; i < 4; i++) el(c, X + Math.cos((i * Math.PI) / 2) * 13, Y + Math.sin((i * Math.PI) / 2) * 13, 9, 5, 'rgba(150,175,220,.17)', (i * Math.PI) / 2); }
  rr(c, 0, 960, W, 120, 0, SO); for (let i = 0; i < 40; i++) { pg(c, [[i * 50, 960], [i * 50 + 25, 1006], [i * 50 + 50, 960]], CRM); pg(c, [[i * 50 + 12, 960], [i * 50 + 25, 984], [i * 50 + 38, 960]], '#c9602a'); el(c, i * 50 + 50, 1040, 8, 8, CRM); } rr(c, 0, 948, W, 12, 0, CRM);
};
const draw = (c: C, t: number) => {
  for (let i = 0; i < 6; i++) { const u = fr(t + i / 6), s = (0.25 + 0.95 * u) * Math.sin(Math.PI * Math.min(1, u * 1.0)) ** 0.5, x = 1180 + Math.sin(i * 2.6) * 380 - 260 * u, y = 560 - 430 * u; if (s > 0.02) mega(c, x, y, s, ['#dfe9f7', '#a9c3e6', '#6f95cb', '#4269a6', '#27457c'], i % 2 ? 1 : -1); }
  const X0 = 560, X1 = 1840, Y = 700; pg(c, [[X0, Y], [X1, Y], [X1 - 40, Y + 230], [X0 + 40, Y + 230]], '#4b2413', CRM, 5); for (let i = 0; i < 12; i++) { const x = X0 + 90 + i * 100; el(c, x, Y + 165, 30, 22, CRM); el(c, x, Y + 165, 21, 14, '#c9602a'); el(c, x, Y + 165, 9, 6, CRM); } for (const x of [X0 + 90, X1 - 90]) pg(c, [[x - 24, Y + 230], [x + 24, Y + 230], [x + 14, Y + 262], [x - 14, Y + 262]], '#4b2413');
  pg(c, [[X0 + 14, Y + 6], [X1 - 14, Y + 6], [X1 - 30, Y + 110], [X0 + 30, Y + 110]], '#2a0f08'); for (let i = 0; i < 54; i++) { const g = 0.5 + 0.5 * wave(t, 2 + (i % 3), i * 0.37), x = X0 + 60 + i * 22, y = Y + 40 + ((i * 29) % 52); el(c, x, y, 21, 15, mx('#6a1d0e', '#ff7a26', g), i); el(c, x, y, 9, 6, mx('#a8351a', '#ffe08a', g), i); }
  for (let i = 0; i < 30; i++) { const h = 30 + 34 * (0.5 + 0.5 * wave(t, 5, i * 0.31)), x = X0 + 60 + i * 40; pf(c, `M${x - 11} ${Y + 40}C${x - 13} ${Y + 40 - h * 0.6} ${x + 5} ${Y + 40 - h * 0.6} ${x} ${Y + 40 - h}C${x + 16} ${Y + 40 - h * 0.5} ${x + 15} ${Y + 34} ${x + 11} ${Y + 40}Z`, i % 2 ? '#ffb03a' : '#f0662a'); }
  for (let i = 0; i < 15; i++) { const x = X0 + 78 + i * 80, p = t * (i % 2 ? 1 : -1) * 2 + i * 0.21; ln(c, [[x - 24, Y + 330], [x + 22, Y - 120]], '#3a1a0c', 11); ln(c, [[x - 24, Y + 330], [x + 22, Y - 120]], '#e9c98a', 6); for (let k = 0; k < 4; k++) { const u = 0.5 + k * 0.125, q = x - 24 + 46 * u, w = Y + 330 - 450 * u; at(c, q, w, 0.1, 1, () => { rr(c, -30, -26, 60, 52, 20, '#3a1a0c'); rr(c, -26, -22, 52, 44, 17, k % 2 ? '#c9742c' : '#b35c22'); c.save(); c.beginPath(); c.roundRect(-26, -22, 52, 44, 17); c.clip(); for (let j = 0; j < 3; j++) { const a = TAU * (p + j / 3 + k * 0.1), z = Math.cos(a), sx = Math.sin(a) * 28; if (z > 0) { el(c, sx, -4, 10 * z, 15, '#e9a04a'); el(c, sx, -4, 4 * z, 7, CRM); } } c.restore(); }); } }
  // kipas anyaman
  const a = -0.45 + 0.34 * wave(t, 5); at(c, 420, 800, a, 1, () => { ln(c, [[-190, 120], [0, 0]], '#3a1a0c', 30); ln(c, [[-190, 120], [0, 0]], '#c98a46', 18); c.rotate(-0.55); pf(c, 'M0 20C-40 -100 30 -230 170 -220C300 -210 330 -70 250 20C180 90 60 90 0 20Z', CRM); clip(c, 'M14 16C-20 -90 40 -208 168 -200C284 -192 308 -70 236 8C172 68 66 70 14 16Z', () => { c.fillStyle = '#c9602a'; c.fillRect(-60, -260, 420, 380); for (let x = 0; x < 15; x++) for (let y = 0; y < 13; y++) { const q = (x + y) % 2; rr(c, -40 + x * 26, -240 + y * 26, q ? 24 : 24, 24, 4, q ? '#e9c98a' : x % 3 ? '#a8481e' : IN); } }); });
};
export const C0423SatayCharcoal: React.FC = () => <Cv draw={draw} bg={bg} />;
