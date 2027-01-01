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
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Bunga ros tampak depan, lapisan kelopak; o = darjah mekar 0..1. */
const rose = (c: C, x: number, y: number, r: number, a: string, b: string, rot = 0, o = 1) => at(c, x, y, rot, 1, () => { const L = [[1, 7, 0.4], [0.8, 6, 0.38], [0.6, 5, 0.32], [0.42, 4, 0.25], [0.25, 3, 0.17]], dk = mx(b, '#4a1420', 0.22), lt = mx(a, '#ffffff', 0.45); el(c, 0, 0, r * 0.7, r * 0.7, b); L.forEach(([k, n, q], i) => { const z = 0.62 + 0.38 * o * (1 - i * 0.05); for (let j = 0; j < n; j++) { const an = (j / n) * TAU + i * 0.62, d = r * k * 0.6 * z, px = Math.cos(an) * d, py = Math.sin(an) * d, w = r * (q + 0.05), h = w * 0.74, nx = -Math.sin(an), ny = Math.cos(an); at(c, px, py, an, 1, () => { c.beginPath(); c.moveTo(-h * 1.1, -w * 0.55); c.bezierCurveTo(-h * 0.3, -w * 1.25, h * 0.95, -w * 1.1, h, -w * 0.18); c.bezierCurveTo(h * 1.12, w * 0.3, h * 0.7, w * 1.2, -h * 1.1, w * 0.6); c.closePath(); c.fillStyle = lg(c, -h * 0.9, w * 0.5, h * 0.8, -w * 0.4, dk, [0.3, mx(b, a, 0.35)], [0.68, a], lt); c.fill(); c.strokeStyle = ca(lt, 0.9); c.lineWidth = Math.max(0.5, r * 0.018); c.beginPath(); c.moveTo(-h * 0.5, -w * 0.95); c.bezierCurveTo(h * 0.2, -w * 1.15, h * 0.95, -w, h, -w * 0.18); c.bezierCurveTo(h * 1.1, w * 0.2, h * 0.9, w * 0.7, h * 0.3, w * 0.88); c.stroke(); }); void nx; void ny; } }); c.strokeStyle = dk; c.lineWidth = r * 0.03; c.beginPath(); for (let i = 0; i < 26; i++) { const u = i / 25, q = u * 9; c.lineTo(Math.cos(q) * r * 0.15 * u, Math.sin(q) * r * 0.15 * u); } c.stroke(); });
/** Lukisan piksel: f(p) melukis segi empat pada grid gw×gh. */
const px = (c: C, s: number) => (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x) * s, Math.round(y) * s, Math.round(w) * s, Math.round(h) * s); };

/** Jambak pengantin dari atas: ros putih dan merah jambu mengembang, reben satin beralun. */
const X = 700, Y = 520;
const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#f3eee6', '#e6dfd3')); for (let i = 0; i < 560; i++) { c.fillStyle = i % 2 ? 'rgba(255,255,255,.35)' : 'rgba(150,135,110,.07)'; c.fillRect(i * 3.5, 0, 1.4, H); if (i < 310) c.fillRect(0, i * 3.5, W, 1.4); } sh(c, X + 50, Y + 64, 520, 500, 0.45, '#5a4a3a'); };
const RS = (() => { const o: {x: number; y: number; r: number; k: number; d: number}[] = []; for (const [n, d, r] of [[1, 0, 108], [6, 168, 94], [11, 306, 80]]) for (let i = 0; i < n; i++) { const a = (i / n) * TAU + d * 0.01; o.push({x: Math.cos(a) * d, y: Math.sin(a) * d, r: r * (0.92 + 0.16 * ((i * 0.37) % 1)), k: (i + n) % 4, d}); } return o.reverse(); })();
const CC = [['#fff8f0', '#e9d2bd'], ['#f9d5cf', '#dd9a96'], ['#ffeae2', '#e8b5a4'], ['#efb4b4', '#c4707a']]; let SP: HTMLCanvasElement[] | null = null;
const draw = (c: C, t: number) => {
  SP ??= CC.flatMap((q) => [0.2, 1].map((o) => mk((k) => { sh(k, 128, 134, 116, 116, 0.35, '#5a3030'); rose(k, 120, 120, 100, q[0], q[1], 0.3, o); }, 240, 240, 2)));
  // ekor reben
  for (let j = 0; j < 2; j++) for (const o of [1, 0]) { const p = (u: number, s: number) => { const x = X + 250 + 760 * u - j * 60 * u, y = Y + 300 + (j ? 210 : 60) * u + 64 * Math.sin(u * 7 - TAU * t + j * 2) * (0.3 + u), q = Math.cos(u * 7 - TAU * t + j * 2), w = 26 + 20 * q; return [x + (o ? 12 : 0), y + s * w + (o ? 20 : 0), q]; }; for (let i = 0; i < 46; i++) { const a = p(i / 46, -1), b = p((i + 1.1) / 46, -1), d = p((i + 1.1) / 46, 1), e = p(i / 46, 1); pg(c, [a, b, d, e], o ? 'rgba(80,60,40,.14)' : mx('#d9a9a0', '#fff1ea', 0.5 + 0.5 * Math.sin(i * 0.36 - TAU * t + j * 2 + 0.8))); } }
  for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU, l = 430 + 70 * ((i * 0.618) % 1), s = 0.03 * wave(t, 1, i * 0.17); at(c, X, Y, a + s, 1, () => { ps(c, `M250 0Q${l * 0.8} ${i % 2 ? 12 : -12} ${l} 0`, '#7c8f78', 5); for (let k = 0; k < 7; k++) for (const q of [-1, 1]) { const x = 280 + k * ((l - 280) / 7); el(c, x, q * 21, 25 - k * 1.6, 17 - k, i % 3 ? mx('#8fa68c', '#c9d8c4', (k + i) % 3 / 3) : '#6f8a70', q * 0.7); } }); }
  for (const q of RS) { const b = 0.5 + 0.5 * wave(t, 1, -q.d / 620 + q.k * 0.03), s = q.r / 100 * (0.9 + 0.14 * b), a = Math.atan2(q.y, q.x) + 0.03 * wave(t, 1, q.d * 0.002); at(c, X + Math.cos(a) * q.d, Y + Math.sin(a) * q.d, q.x * 0.02 + 0.1 * b, s, () => { c.globalAlpha = 1; c.drawImage(SP![q.k * 2], -120, -120, 240, 240); c.globalAlpha = b; c.drawImage(SP![q.k * 2 + 1], -120, -120, 240, 240); c.globalAlpha = 1; }); }
  for (let i = 0; i < 17; i++) { const a = i * 2.4, d = 90 + ((i * 61) % 320), x = X + Math.cos(a) * d, y = Y + Math.sin(a) * d; for (let k = 0; k < 5; k++) el(c, x + Math.cos(k * 1.26 + i) * 12, y + Math.sin(k * 1.26 + i) * 12, 9, 9, '#ffffff'); el(c, x, y, 6, 6, '#f2d48a'); }
  for (let i = 0; i < 9; i++) { const u = fr(t + i / 9), x = 1130 + ((i * 211) % 720) + 40 * Math.sin(u * 6 + i), y = 90 + ((i * 167) % 900); at(c, x, y, i + 0.3 * wave(t, 1, i * 0.1), 1, () => { el(c, 6, 9, 20, 14, 'rgba(80,60,40,.18)'); pf(c, 'M0 -22C22 -16 22 14 0 22C-22 14 -20 -16 0 -22Z', i % 2 ? '#f9d5cf' : '#fff8f0'); }); void u; }
};
export const C0459BouquetTop: React.FC = () => <Cv draw={draw} bg={bg} />;
