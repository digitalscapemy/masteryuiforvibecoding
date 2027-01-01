import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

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
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };

/** Infografik: titik kerusi berwarna mengalir dari pintu dan mengisi pelan tempat duduk separuh bulatan. */
const ST = (() => { const o: {x: number; y: number; a: number; k: number; q: number; r: number}[] = []; for (let r = 0; r < 9; r++) { const R = 260 + r * 62, n = 17 + r * 4; for (let i = 0; i < n; i++) { const u = i / (n - 1); if (Math.abs(u - 0.3) < 0.55 / n || Math.abs(u - 0.7) < 0.55 / n) continue; const a = Math.PI * (1.03 + 0.94 * u); o.push({x: 960 + Math.cos(a) * R, y: 950 + Math.sin(a) * R * 1.02, a, k: u < 0.3 ? 0 : u < 0.7 ? 1 : 2, q: 0, r}); } } const rn = mulberry32(5); o.forEach((s) => { s.q = (s.r / 9) * 0.62 + rn() * 0.38; }); return o; })();
const SC = ['#3f7ae0', '#ff6f61', '#2fb5a8']; const bg = (c: C) => { full(c, lg(c, 0, 0, 0, H, '#ffffff', '#eef2f7')); for (let i = 0; i < 49; i++) for (let j = 0; j < 28; j++) el(c, i * 40, j * 40, 1.6, 1.6, '#d8dfe8'); pf(c, 'M780 950A180 180 0 0 1 1140 950Z', '#22304a'); pf(c, 'M810 950A150 150 0 0 1 1110 950Z', '#33456a'); star(c, 960, 896, 30, 0.45, 5, 0, '#ffc94a'); rr(c, 120, 950, 1680, 8, 4, '#22304a'); for (const x of [150, 1770]) { rr(c, x - 44, 966, 88, 54, 10, '#22304a'); pg(c, [[x - 15, 976], [x + 15, 976], [x, 1006]], '#ffc94a'); } };
const draw = (c: C, t0: number) => {
  const t = fr(t0 + 0.55), e = (s: typeof ST[0]) => { const a = 0.04 + s.q * 0.42, b = 0.66 + (1 - s.q) * 0.2; return [sm(0, 1, Math.min(1, Math.max(0, (t - a) / 0.13))), sm(0, 1, Math.min(1, Math.max(0, (t - b) / 0.12)))]; }; const tot = [0, 0, 0], cnt = [0, 0, 0]; for (const s of ST) { const [p, q] = e(s), L = p * (1 - q); cnt[s.k]++; tot[s.k] += sm(0.8, 1, L); at(c, s.x, s.y, s.a + Math.PI / 2, 1, () => { rr(c, -19, -17, 38, 34, 11, '#cdd7e3'); rr(c, -14, -11, 28, 24, 8, '#f6f8fb'); }); }
  for (const s of ST) { const [p, q] = e(s); if (p <= 0 || q >= 1) continue; const src = s.k === 2 ? 1770 : s.k === 0 ? 150 : s.q * 10 % 1 > 0.5 ? 1770 : 150, k = q > 0 ? q : 1 - p, d = k, x = s.x + (src - s.x) * d + Math.sin(Math.PI * d) * (src > 960 ? 130 : -130), y = s.y + (1050 - s.y) * d - Math.sin(Math.PI * d) * 120, done = sm(0.15, 0, k), bounce = 1 + 0.5 * Math.sin(Math.PI * sm(0.16, 0, k)) * (k < 0.16 ? 1 : 0), al = Math.min(1, (1 - k) * 8); c.globalAlpha = al; at(c, x, y, (s.a + Math.PI / 2) * (1 - k), bounce, () => { const w = 11 + 8 * done; rr(c, -w, -w + 2 * done, 2 * w, 2 * w - 4 * done, 11 - 0 * done, SC[s.k]); if (done > 0) rr(c, -w + 6, -w + 7, 2 * w - 12, 7, 3.5, ca('#ffffff', 0.55 * done)); }); c.globalAlpha = 1; }
  for (let k = 0; k < 3; k++) { const x = 690 + k * 270, f = tot[k] / cnt[k]; es(c, x, 88, 42, 42, '#e3e9f0', 17); if (f > 0.001) es(c, x, 88, 42, 42, SC[k], 17, 0, -Math.PI / 2, -Math.PI / 2 + TAU * f); at(c, x, 88, 0, 1 + 0.14 * sm(0.97, 1, f), () => { if (k === 1) star(c, 0, 0, 23, 0.48, 5, 0, SC[k]); else if (k) pg(c, [[0, -21], [21, 0], [0, 21], [-21, 0]], SC[k], SC[k], 5); else el(c, 0, 0, 18, 18, SC[k]); }); }
};
export const C0550SeatingChart: React.FC = () => <Cv draw={draw} bg={bg} />;
