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
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };
const clip = (c: C, d: string, f: () => void) => { c.save(); c.clip(new Path2D(d)); f(); c.restore(); };
/** Titik halftone dalam segi empat: saiz = f(x,y). */
const ht = (c: C, x0: number, y0: number, w: number, h: number, g: number, f: (x: number, y: number) => number, col: string) => { c.fillStyle = col; for (let j = 0; j * g * 0.866 <= h; j++) for (let i = 0; i * g <= w + g; i++) { const x = x0 + i * g + (j % 2 ? g / 2 : 0), y = y0 + j * g * 0.866, q = f(x, y); if (q > 0.3) { c.beginPath(); c.arc(x, y, q, 0, TAU); c.fill(); } } };

/** Pop art: gabus melayang dari botol, buih menyembur dan bintang letupan berdenyut. */
const K = '#1b1020';
const bg = (c: C) => { full(c, '#ff6fae'); };
const draw = (c: C, t: number) => {
  const OX = 640, OY = 560; for (let i = 0; i < 20; i++) { const a = ((i + t * 2) / 20) * TAU; if (i % 2) pg(c, [[OX, OY], [OX + Math.cos(a) * 2000, OY + Math.sin(a) * 2000], [OX + Math.cos(a + TAU / 20) * 2000, OY + Math.sin(a + TAU / 20) * 2000]], '#ffd23f'); } ht(c, 0, 0, W, H, 34, (x, y) => Math.max(0, 12 - Math.hypot(x - OX, y - OY) / 62), '#ffffff'); ht(c, 900, 0, 1020, H, 34, (x) => (x - 1100) / 70, '#ff4f98');
  const p = fr(t * 2 + 0.45), b = 1 + 0.16 * Math.exp(-p * 9) + 0.02 * wave(t, 8), jit = 7 * Math.exp(-p * 7) * Math.sin(p * 90);
  at(c, OX + 30, OY - 130, 0.1 * wave(t, 2), b, () => { star(c, 10, 14, 330, 0.66, 13, 0, K); star(c, 0, 0, 322, 0.66, 13, 0, K); star(c, 0, 0, 306, 0.66, 13, 0, '#ffffff'); star(c, 0, 0, 244, 0.68, 13, 0, '#3fc4f2'); ht(c, -230, -230, 460, 460, 24, (x, y) => (Math.hypot(x, y) < 175 ? (y + 230) / 50 : 0), '#1c93cf'); });
  at(c, OX - 150 + jit, OY + 300, 0.5, 1.14, () => { const B = 'M-112 420L-112 40C-112 -60 -48 -96 -44 -190L-44 -300L44 -300L44 -190C48 -96 112 -60 112 40L112 420Z'; pf(c, B, '#1f9a5c'); clip(c, B, () => { rr(c, 34, -320, 100, 800, 0, '#136b40'); rr(c, -92, 20, 26, 400, 13, '#8ff0b4'); ht(c, 0, -60, 120, 500, 20, (x) => x / 14, '#0d4a2c'); rr(c, -130, 110, 260, 190, 0, '#fff3d0'); rr(c, -130, 110, 260, 20, 0, '#ffd23f'); rr(c, -130, 280, 260, 20, 0, '#ffd23f'); star(c, 0, 206, 56, 0.45, 5, 0, '#ff4f98'); rr(c, -60, -290, 120, 110, 0, '#ffd23f'); ht(c, 0, -290, 60, 110, 16, (x) => x / 9, '#e09a12'); }); ps(c, B, K, 11); rr(c, -54, -318, 108, 34, 8, '#ffd23f'); rs(c, -54, -318, 108, 34, 8, K, 10); });
  // muncung = (x,y) dunia
  const mx0 = OX - 150 + Math.sin(0.5) * 352, my = OY + 300 - Math.cos(0.5) * 352, dir = -Math.PI / 2 + 0.5;
  for (const o of [1, 0]) for (let i = 0; i < 44; i++) { const u = fr(p + i * 0.618), sp = (((i * 0.377) % 1) - 0.5) * (0.5 + 0.75 * u), q = dir + sp, v = (430 + 260 * ((i * 0.71) % 1)) * (0.6 + 0.4 * Math.exp(-p * 2)), x = mx0 + Math.cos(q) * v * u, y = my + Math.sin(q) * v * u + 250 * u * u, s = (46 - 22 * u) * Math.min(1, u * 8) * Math.min(1, (1 - u) * 5) * (0.55 + 0.45 * ((i * 0.53) % 1)); if (o) el(c, x, y, s + 8, s + 8, K); else { el(c, x, y, s, s, i % 4 ? '#fffdf2' : '#ffe98a'); es(c, x, y, s * 0.6, s * 0.6, '#ffc93a', 4, 0, 0.4, 2); } }
  const cu = Math.min(1, p / 0.8), cx = mx0 + 40 + 900 * cu, cy = my - 60 - 620 * cu + 560 * cu * cu, cs = cu < 1 ? 1 : 1; if (cu < 1 && p > 0.02) { for (let i = 0; i < 3; i++) { const q = cu - 0.06 - i * 0.03; if (q > 0) { const x = mx0 + 40 + 900 * q, y = my - 60 - 620 * q + 560 * q * q; ln(c, [[x - 60, y + 30 + i * 22 - 22], [x - 10, y + 6 + i * 22 - 22]], '#ffffff', 12); } } at(c, cx, cy, cu * 9, cs * 1.1 * Math.min(1, (1 - cu) * 8), () => { const d = 'M-40 66L-34 -6C-62 -12 -66 -66 0 -68C66 -66 62 -12 34 -6L40 66Z'; pf(c, d, '#e8b070'); clip(c, d, () => { rr(c, 8, -80, 60, 160, 0, '#c98a48'); for (const [x, y] of [[-20, 20], [-8, 44], [14, 14], [-26, -36], [6, -40]]) el(c, x, y, 5, 4, '#9a6230'); }); ps(c, d, K, 9); }); }
  for (let i = 0; i < 12; i++) { const u = fr(t + i / 12), x = 1060 + ((i * 313) % 820), y = -40 + 1160 * u; at(c, x, y, TAU * t * (i % 2 ? 1 : -1) + i, 1, () => { star(c, 0, 0, 30, 0.45, 5, 0, K); star(c, 0, 0, 21, 0.45, 5, 0, ['#ffd23f', '#ffffff', '#3fc4f2'][i % 3]); }); }
};
export const C0437CorkPop: React.FC = () => <Cv draw={draw} bg={bg} />;
