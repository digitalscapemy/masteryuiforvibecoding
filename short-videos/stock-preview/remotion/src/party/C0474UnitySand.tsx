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
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** Tukar lukisan asas kepada sapuan berus: n sapuan, panjang L, tebal T, arah dir(x,y). */
const oil = (f: (c: C) => void, c: C, n: number, L: number, T: number, seed: number, dir: (x: number, y: number) => number, dots = false) => { const k = mk(f, W, H, 0.5), d = k.getContext('2d', {willReadFrequently: true})!.getImageData(0, 0, W / 2, H / 2).data, r = mulberry32(seed); c.drawImage(k, 0, 0, W, H); c.lineCap = 'round'; for (let i = 0; i < n; i++) { const z = 1 - (i / n) * 0.72, x = r() * W, y = r() * H, p = (Math.floor(y / 2) * (W / 2) + Math.floor(x / 2)) * 4, j = (r() - 0.5) * 38, a = dir(x, y) + (r() - 0.5) * 0.5, l = L * z * (0.6 + r() * 0.7); c.globalAlpha = 0.72; const q = `rgb(${d[p] + j | 0},${d[p + 1] + j | 0},${d[p + 2] + j | 0})`; if (dots) el(c, x, y, T * z, T * z, q); else ln(c, [[x - Math.cos(a) * l, y - Math.sin(a) * l], [x + Math.cos(a) * l, y + Math.sin(a) * l]], q, T * z * (0.6 + r() * 0.8)); } c.globalAlpha = 1; };

/** Pointillism: dua warna pasir mengalir dari dua balang kecil membentuk lapisan beralun di dalam pasu. */
const X = 960, VS = 'M-96 -250C-90 -190 -190 -120 -196 20C-200 150 -130 240 -70 250L70 250C130 240 200 150 196 20C190 -120 90 -190 96 -250Z', VY = 720;
const base = (c: C) => { full(c, lg(c, 0, 0, 0, 560, '#7fc4e8', '#cfeaf0', '#ffe6c9')); el(c, 1560, 250, 90, 90, '#fff0b0'); for (let i = 0; i < 8; i++) el(c, 200 + i * 240, 160 + (i % 3) * 60, 150, 26, '#ffffff'); rr(c, 0, 500, W, 260, 0, lg(c, 0, 500, 0, 760, '#2f9fb8', '#5fc8c4', '#bfeee0')); for (let i = 0; i < 16; i++) el(c, (i * 257) % W, 530 + ((i * 41) % 190), 130, 6, '#e6fbf6'); pf(c, 'M0 760C400 700 900 790 1300 740S1800 720 1920 750L1920 1080L0 1080Z', lg(c, 0, 720, 0, H, '#fbe3b8', '#eec48a')); el(c, X + 30, 975, 330, 36, '#c9955f'); };
const bg = (c: C) => { oil(base, c, 34000, 1, 9, 31, () => 0, true); };
const AC = ['#1f9fae', '#4fc4c4', '#8fe0d6'], BC = ['#f0654a', '#ff8f6a', '#ffb89a'];
const GR0 = (() => { const r = mulberry32(6); return arr(5200, () => ({x: -198 + r() * 396, y: -230 + r() * 480, c: Math.floor(r() * 3), s: 3.4 + r() * 3.4, j: r()})); })();
const draw = (c: C, t: number) => {
  const f = ud(t, 0.02, 0.66, 0.84, 0.98), top = 236 - 300 * f, pr = t > 0.02 && t < 0.68 ? Math.min(1, (t - 0.02) * 20) * Math.min(1, (0.68 - t) * 20) : 0;
  at(c, X, VY, 0, 1, () => { pf(c, VS, 'rgba(255,255,255,.38)'); c.save(); c.clip(new Path2D(VS)); for (const g of GR0) { const y0 = top + 14 * Math.sin(g.x * 0.03 + 1) - 22 * Math.exp(-((Math.abs(g.x) - 46) ** 2) / 1600); if (g.y < y0) continue; const d = 236 - g.y, b = Math.sin((d + 20 * Math.sin(g.x * 0.026 + d * 0.012)) * 0.092) + (g.j - 0.5) * 0.3 > 0; el(c, g.x, g.y, g.s, g.s, (b ? AC : BC)[g.c]); } for (let i = 0; i < 160; i++) { const u = fr(t * 2 + i * 0.618), x = -180 + ((i * 47) % 360); if (pr > 0) el(c, x + Math.sign(x) * 10 * u, top - 14 + 26 * u, 4, 4, ca((x < 0 ? AC : BC)[i % 3], pr * (1 - u))); } c.restore(); });
  for (const s of [-1, 1]) { const cols = s < 0 ? AC : BC, tl = 0.3 + 1.42 * sm(0, 1, pr), jx = X + s * (270 - 20 * pr), jy = 300; at(c, jx, jy, -s * tl, [s, 1], () => { const J = 'M-60 -120L60 -120C70 -60 74 40 66 120L-66 120C-74 40 -70 -60 -60 -120Z'; pf(c, J, 'rgba(255,255,255,.45)'); c.save(); c.clip(new Path2D(J)); const lv = -60 + 150 * f; for (let i = 0; i < 620; i++) { const x = -72 + ((i * 61.8) % 144), y = -118 + ((i * 37.7) % 236); if (y > lv + x * 0.4 * pr) el(c, x, y, 5, 5, cols[i % 3]); } c.restore(); ps(c, J, 'rgba(255,255,255,.9)', 5); for (let i = 0; i < 24; i++) el(c, -56 + i * 4.9, -120, 4, 4, i % 2 ? '#fff' : '#cfe3ea'); });
    if (pr > 0.5) { const x0 = jx - s * 118, y0 = jy + 30; for (let i = 0; i < 260; i++) { const u = fr(t * 9 + i * 0.618), x = x0 + (X + s * 36 - x0) * Math.sqrt(u) + (((i * 0.377) % 1) - 0.5) * (16 - 6 * u), y = y0 + (VY + top - 6 - y0) * u * (0.4 + 0.6 * u); el(c, x, y, 4.2, 4.2, cols[i % 3]); } } }
  at(c, X, VY, 0, 1, () => { ps(c, VS, 'rgba(255,255,255,.95)', 7); ps(c, VS, 'rgba(90,140,160,.4)', 2); es(c, 0, -250, 96, 14, 'rgba(255,255,255,.95)', 6); for (let i = 0; i < 26; i++) el(c, -150 - 14 * Math.sin(i * 0.12) + i * 1.5, -60 + i * 7, 5, 5, 'rgba(255,255,255,.6)'); });
  for (let k = 0; k < 3; k++) for (let i = 0; i < 90; i++) { const x = i * 22, y = 706 + k * 17 + 11 * Math.sin(x * 0.006 + k) + 15 * wave(t, 1, k * 0.2 + x * 0.0003); if (Math.abs(x - X) < 200) continue; el(c, x, y, 5.5, 5.5, k % 2 ? '#dff8f2' : '#ffffff'); }
};
export const C0474UnitySand: React.FC = () => <Cv draw={draw} bg={bg} />;
