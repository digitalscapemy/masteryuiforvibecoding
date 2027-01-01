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
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });

/** Geometri rata: dulang hantaran berhias berputar atas karusel, reben dan bunga bergoyang. */
const bg = (c: C) => { full(c, lg(c, 0, 0, 0, H, '#cdb9ea', '#e6d8f5')); for (let i = 0; i < 16; i++) { const a = Math.PI + (i / 16) * Math.PI; pg(c, [[960, 800], [960 + Math.cos(a) * 1400, 800 + Math.sin(a) * 1400], [960 + Math.cos(a + Math.PI / 16) * 1400, 800 + Math.sin(a + Math.PI / 16) * 1400]], i % 2 ? 'rgba(255,255,255,.16)' : 'rgba(255,255,255,0)'); } rr(c, 0, 800, W, 280, 0, '#9f83c9'); for (let j = 0; j < 7; j++) for (let i = 0; i < 26; i++) { const q = (i + j) % 2; pg(c, [[i * 80 - 40, 800 + j * 42], [i * 80, 800 + j * 42 - 21 + 21], [i * 80 + 40, 800 + j * 42 + 21], [i * 80, 800 + j * 42 + 42]], q ? '#957abf' : '#a98ed2'); } };
const bow = (c: C, x: number, y: number, s: number, h: string, h2: string, sw: number) => at(c, x, y, sw, s, () => { for (const k of [-1, 1]) { pf(c, `M0 0L${k * 20} 66L${k * 40} 54Z`, h2); pg(c, [[0, 0], [k * 54, -32], [k * 54, 30]], h); pg(c, [[k * 14, -3], [k * 54, -14], [k * 54, 12]], h2); } rr(c, -12, -12, 24, 24, 7, h2); });
const IT: ((c: C, t: number) => void)[] = [
  (c, t) => { rr(c, -58, -100, 116, 76, 8, '#ffffff'); rr(c, -58, -100, 116, 22, 8, '#e6d8f5'); rr(c, -64, -122, 128, 28, 8, '#b797e6'); rr(c, -10, -122, 20, 98, 0, '#f2b63a'); bow(c, 0, -124, 0.75, '#ffd06a', '#e09a22', 0.1 * wave(t, 2)); },
  (c, t) => { for (let r = 3; r >= 0; r--) { const n = 3 + r * 2; for (let i = 0; i < n; i++) { const a = Math.PI + ((i + 0.5) / n) * Math.PI; leaf(c, Math.cos(a) * r * 16, -34 - (3 - r) * 28, a + 0.05 * wave(t, 2, i * 0.2), 48, 19, r % 2 ? '#3fa36a' : '#6cc98a', '#d6f5dc'); } } for (let i = 0; i < 5; i++) el(c, -32 + i * 16, -38 - Math.abs(Math.sin(i * 1.3)) * 40, 9, 9, i % 2 ? '#ff8fb0' : '#ffffff'); el(c, 0, -156, 13, 13, '#ffd06a'); },
  (c) => { rr(c, -50, -74, 100, 50, 6, '#ffb3c8'); rr(c, -50, -74, 100, 16, 6, '#ffffff'); rr(c, -36, -112, 72, 40, 6, '#ffd3e0'); rr(c, -36, -112, 72, 13, 6, '#ffffff'); rr(c, -20, -142, 40, 32, 6, '#ffb3c8'); for (let i = 0; i < 5; i++) el(c, -40 + i * 20, -74, 8, 8, '#fff'); el(c, 0, -148, 11, 11, '#ff5f84'); },
  (c, t) => { rr(c, -46, -92, 42, 68, 8, '#8fd0ea'); rr(c, -38, -112, 26, 22, 5, '#f2b63a'); rr(c, -40, -70, 30, 26, 3, '#ffffff'); rr(c, 8, -74, 44, 50, 22, '#ff8fb0'); rr(c, 20, -92, 20, 20, 5, '#dfe5ee'); bow(c, 30, -48, 0.45, '#ffffff', '#e6d8f5', 0.12 * wave(t, 2, 0.3)); },
  (c) => { for (const [x, y, h] of [[-36, -44, '#ff6a5a'], [0, -46, '#7fd06a'], [36, -44, '#ff9f2e'], [-18, -76, '#ffc12e'], [18, -76, '#ff6a5a'], [0, -106, '#7fd06a']] as [number, number, string][]) { el(c, x, y, 23, 22, h); pf(c, `M${x - 14} ${y - 6}A16 16 0 0 1 ${x - 2} ${y - 16}L${x} ${y - 8}A10 10 0 0 0 ${x - 8} ${y - 4}Z`, 'rgba(255,255,255,.55)'); leaf(c, x, y - 20, -0.9, 20, 7, '#3fa36a'); } },
  (c, t) => { rr(c, -56, -56, 112, 32, 6, '#5a7fd0'); rr(c, -50, -84, 100, 30, 6, '#8fb0f0'); rr(c, -44, -110, 88, 28, 6, '#d6e2fa'); rr(c, -9, -110, 18, 86, 0, '#ffffff'); bow(c, 0, -112, 0.7, '#ffffff', '#c4d2f2', 0.1 * wave(t, 2, 0.6)); },
];
const draw = (c: C, t: number) => {
  const X = 960, Y = 800; el(c, X, Y + 76, 760, 84, 'rgba(60,36,100,.3)'); rr(c, X - 120, Y, 240, 70, 0, '#8a6bb8'); c.beginPath(); c.ellipse(X, Y + 24, 740, 92, 0, 0, Math.PI); c.lineTo(X - 740, Y - 6); c.ellipse(X, Y - 6, 740, 92, 0, Math.PI, 0, true); c.closePath(); c.fillStyle = '#b9c0d0'; c.fill(); for (let i = 0; i < 40; i++) { const a = (i / 40 + t / 20) * TAU; if (Math.sin(a) > 0) el(c, X + Math.cos(a) * 738, Y + 9 + Math.sin(a) * 92, 8 * Math.abs(Math.sin(a)) + 2, 9, i % 2 ? '#ffffff' : '#f2b63a'); } el(c, X, Y - 6, 740, 92, '#eef1f7'); el(c, X, Y - 6, 690, 82, '#d9def0'); el(c, X, Y - 6, 300, 34, '#c4cce4');
  const n = 12, L = arr(n, (i) => ({i, a: (i / n + t / 2) * TAU})).sort((a, b) => Math.sin(a.a) - Math.sin(b.a)); let mid = false; const col = () => { rr(c, X - 15, Y - 330, 30, 326, 6, '#c4cce4'); rr(c, X - 15, Y - 330, 11, 326, 5, '#ffffff'); el(c, X, Y - 330, 150, 26, '#b9c0d0'); el(c, X, Y - 338, 150, 26, '#eef1f7'); for (let i = 0; i < 11; i++) { const a = Math.PI + (i / 10) * Math.PI, b = wave(t, 1, i * 0.1) * 0.05; leaf(c, X, Y - 344, a + b, 120, 22, i % 2 ? '#6cc98a' : '#3fa36a'); } for (let i = 0; i < 15; i++) { const a = i * 2.4, r = Math.sqrt((i + 1) / 16) * 100, x = X + Math.cos(a) * r * 1.1, y = Y - 400 + Math.sin(a) * r * 0.66 + 3 * wave(t, 2, i * 0.2); for (let k = 0; k < 5; k++) el(c, x + Math.cos(k * 1.257 + i) * 15, y + Math.sin(k * 1.257 + i) * 15, 13, 13, ['#ffffff', '#d9bdf5', '#ff9fbe'][i % 3]); el(c, x, y, 8, 8, '#ffd06a'); } };
  for (const q of L) { const s = Math.sin(q.a), x = X + Math.cos(q.a) * 560, y = Y - 8 + s * 62; if (s > 0 && !mid) { mid = true; col(); } at(c, x, y, 0, 1.06 + 0.3 * s, () => { el(c, 0, 4, 86, 17, 'rgba(60,36,100,.22)'); pf(c, 'M-22 -18L22 -18L34 0L-34 0Z', '#aab2c6'); el(c, 0, -20, 92, 18, '#aab2c6'); el(c, 0, -26, 92, 18, '#ffffff'); el(c, 0, -26, 74, 13, '#e0d2f2'); for (let i = 0; i < 9; i++) { const a = (i / 8) * Math.PI; el(c, Math.cos(a) * 86, -24 + Math.sin(a) * 17, 7, 7, i % 2 ? '#b797e6' : '#f2b63a'); } IT[q.i % 6](c, t); }); } if (!mid) col();
  for (let i = 0; i < 16; i++) { const u = fr(t + i * 0.618), x = ((i * 293) % W) + 40 * Math.sin(u * 7 + i), y = -30 + 820 * u; at(c, x, y, u * 8 + i, 1 - sm(0.9, 1, u), () => pg(c, [[-12, 0], [0, -12], [12, 0], [0, 12]], ['#ffffff', '#b797e6', '#ffd06a'][i % 3])); }
};
export const C0487HantaranTrays: React.FC = () => <Cv draw={draw} bg={bg} />;
