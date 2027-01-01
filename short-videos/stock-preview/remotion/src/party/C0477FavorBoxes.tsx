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
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
const SILV: Stop[] = [[0, '#3b434d'], [0.13, '#9aa5b0'], [0.27, '#ffffff'], [0.38, '#bcc6cf'], [0.56, '#5d6873'], [0.73, '#aab5bf'], [0.85, '#f4f8fb'], [0.94, '#87929d'], [1, '#2f363f']];
const iso = (cx: number, cy: number, s: number) => (x: number, y: number, z: number) => [cx + (x - y) * 0.866 * s, cy + (x + y) * 0.5 * s - z * s];
/** Kotak isometrik: top, kiri (y maks), kanan (x maks). */
const box = (c: C, I: (x: number, y: number, z: number) => number[], x: number, y: number, z: number, w: number, d: number, h: number, a: string, b: string, e: string) => { pg(c, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], b, b, 0.6); pg(c, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], e, e, 0.6); pg(c, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], a, a, 0.6); };

/** Isometrik: kotak cenderahati tetamu bergerak atas sawat, penutup dan reben dipasang di stesen kecil. */
const I = iso(1060, 360, 82);
const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#f4ecfb', '#e2d2f2')); pg(c, [I(-4, -3.2, 0), I(8, -3.2, 0), I(8, 4.6, 0), I(-4, 4.6, 0)], '#d6c2ec'); for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) pg(c, [I(-4 + i, -3.2 + j * 0.975, 0), I(-3 + i, -3.2 + j * 0.975, 0), I(-3 + i, -2.225 + j * 0.975, 0), I(-4 + i, -2.225 + j * 0.975, 0)], '#cdb6e6'); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { box(c, I, 5.4 + i * 0.85, -2.6 + j * 0.85, 0, 0.75, 0.75, 0.62, '#fff6e4', '#e2cfae', '#cfb890'); if ((i + j) % 2) box(c, I, 5.45 + i * 0.85, -2.55 + j * 0.85, 0.62, 0.65, 0.65, 0.5, '#c9a8ea', '#a07fc9', '#8a68b5'); } };
const BX = [['#fffaf0', '#e9d9be', '#d6c19c'], ['#d9bdf5', '#b292dc', '#9a79c6'], ['#f9c9d9', '#dd9cb4', '#c8829c']];
const draw = (c: C, t: number) => {
  box(c, I, -4, 0.2, 0, 12, 1.9, 0.75, '#8f7aa8', '#7a6594', '#66527e'); const SP = 1.5, off = fr(t * 3) * SP; for (let i = 0; i < 48; i++) { const x = -4 + ((i * 0.25 + off) % 12); ln(c, [I(x, 0.32, 0.755), I(x, 1.98, 0.755)], 'rgba(60,40,90,.35)', 3); } for (const y of [0.2, 2.0]) box(c, I, -4, y, 0.75, 12, 0.1, 0.12, '#f6d28a', '#d9ab56', '#c0923e'); for (let i = 0; i < 12; i++) { const p = I(-3.5 + i, 2.1, 0.36); el(c, p[0], p[1], 15, 17, '#f6d28a'); at(c, p[0], p[1], TAU * t * 2, 1, () => ln(c, [[-9, 0], [9, 0]], '#8f6a2a', 4)); }
  // stesen belakang
  box(c, I, 0.2, -1.1, 0, 1.3, 1.0, 3.3, '#c9a8ea', '#a07fc9', '#8a68b5'); box(c, I, 3.6, -1.1, 0, 1.3, 1.0, 3.3, '#f9c9d9', '#dd9cb4', '#c8829c'); for (const x of [0.2, 3.6]) for (let i = 0; i < 3; i++) { const p = I(x + 0.25 + i * 0.35, -0.1, 2.8); el(c, p[0], p[1], 9, 9, mx('#7a5a8a', '#fff3a0', 0.5 + 0.5 * wave(t, 2, i / 3 + x))); }
  const ph = fr(t * 3), pr = ud(ph, 0.3, 0.46, 0.56, 0.74);
  for (let n = -1; n < 8; n++) { const x = -4 + n * SP + off, k = (((n - Math.floor(t * 3)) % 3) + 300) % 3, [a, b, d] = BX[k]; if (x < -4.1 || x > 7.5) continue; const lid = x > 0.72 ? 1 : 0, bow = x > 4.12 ? 1 : 0, s0 = sm(-4.1, -3.7, x) * (1 - sm(7.0, 7.4, x)), p0 = I(x + 0.45, 1.15, 0.76); el(c, p0[0] + 10, p0[1] + 8, 62 * s0, 32 * s0, 'rgba(50,30,80,.25)'); at(c, p0[0], p0[1], 0, s0, () => { const J = iso(-p0[0] * 0, 0, 82), o = (X: number, Y: number, Z: number) => J(X - 0.45, Y - 0.45, Z); box(c, o, 0, 0, 0, 0.9, 0.9, 0.62, lid ? a : mx(d, '#3a2050', 0.4), b, d); if (!lid) for (let i = 0; i < 6; i++) { const q = o(0.22 + (i % 3) * 0.24, 0.28 + Math.floor(i / 3) * 0.34, 0.6); el(c, q[0], q[1], 14, 11, ['#ffb3c6', '#fff0b8', '#b8e6d0'][i % 3]); el(c, q[0], q[1] - 3, 14, 10, ['#ffd0dc', '#fff8dc', '#d6f5e6'][i % 3]); } else { box(c, o, -0.05, -0.05, 0.6, 1, 1, 0.2, mx(a, '#ffffff', 0.4), mx(b, '#ffffff', 0.15), d); } if (bow) { const R = '#f2b63a', R2 = '#d9932a'; pg(c, [o(0.36, 0.95, 0), o(0.54, 0.95, 0), o(0.54, 0.95, 0.8), o(0.36, 0.95, 0.8)], R2); pg(c, [o(0.95, 0.36, 0), o(0.95, 0.54, 0), o(0.95, 0.54, 0.8), o(0.95, 0.36, 0.8)], '#c07f1e'); pg(c, [o(0.36, -0.05, 0.8), o(0.54, -0.05, 0.8), o(0.54, 0.95, 0.8), o(0.36, 0.95, 0.8)], R); pg(c, [o(-0.05, 0.36, 0.8), o(0.95, 0.36, 0.8), o(0.95, 0.54, 0.8), o(-0.05, 0.54, 0.8)], R); const q = o(0.45, 0.45, 0.82), g = 1 + 0.25 * Math.exp(-(((x - 4.3) / 0.25) ** 2)); at(c, q[0], q[1], 0, g, () => { for (const s of [-1, 1]) { pf(c, `M0 0C${s * 14} -36 ${s * 58} -40 ${s * 54} -12C${s * 52} 10 ${s * 20} 8 0 0Z`, '#ffd06a'); pf(c, `M${s * 6} -3C${s * 18} -20 ${s * 40} -24 ${s * 40} -10C${s * 36} 2 ${s * 18} 2 ${s * 6} -3Z`, R2); } el(c, 0, -3, 10, 9, '#ffe09a'); }); } }); }
  // lengan penekan
  const arm = (x: number, z: number, h: string, f: (p: number[]) => void) => { box(c, I, x + 0.1, -0.5, 3.0, 0.9, 1.9, 0.34, mx(h, '#ffffff', 0.3), h, mx(h, '#3a2050', 0.25)); const a = I(x + 0.55, 1.0, 3.0), b = I(x + 0.55, 1.0, z); rr(c, a[0] - 9, a[1] - 6, 18, b[1] - a[1], 5, lg(c, a[0] - 9, 0, a[0] + 9, 0, ...SILV)); f(b); }; const z0 = 2.35 - 0.72 * pr;
  arm(0.3, z0, '#a07fc9', (p) => { rr(c, p[0] - 34, p[1] - 14, 68, 18, 8, '#6a5090'); const ls = ph < 0.5 ? 1 : sm(0.78, 0.98, ph); if (ls > 0.02) { const q = iso(p[0], p[1] + 12, 82 * ls), o = (X: number, Y: number, Z: number) => q(X - 0.45, Y - 0.45, Z - 0.1); box(c, o, -0.05, -0.05, -0.1, 1, 1, 0.2, '#ffffff', '#efe3cc', '#dcc9a6'); } }); arm(3.7, z0, '#dd9cb4', (p) => { rr(c, p[0] - 34, p[1] - 14, 68, 18, 8, '#a8607c'); el(c, p[0], p[1] + 12, 24, 14, '#ffd06a'); el(c, p[0], p[1] + 12, 9, 6, '#d9932a'); });
  for (let i = 0; i < 9; i++) { const p = I(i % 2 ? 0.8 : 4.2, 1.1, 1.7), q = fr(ph + 0.45), a = (i / 9) * TAU; if (q < 0.4) spk(c, p[0] + Math.cos(a) * 130 * q * 2, p[1] + Math.sin(a) * 90 * q * 2, 26, '#fff0b8', 1 - q / 0.4); }
};
export const C0477FavorBoxes: React.FC = () => <Cv draw={draw} bg={bg} />;
