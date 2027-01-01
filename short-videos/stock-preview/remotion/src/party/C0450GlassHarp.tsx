import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, pulse, TAU, useT, W} from '../lib';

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
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k: number) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const clip = (c: C, d: string, f: () => void) => { c.save(); c.clip(new Path2D(d)); f(); c.restore(); };

/** Garisan bercahaya: gelas berair dipalu tongkat kecil, gelombang bunyi dan riak naik bergilir. */
const bg = (c: C) => { full(c, lg(c, 0, 0, 0, H, '#080a24', '#141a4a', '#0a0c2a')); glow(c, 960, 700, 1000, '#2a4ad0', 0.24); ln(c, [[0, 916], [W, 916]], 'rgba(140,190,255,.5)', 2.5); c.fillStyle = lg(c, 0, 916, 0, H, 'rgba(60,110,230,.22)', 'rgba(10,12,40,0)'); c.fillRect(0, 916, W, 164); };
const N = 9, HU = ['#5ff0ff', '#6fd0ff', '#8fb4ff', '#b49cff', '#e08cff', '#ff8fc8', '#ffb08a', '#ffd86a', '#b8f58a'];
const draw = (c: C, t: number) => {
  // urutan nada: setiap gelas berbunyi sekali, kemudian akord
  for (let k = 0; k < N; k++) {
    const x = 184 + k * 194, p = fr(t - (k * 0.09 + 0.06)), v = Math.exp(-p * 6.5) * (1 - sm(0.8, 1, p)) * sm(0, 0.012, p), h = HU[k], lv = 720 - k * 24, vib = 6 * v * Math.sin(p * TAU * 42), Y = 916;
    const g = (s: number) => `M${x - 62 - vib * s} 520C${x - 84 - vib} 640 ${x - 62} 748 ${x - 8} 762L${x - 7} 884C${x - 8} 904 ${x - 52} 906 ${x - 58} 914L${x + 58} 914C${x + 52} 906 ${x + 8} 904 ${x + 7} 884L${x + 8} 762C${x + 62} 748 ${x + 84 + vib} 640 ${x + 62 + vib * s} 520`;
    glow(c, x, 640, 220, h, 0.1 + 0.5 * v); clip(c, g(1) + 'Z', () => { c.beginPath(); c.moveTo(x - 110, 780); for (let i = 0; i <= 20; i++) c.lineTo(x - 110 + i * 11, lv + (3 + 15 * v) * Math.sin(i * 1.15 + TAU * t * 6) * (0.4 + v)); c.lineTo(x + 110, 780); c.closePath(); c.fillStyle = lg(c, 0, lv, 0, 770, ca(h, 0.5 + 0.4 * v), ca(h, 0.08)); c.fill(); c.strokeStyle = h; c.lineWidth = 3.5; c.stroke(); });
    for (const [w, a] of [[16, 0.07], [9, 0.16]]) ps(c, g(1), ca(h, a + 0.25 * v), w); ps(c, g(1), mx(h, '#ffffff', 0.25 + 0.5 * v), 3.6); for (const [w, a] of [[9, 0.2], [3.6, 1]]) es(c, x, 520, 62 + Math.abs(vib), 11, ca(mx(h, '#ffffff', 0.3), a), w); ps(c, `M${x - 48} 560C${x - 58} 630 ${x - 50} 690 ${x - 36} 720`, 'rgba(255,255,255,.35)', 4);
    c.globalAlpha = 0.16; at(c, 0, 1832, 0, [1, -1], () => ps(c, g(1), h, 3)); c.globalAlpha = 1;
    for (let j = 0; j < 5; j++) { const q = p * 1.5 - j * 0.07; if (q > 0 && q < 1) { const a = (1 - q) ** 1.6 * 0.95; es(c, x, 500 - 300 * q, 40 + 90 * q, 12 + 26 * q, ca(h, a), 4.5 * (1 - q) + 1); } }
    for (let j = 0; j < 4; j++) { const q = p * 1.6 - j * 0.05; if (q > 0 && q < 1) el(c, x + Math.sin(j * 2.2 + q * 5) * 50 * (0.4 + q), 480 - 330 * q, 7 * (1 - q), 7 * (1 - q), '#ffffff'); }
    const m = pulse(p, 0.0, 0.022), mx0 = x + 74 + 46 * (1 - m), my = 470 - 40 * (1 - m), va = Math.exp(-((Math.min(p, 1 - p) / 0.055) ** 2)); if (va > 0.02) { c.globalAlpha = va; ln(c, [[mx0, my + 50], [mx0 + 120, my - 90]], '#dfe8ff', 5); el(c, mx0, my + 50, 13, 13, '#ffffff'); c.globalAlpha = 1; }
  }
  const P = arr(97, (i) => { const x = i * 20; let y = 0; for (let k = 0; k < N; k++) { const p = fr(t - (k * 0.09 + 0.06)), v = Math.exp(-p * 4) * (1 - sm(0.75, 1, p)) * sm(0, 0.02, p); y += v * 34 * Math.sin(x * (0.018 + k * 0.006) - TAU * t * (4 + k)) ; } return [x, 1000 + y * Math.sin((Math.PI * i) / 96)]; }); ln(c, P, 'rgba(120,190,255,.2)', 12); ln(c, P, '#a8d8ff', 3.5);
};
export const C0450GlassHarp: React.FC = () => <Cv draw={draw} bg={bg} />;
