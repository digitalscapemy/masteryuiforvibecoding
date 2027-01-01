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
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };
const iso = (cx: number, cy: number, s: number) => (x: number, y: number, z: number) => [cx + (x - y) * 0.866 * s, cy + (x + y) * 0.5 * s - z * s];
/** Kotak isometrik: top, kiri (y maks), kanan (x maks). */
const box = (c: C, I: (x: number, y: number, z: number) => number[], x: number, y: number, z: number, w: number, d: number, h: number, a: string, b: string, e: string) => { pg(c, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], b, b, 0.6); pg(c, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], e, e, 0.6); pg(c, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], a, a, 0.6); };

/** Isometrik: tiang anugerah ungu timbul bergilir dengan bintang emas berpusing di atasnya. */
const I = iso(960, 490, 112); const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#4a2f8f', '#2f1c66', '#21124c')); for (let i = -8; i < 14; i++) for (let j = -8; j < 14; j++) if ((i + j) % 2) pg(c, [I(i, j, 0), I(i + 1, j, 0), I(i + 1, j + 1, 0), I(i, j + 1, 0)], 'rgba(255,255,255,.025)'); };
const draw = (c: C, t: number) => {
  const L: number[][] = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) L.push([-2.1 + i * 1.75, -1.2 + j * 1.75, i, j]); L.sort((a, b) => a[0] + a[1] - b[0] - b[1]); for (const [x, y, i, j] of L) { const w = 0.5 + 0.5 * wave(t, 2, -i * 0.13 - j * 0.21), z = 0.3 + 2.0 * w, g = sm(0.45, 0.95, w), b = I(x + 0.45, y + 0.45, 0); el(c, b[0] + 26, b[1] + 22, 92, 50, 'rgba(12,4,40,.4)'); box(c, I, x, y, 0, 0.9, 0.9, 0.12, '#e8b14a', '#a8701e', '#c98a2c'); box(c, I, x + 0.06, y + 0.06, 0.12, 0.78, 0.78, z, mx('#9a7af0', '#fff0b8', g * 0.6), mx('#4f33a8', '#8a4aa0', g * 0.5), mx('#6f4fd0', '#c97ab0', g * 0.5)); for (const q of [0.24, 0.5, 0.76]) { const a = I(x + 0.06 + 0.78 * q, y + 0.84, 0.12), d = I(x + 0.06 + 0.78 * q, y + 0.84, 0.12 + z), e = I(x + 0.84, y + 0.06 + 0.78 * q, 0.12), f = I(x + 0.84, y + 0.06 + 0.78 * q, 0.12 + z); ln(c, [a, d], 'rgba(30,12,80,.35)', 5); ln(c, [e, f], 'rgba(255,255,255,.16)', 5); } box(c, I, x, y, 0.12 + z, 0.9, 0.9, 0.11, '#ffdf8a', '#b9812a', '#e0a53e');
    const k = Math.cos(TAU * (t * 2 + (i + j) * 0.09)), p = I(x + 0.45, y + 0.45, 0.23 + z), hh = 86 + 12 * wave(t, 4, (i + j) * 0.1); el(c, p[0], p[1], 30 * (0.4 + 0.6 * Math.abs(k)), 11, 'rgba(90,40,4,.35)'); glow(c, p[0], p[1] - hh, 110, '#ffcf5a', 0.15 + 0.6 * g); const s = 56; at(c, p[0], p[1] - hh, 0, [1, 1], () => { for (let m = 7; m >= 0; m--) { const o = (m / 7 - 0.5) * 15 * Math.sin(TAU * (t * 2 + (i + j) * 0.09)); c.save(); c.translate(o, 0); c.scale(Math.max(0.03, Math.abs(k)), 1); star(c, 0, 0, s, 0.48, 5, 0, m ? '#b9741a' : lg(c, -s, -s, s, s, '#fff6c8', '#ffcf4a', '#f0a52a')); c.restore(); } }); } for (let i = 0; i < 40; i++) { const u = fr(t + i * 0.618), x = (i * 271) % W; glow(c, x, H - 1100 * u, 14, '#ffdf8a', 0.55 * Math.sin(Math.PI * u)); } vig(c, 0.28, '#10062c');
};
export const C0556StarColumns: React.FC = () => <Cv draw={draw} bg={bg} />;
