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
type Stop = string | [number, string];
const st = (g: CanvasGradient, s: Stop[]) => { s.forEach((q, i) => (typeof q === 'string' ? g.addColorStop(s.length > 1 ? i / (s.length - 1) : 0, q) : g.addColorStop(q[0], q[1]))); return g; };
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: Stop[]) => st(c.createLinearGradient(x0, y0, x1, y1), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k: number) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Mid-century: penggelek hot dog diner, sosej berpusing, lampu pemanas dan jam starburst. */
const bg = (c: C) => {
  full(c, '#2b8a8a'); for (let i = 0; i < 12; i++) rr(c, i * 168, 0, 84, 620, 0, '#319696'); for (const [x, y, s, h] of [[230, 210, 1, '#f2b63a'], [560, 110, 0.6, '#f7e7c6'], [1660, 130, 0.7, '#e2703a'], [1000, 90, 0.5, '#f2b63a']] as [number, number, number, string][]) for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI; ln(c, [[x - Math.cos(a) * 90 * s * (i % 2 ? 0.6 : 1), y - Math.sin(a) * 90 * s * (i % 2 ? 0.6 : 1)], [x + Math.cos(a) * 90 * s * (i % 2 ? 0.6 : 1), y + Math.sin(a) * 90 * s * (i % 2 ? 0.6 : 1)]], h, 6); }
  rr(c, 0, 930, W, 150, 0, '#e2703a'); rr(c, 0, 930, W, 20, 0, '#f7e7c6'); for (let i = 0; i < 24; i++) pg(c, [[i * 80 + 40, 975], [i * 80 + 66, 1015], [i * 80 + 40, 1055], [i * 80 + 14, 1015]], i % 2 ? '#c9562a' : '#f2b63a');
};
const draw = (c: C, t: number) => {
  // jam starburst
  for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU; ln(c, [[1400 + Math.cos(a) * 76, 210 + Math.sin(a) * 76], [1400 + Math.cos(a) * (i % 2 ? 128 : 164), 210 + Math.sin(a) * (i % 2 ? 128 : 164)]], '#8a4a2a', 9); el(c, 1400 + Math.cos(a) * (i % 2 ? 128 : 164), 210 + Math.sin(a) * (i % 2 ? 128 : 164), i % 2 ? 7 : 12, i % 2 ? 7 : 12, i % 2 ? '#f7e7c6' : '#f2b63a'); } el(c, 1400, 210, 80, 80, '#f7e7c6'); es(c, 1400, 210, 80, 80, '#8a4a2a', 9); ln(c, [[1400, 210], [1400 + 54 * Math.sin(TAU * t), 210 - 54 * Math.cos(TAU * t)]], '#e2703a', 7); ln(c, [[1400, 210], [1370, 180]], '#3a2a2a', 9); el(c, 1400, 210, 9, 9, '#3a2a2a');
  const X0 = 330, X1 = 1590; pg(c, [[X0 - 60, 900], [X1 + 60, 900], [X1 + 20, 500], [X0 - 20, 500]], '#f7e7c6'); rr(c, X0 - 76, 880, X1 - X0 + 152, 62, 20, '#8a4a2a'); rr(c, X0 - 76, 880, X1 - X0 + 152, 16, 8, '#b56a3c'); for (let i = 0; i < 3; i++) { el(c, X1 - 20 - i * 80, 918, 15, 15, ['#f2b63a', '#e2703a', '#f7e7c6'][i]); } rr(c, X0, 905, 300, 24, 12, '#5a2e1a'); for (let i = 0; i < 9; i++) el(c, X0 + 24 + i * 31, 917, 7, 7, mx('#7a3c20', '#ffcf5a', 0.5 + 0.5 * wave(t, 3, -i / 9)));
  for (const s of [-1, 1]) pg(c, [[s < 0 ? X0 - 60 : X1 + 60, 900], [s < 0 ? X0 - 20 : X1 + 20, 500], [s < 0 ? X0 + 14 : X1 - 14, 500], [s < 0 ? X0 - 14 : X1 + 14, 900]], '#d0c09c');
  for (let r = 0; r < 7; r++) {
    const k = r / 6, y = 540 + k * 318, h = 30 + 14 * k, x0 = X0 + 8 - 24 * k, x1 = X1 - 8 + 24 * k; rr(c, x0, y - h / 2, x1 - x0, h, h / 2, lg(c, 0, y - h / 2, 0, y + h / 2, '#6f8a90', '#f4fafa', '#a8bcc0', '#4f666c')); c.save(); c.beginPath(); c.roundRect(x0, y - h / 2, x1 - x0, h, h / 2); c.clip(); for (let j = 0; j < 3; j++) { const a = TAU * (t * 2 + j / 3), z = Math.cos(a); if (z > 0) ln(c, [[x0, y - Math.sin(a) * h * 0.5], [x1, y - Math.sin(a) * h * 0.5]], `rgba(60,90,98,${0.45 * z})`, 3); } c.restore();
  }
  for (let r = 0; r < 6; r++) {
    const k = r / 6, y = 540 + k * 318;
    for (let q = 0; q < 3; q++) { const w = 330 + 20 * k, cx = (X0 + X1) / 2 + (q - 1) * (396 + 14 * k), cy = y + 26 + 3 * k, hh = 50 + 10 * k; rr(c, cx - w / 2 + 5, cy - hh / 2 + 10, w, hh, hh / 2, 'rgba(50,20,10,.3)'); rr(c, cx - w / 2, cy - hh / 2, w, hh, hh / 2, '#a83c22'); rr(c, cx - w / 2, cy - hh / 2, w, hh * 0.72, hh * 0.36, '#d0562e'); c.save(); c.beginPath(); c.roundRect(cx - w / 2, cy - hh / 2, w, hh, hh / 2); c.clip(); for (let j = 0; j < 3; j++) { const a = TAU * (-t * 2 + j / 3 + r * 0.14 + q * 0.2), z = Math.cos(a); if (z > 0) for (let m = -3; m < 4; m++) ln(c, [[cx + m * 42 - 13, cy + Math.sin(a) * hh * 0.5 + 6 * z], [cx + m * 42 + 13, cy + Math.sin(a) * hh * 0.5 - 6 * z]], `rgba(84,24,14,${z})`, 8 * z + 1); } c.restore(); rr(c, cx - w / 2 + 24, cy - hh * 0.36, w - 60, 7, 4, '#ff9a6a'); }
  }
  rr(c, X0 - 50, 440, X1 - X0 + 100, 44, 22, '#e2703a'); rr(c, X0 - 20, 480, X1 - X0 + 40, 10, 5, '#ffdf8a'); for (const x of [X0 - 30, X1 + 14]) rr(c, x, 470, 16, 60, 4, '#8a4a2a');
  for (let i = 0; i < 8; i++) { const u = fr(t * 2 + i / 8), x = 420 + i * 155; ps(c, `M${x} ${430 - u * 100}c-16 -18 16 -32 0 -52c-14 -18 10 -26 6 -38`, ca('#f7e7c6', 0.85 * Math.sin(Math.PI * u)), 7); }
};
export const C0428HotDogRoller: React.FC = () => <Cv draw={draw} bg={bg} />;
