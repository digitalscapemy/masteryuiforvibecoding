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
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));
const beam = (c: C, x: number, y: number, ang: number, len: number, w0: number, w1: number, h: string, a: number) => { c.save(); c.globalCompositeOperation = 'lighter'; c.translate(x, y); c.rotate(ang); for (const k of [1, 0.66, 0.36]) { c.fillStyle = lg(c, 0, 0, 0, len, ca(h, a * 0.5), [0.5, ca(h, a * 0.2)], [1, ca(h, 0)]); c.beginPath(); c.moveTo(-w0 * k, 0); c.lineTo(w0 * k, 0); c.lineTo(w1 * k, len); c.lineTo(-w1 * k, len); c.fill(); } c.restore(); };

/** Tirai baldu merah terbuka ke tepi, lampu sorot menyuluh pentas kosong kemudian tertutup semula. */
const bg = (c: C) => { full(c, lg(c, 0, 0, 0, 860, '#0c0507', '#25100f', '#3c1a14')); glow(c, 960, 620, 820, '#ff9a4a', 0.34); for (let i = 0; i < 17; i++) { c.fillStyle = lg(c, i * 116, 0, i * 116 + 116, 0, 'rgba(0,0,0,.35)', 'rgba(255,170,110,.05)', 'rgba(0,0,0,.35)'); c.fillRect(i * 116, 0, 116, 830); } c.fillStyle = lg(c, 0, 820, 0, H, '#8a4f28', '#5a2f18', '#2a1409'); c.fillRect(0, 820, W, 260); const r = mulberry32(3); for (let i = -14; i < 15; i++) { ln(c, [[960 + i * 92, 820], [960 + i * 210, H]], 'rgba(20,8,4,.6)', 2.5); for (let k = 0; k < 5; k++) { const u = r(), v = u + 0.1; ln(c, [[960 + i * (92 + 118 * u) + 20, 820 + 260 * u], [960 + i * (92 + 118 * v) + 22, 820 + 260 * v]], 'rgba(255,200,140,.06)', 3); } } el(c, 960, 940, 620, 92, rg(c, 960, 940, 620, 'rgba(0,0,0,0)', 'rgba(0,0,0,0)')); };
const fold = (c: C, x0: number, x1: number, n: number, t: number, ph: number, flip: boolean) => { const m = n * 8; for (let i = 0; i < m; i++) { const f = (k: number, y: number) => { const u = k / m, sway = 15 * wave(t, 2, u * 1.4 + ph) * (y / 980) ** 1.5; return x0 + (x1 - x0) * u + sway; }, u = (i + 0.5) / m, q = u * n * TAU + 0.5 * Math.sin(u * 9 + ph), l = 0.5 + 0.5 * Math.sin(q), h = l ** 1.6, a = `rgb(${62 + 150 * h | 0},${4 + 22 * h | 0},${12 + 26 * h | 0})`; const y1 = 985 + 12 * Math.sin(q + 1.2); c.beginPath(); c.moveTo(f(i, 0) - 0.6, -10); c.lineTo(f(i + 1, 0) + 0.6, -10); c.lineTo(f(i + 1, 500) + 0.6, 500); c.lineTo(f(i + 1, 980) + 0.6, y1); c.lineTo(f(i, 980) - 0.6, y1); c.lineTo(f(i, 500) - 0.6, 500); c.closePath(); c.fillStyle = a; c.fill(); c.fillStyle = mx('#6a4410', '#ffe08a', h); c.fillRect(f(i, 960) - 0.5, y1 - 46, f(i + 1, 960) - f(i, 960) + 1.2, 12); if (i % 2 === 0) { c.fillStyle = mx('#5a380c', '#f2c65a', h); c.fillRect(f(i, 980), y1 - 34, Math.max(1.4, (f(i + 1, 980) - f(i, 980)) * 1.3), 36); } } void flip; };
const draw = (c: C, t0: number) => {
  const t = fr(t0 + 0.5), o = ud(t, 0.06, 0.4, 0.7, 0.96), e = 960 - 700 * o; beam(c, 620, -80, -0.33, 1160, 34, 250, '#ffe2b0', 0.34 * o); beam(c, 1300, -80, 0.33, 1160, 34, 250, '#ffe2b0', 0.34 * o); el(c, 960, 942, 470, 70, `rgba(255,222,164,${0.36 * o})`); glow(c, 960, 940, 620, '#ffd08a', 0.28 * o); for (let i = 0; i < 70; i++) { const u = fr(t0 + i * 0.618), x = 960 + ((i * 97) % 900) - 450 + 30 * Math.sin(u * 7 + i), y = 120 + ((i * 131) % 760) - 60 * u; el(c, x, y, 2.6, 2.6, `rgba(255,232,190,${0.6 * o * Math.sin(Math.PI * u)})`); }
  sh(c, e, 1000, 240, 30, 0.5); sh(c, W - e, 1000, 240, 30, 0.5); fold(c, -30, e + 8, 11, t0, 0, false); fold(c, W - e - 8, W + 30, 11, t0, 0.4, true); c.fillStyle = lg(c, 0, 0, 0, 980, 'rgba(0,0,0,.34)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.28)'); c.fillRect(0, 0, e + 10, 990); c.fillRect(W - e - 10, 0, e + 10, 990);
  for (let i = 0; i < 9; i++) { const x = i * 240 - 120, d = 7 * wave(t0, 1, i * 0.13); c.beginPath(); c.moveTo(x, -10); c.lineTo(x + 240, -10); c.lineTo(x + 240, 70); c.quadraticCurveTo(x + 120, 236 + d, x, 70); c.closePath(); c.fillStyle = lg(c, x, 0, x + 240, 0, '#4a040e', [0.3, '#b91c30'], [0.5, '#e0384a'], [0.7, '#a8182a'], '#4a040e'); c.fill(); for (let k = 1; k < 5; k++) { c.beginPath(); c.moveTo(x + 8 * k, 60 - k * 12); c.quadraticCurveTo(x + 120, 200 - k * 34 + d, x + 240 - 8 * k, 60 - k * 12); c.strokeStyle = 'rgba(40,0,8,.34)'; c.lineWidth = 12; c.stroke(); } c.beginPath(); c.moveTo(x, 70); c.quadraticCurveTo(x + 120, 236 + d, x + 240, 70); c.strokeStyle = '#e0a93f'; c.lineWidth = 13; c.stroke(); for (let k = 0; k < 26; k++) { const u = k / 25, X = x + 240 * u, y = 70 * (1 - u) ** 2 + 2 * u * (1 - u) * (236 + d) + 70 * u * u; ln(c, [[X, y + 4], [X, y + 30]], k % 2 ? '#f6d27a' : '#a8741e', 4); } } vig(c, 0.45, '#080203');
};
export const C0501VelvetCurtainOpen: React.FC = () => <Cv draw={draw} bg={bg} />;
