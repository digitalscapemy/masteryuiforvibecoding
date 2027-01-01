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
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
/** Jasad putaran tampak depan: prof [jejari, y]; col = gradien melintang; ry = nisbah elips. */
const lathe = (c: C, x: number, prof: number[][], col: Stop[], ry = 0.16) => {
  const R = Math.max(...prof.map((p) => p[0])), a = prof[0], z = prof[prof.length - 1];
  c.beginPath(); c.moveTo(x - a[0], a[1]); prof.forEach((p) => c.lineTo(x - p[0], p[1])); c.ellipse(x, z[1], z[0], z[0] * ry, 0, Math.PI, 0, true); [...prof].reverse().forEach((p) => c.lineTo(x + p[0], p[1])); c.closePath();
  c.fillStyle = lg(c, x - R, 0, x + R, 0, ...col); c.fill();
};
/** Licinkan profil (Catmull-Rom). */
const crv = (p: number[][], n = 10) => { const o: number[][] = []; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], d = p[i + 1], e = p[Math.min(p.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const u = k / n; o.push(b.map((_, j) => 0.5 * (2 * b[j] + (d[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * u * u + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * u * u * u))); } } o.push(p[p.length - 1]); return o; };
const SILV: Stop[] = [[0, '#3b434d'], [0.13, '#9aa5b0'], [0.27, '#ffffff'], [0.38, '#bcc6cf'], [0.56, '#5d6873'], [0.73, '#aab5bf'], [0.85, '#f4f8fb'], [0.94, '#87929d'], [1, '#2f363f']];
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });

/** Serkup perak terangkat mendedahkan hidangan bercahaya, wap berpusar di meja gelap. */
const X = 1290, Y = 800;
const bg = (c: C) => { full(c, lg(c, 0, 0, 0, H, '#08080c', '#15141c', '#0b0a0e')); const r = mulberry32(12); for (let i = 0; i < 40; i++) { const q = 16 + r() * 50; el(c, r() * W, r() * 600, q, q, ca(['#d9a24a', '#7f8fb0'][i % 2], 0.03 + r() * 0.06)); } pf(c, 'M0 850C500 826 1500 826 1920 850L1920 1080L0 1080Z', lg(c, 0, 830, 0, H, '#26242e', '#0a090d')); sh(c, X, 900, 520, 46, 0.8); };
const PL = (() => { const r = mulberry32(7); return arr(70, () => [r(), r(), r()]); })();
const draw = (c: C, t0: number) => {
  const t = fr(t0 + 0.5), o = ud(t, 0.12, 0.4, 0.74, 0.97), L = 400 * o;
  glow(c, X, Y - 120, 820, '#ffb648', 0.5 * o); glow(c, X, 890, 620, '#ffb648', 0.28 * o); if (o > 0.02) { c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 14; i++) { const a = -Math.PI / 2 + (i - 6.5) * 0.17 + 0.03 * wave(t0, 1, i * 0.2), w = 0.035 + 0.02 * (i % 3); c.fillStyle = rg(c, X, Y - 90, 760, ca('#ffdf9a', 0.3 * o), ca('#ffb648', 0)); c.beginPath(); c.moveTo(X, Y - 90); c.arc(X, Y - 90, 760, a - w, a + w); c.fill(); } c.restore(); }
  el(c, X, Y + 62, 430, 62, '#6c7684'); el(c, X, Y + 50, 430, 62, lg(c, X - 430, 0, X + 430, 0, ...SILV)); el(c, X, Y + 46, 380, 48, lg(c, X - 380, 0, X + 380, 0, '#555f6c', '#c9d1da', '#7a8492', '#e8edf2', '#4b5460')); el(c, X, Y + 40, 250, 30, '#fbfaf6'); el(c, X, Y + 38, 216, 23, '#e9e5da');
  // pencuci mulut: sfera coklat berurat emas
  glow(c, X, Y - 70, 260, '#ffd27a', 0.45 * o); for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; el(c, X + Math.cos(a) * 172, Y + 36 + Math.sin(a) * 17, 13, 9, i % 2 ? '#b01f3c' : '#e8a92e'); } el(c, X, Y + 26, 118, 18, '#6a3a1a'); el(c, X, Y - 74, 112, 110, rg(c, X - 40, Y - 120, 190, '#a8683a', '#5a2c14', '#1f0d06')); c.save(); c.beginPath(); c.ellipse(X, Y - 74, 112, 110, 0, 0, TAU); c.clip(); for (let i = 0; i < 6; i++) { const q = fr(i / 6 + t0) * 2 - 1, x = X + Math.sin((q * Math.PI) / 2) * 112; c.beginPath(); for (let k = 0; k <= 12; k++) c.lineTo(X + (x - X) * Math.sin((k / 12) * Math.PI) + 9 * Math.sin(k * 2 + i), Y - 184 + k * 18.4); c.strokeStyle = ca('#ffcf6a', 0.95 * Math.cos((q * Math.PI) / 2)); c.lineWidth = 7; c.stroke(); } c.restore(); el(c, X - 42, Y - 122, 30, 17, 'rgba(255,255,255,.5)', -0.6); for (const a of [-2.3, -1.57, -0.85]) leaf(c, X, Y - 178, a + 0.06 * wave(t0, 2, a), 62, 20, '#6fbf5a', '#d9f2b0'); el(c, X, Y - 182, 15, 15, '#e0344e'); el(c, X - 5, Y - 187, 4, 4, '#fff');
  for (let i = 0; i < 9; i++) { const u = fr(t0 * 2 + i / 9), s = i % 2 ? 1 : -1, a = 0.16 * o * Math.sin(Math.PI * u); for (const w of [60, 26]) { c.beginPath(); for (let k = 0; k <= 14; k++) { const q = k / 14; c.lineTo(X + s * (90 + 40 * i * 0.3) + Math.sin(q * 5 + i + TAU * t0) * 60 * (0.3 + u) + s * 90 * u, Y - 20 - 260 * u - q * 150); } c.strokeStyle = ca('#fff2dc', a); c.lineWidth = w; c.stroke(); } }
  for (const p of PL) { const u = fr(t0 * (1 + Math.floor(p[2] * 2)) + p[0]), x = X + (p[1] - 0.5) * 560 * (0.5 + u), y = Y - 20 - 620 * u; spk(c, x, y, 9 + 16 * p[2], '#ffd98a', o * Math.sin(Math.PI * u) * 0.9); }
  // serkup
  at(c, X + 60 * o, Y + 34 - L, 0.1 * o, 1, () => { c.beginPath(); c.moveTo(-330, 0); c.bezierCurveTo(-330, -390, 330, -390, 330, 0); c.ellipse(0, 0, 330, 40, 0, 0, Math.PI); c.closePath(); c.fillStyle = lg(c, -330, 0, 330, 0, '#1e242c', [0.1, '#7d8895'], [0.24, '#f4f8fb'], [0.36, '#b4bfca'], [0.55, '#48525e'], [0.74, '#9ea9b5'], [0.86, '#e9eff4'], [0.95, '#6b7683'], '#20262e'); c.fill(); if (o > 0.02) { el(c, 0, 0, 322, 36, lg(c, 0, -36, 0, 36, '#1a1410', '#6a4a22')); el(c, 0, 8, 250, 22, ca('#ffc76a', 0.5 * o)); } es(c, 0, 0, 330, 40, lg(c, -330, 0, 330, 0, ...SILV), 11, 0, 0, Math.PI); pf(c, 'M-250 -70C-240 -190 -150 -262 -70 -280C-150 -230 -200 -150 -206 -50Z', 'rgba(255,255,255,.55)'); c.fillStyle = lg(c, 0, -290, 0, 20, 'rgba(0,0,0,0)', ca('#ffb648', 0.34 * o)); c.beginPath(); c.moveTo(-330, 0); c.bezierCurveTo(-330, -390, 330, -390, 330, 0); c.ellipse(0, 0, 330, 40, 0, 0, Math.PI); c.fill(); lathe(c, 0, crv([[9, -350], [22, -342], [26, -326], [14, -310], [12, -300], [36, -288]], 6), SILV, 0.2); });
};
export const C0440ClocheReveal: React.FC = () => <Cv draw={draw} bg={bg} />;
