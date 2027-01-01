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
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };

/** Mid-century: sampul anugerah emas terbuka, kad bintang naik keluar dengan sinar berputar. */
const K = '#2a2420'; const bg = (c: C) => { full(c, '#1f7a78'); grain(c, 0.06, 4, 26000); }; const draw = (c: C, t0: number) => {
  const t = fr(t0 + 0.5);
  const X = 960, Y = 560; for (let i = 0; i < 32; i++) { const a = (i / 32) * TAU + (t * TAU) / 16, w = i % 2 ? 0.05 : 0.022; pg(c, [[X + Math.cos(a) * 250, Y - 60 + Math.sin(a) * 250], [X + Math.cos(a + w) * 1300, Y - 60 + Math.sin(a + w) * 1300], [X + Math.cos(a - w) * 1300, Y - 60 + Math.sin(a - w) * 1300]], i % 2 ? '#2a8a86' : '#3a9a92'); } const D = [[190, 210, 76, '#f2c879'], [430, 560, 48, '#e8825a'], [200, 850, 60, '#fbefd6'], [1730, 230, 70, '#e8825a'], [1480, 500, 44, '#fbefd6'], [1700, 820, 76, '#f2c879'], [480, 150, 34, '#fbefd6'], [1420, 130, 38, '#f2c879']] as [number, number, number, string][]; D.forEach(([x, y, r, h], i) => { const a = (i % 2 ? 1 : -1) * TAU * t * 0.25 + i, s = 1 + 0.1 * wave(t, 2, i * 0.2); for (let k = 0; k < 4; k++) { const b = a + (k / 4) * Math.PI, R = r * s * (k % 2 ? 0.66 : 1.15); ln(c, [[x - Math.cos(b) * R, y - Math.sin(b) * R], [x + Math.cos(b) * R, y + Math.sin(b) * R]], h, 6); for (const q of [-1, 1]) el(c, x + q * Math.cos(b) * R, y + q * Math.sin(b) * R, 9, 9, h); } el(c, x, y, r * 0.2, r * 0.2, K); });
  const p = ud(t, 0.1, 0.34, 0.72, 0.92), fl = ud(t, 0.02, 0.14, 0.88, 0.99), bo = 8 * wave(t, 2), W2 = 330, H2 = 210, yy = 800 + bo, ry = 420 * p; el(c, X, 1036, 330 - bo * 2, 21, 'rgba(10,50,50,.4)'); const fk = Math.cos(Math.PI * fl), fh = -230 * fk; if (fk < 0) pg(c, [[X - W2, yy - H2], [X + W2, yy - H2], [X + 26, yy - H2 - 226 * -fk], [X - 26, yy - H2 - 226 * -fk]], '#a8522e', '#a8522e', 8); pg(c, [[X - W2, yy - H2], [X + W2, yy - H2], [X + W2, yy + H2], [X - W2, yy + H2]], '#8a3f24', '#8a3f24', 8);
  const cy = yy - 20 - ry; rr(c, X - 276 + 10, cy - 196 + 12, 552, 400, 10, 'rgba(50,20,10,.25)'); rr(c, X - 276, cy - 196, 552, 400, 10, '#fbefd6'); rs(c, X - 254, cy - 174, 508, 356, 6, '#c98a3a', 5); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) el(c, X + a * 254, cy + 4 + b * 178, 13, 13, '#e8825a'); const s = 1 + 0.07 * wave(t, 4); for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU - (t * TAU) / 8; ln(c, [[X + Math.cos(a) * 128, cy - 6 + Math.sin(a) * 128], [X + Math.cos(a) * (i % 2 ? 146 : 160), cy - 6 + Math.sin(a) * (i % 2 ? 146 : 160)]], i % 2 ? '#1f7a78' : '#e8825a', 7); } star(c, X + 6, cy, 112 * s, 0.44, 5, 0, '#a8522e'); star(c, X, cy - 6, 112 * s, 0.44, 5, 0, '#f2b84a'); for (let i = 0; i < 5; i++) { const b = -Math.PI / 2 + (i / 5) * TAU, d = b + Math.PI / 5; pg(c, [[X, cy - 6], [X + Math.cos(b) * 112 * s, cy - 6 + Math.sin(b) * 112 * s], [X + Math.cos(d) * 49 * s, cy - 6 + Math.sin(d) * 49 * s]], '#ffd98a'); }
  pg(c, [[X - W2, yy - H2], [X - 10, yy + 20], [X - W2, yy + H2]], '#d9784a', '#d9784a', 8); pg(c, [[X + W2, yy - H2], [X + 10, yy + 20], [X + W2, yy + H2]], '#c96a3e', '#c96a3e', 8); pg(c, [[X - W2, yy + H2], [X - 24, yy - 18], [X + 24, yy - 18], [X + W2, yy + H2]], '#e8925e', '#e8925e', 8); ln(c, [[X - W2, yy + H2], [X - 24, yy - 18], [X + 24, yy - 18], [X + W2, yy + H2]], '#a8522e', 4); if (fk >= 0) { pg(c, [[X - W2, yy - H2], [X + W2, yy - H2], [X + 26, yy - H2 - fh], [X - 26, yy - H2 - fh]], '#f0a070', '#f0a070', 8); ln(c, [[X - W2, yy - H2], [X - 26, yy - H2 - fh], [X + 26, yy - H2 - fh], [X + W2, yy - H2]], '#a8522e', 4); el(c, X, yy - H2 - fh * 0.86, 38, 38 * fk, '#1f7a78'); star(c, X, yy - H2 - fh * 0.86, 21 * fk + 1, 0.46, 5, 0, '#f2c879'); } for (let i = 0; i < 18; i++) { const u = Math.max(0, Math.min(1, (t - 0.3 - (i % 4) * 0.02) / 0.32)); if (u <= 0 || u >= 1) continue; const a = -Math.PI * (0.12 + 0.76 * (i / 17)), r = 260 + 420 * u; at(c, X + Math.cos(a) * r * 1.2, 420 + Math.sin(a) * r * 0.6 + 240 * u * u, u * 9 + i, Math.sin(Math.PI * u), () => { const h = ['#f2c879', '#fbefd6', '#e8825a'][i % 3]; if (i % 3) pg(c, [[0, -19], [13, 0], [0, 19], [-13, 0]], h); else el(c, 0, 0, 11, 11, h); }); }
};
export const C0581AwardEnvelope: React.FC = () => <Cv draw={draw} bg={bg} />;
