import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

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
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k: number) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
const GOLD: Stop[] = [[0, '#5e3a08'], [0.12, '#b9812a'], [0.26, '#ffe9a6'], [0.36, '#e0a93f'], [0.55, '#8a5614'], [0.72, '#d79b34'], [0.84, '#fff0bd'], [0.93, '#b27823'], [1, '#4c2e06']];

/** Napkin kain berlipat: kipas pleat membuka dan menutup di atas pinggan, kelopak teratai napkin beralun. */
const X = 660, Y = 690;
const bg = (c: C) => { full(c, rg(c, 700, 420, 1400, '#fff5f2', '#f8dfdb', '#e6bdbb')); for (let i = 0; i < 9; i++) { c.fillStyle = lg(c, i * 240, 0, i * 240 + 240, 0, 'rgba(255,255,255,.0)', 'rgba(255,255,255,.3)', 'rgba(190,120,125,.08)'); c.fillRect(i * 240, 0, 240, 800); } pf(c, 'M0 850C500 830 1500 830 1920 850L1920 1080L0 1080Z', lg(c, 0, 840, 0, H, '#ffffff', '#ecd3cf')); sh(c, X + 20, 950, 520, 60, 0.38, '#8a4a50'); el(c, X, 926, 470, 76, '#dcd3cf'); el(c, X, 914, 470, 76, rg(c, X - 120, 890, 560, '#ffffff', '#faf6f3', '#e2d9d4')); es(c, X, 912, 440, 66, '#dcb878', 5); el(c, X, 916, 320, 44, 'rgba(160,130,125,.16)'); };
const draw = (c: C, t: number) => {
  const o = 0.5 - 0.5 * Math.cos(TAU * t), sp = 0.34 + 1.02 * sm(0.04, 0.96, o), n = 22, R = 560;
  el(c, X + 10, 912, 200 + 90 * o, 26, 'rgba(120,60,65,.22)');
  for (const s of [0, 1]) { const base = [X, 890]; const P = arr(n + 1, (i) => { const a = -Math.PI / 2 - sp + (2 * sp * i) / n, r = R * (i % 2 ? 1 : 0.955) * (s ? 1 : 1.0); return [base[0] + Math.cos(a) * r, base[1] + Math.sin(a) * r]; }); if (!s) { pg(c, [base, ...P.map((p) => [p[0] + 20, p[1] + 20])], 'rgba(140,70,75,.16)'); continue; }
    for (let i = 0; i < n; i++) { const a = -Math.PI / 2 - sp + (2 * sp * (i + 0.5)) / n, l = 0.5 + 0.5 * Math.cos(a + 2.2), d = i % 2; pg(c, [base, P[i], P[i + 1]], lg(c, base[0], base[1], P[i][0], P[i][1], mx('#c9868c', '#e9b0b2', l), mx(d ? '#eab3b5' : '#fbe0de', '#ffffff', d ? l * 0.35 : 0.3 + l * 0.5))); } for (let i = 0; i < n; i += 1) ln(c, [base, P[i]], i % 2 ? 'rgba(255,255,255,.65)' : 'rgba(165,85,92,.3)', 2.2);
    for (const k of [0.93, 0.89]) ln(c, P.map((p) => [base[0] + (p[0] - base[0]) * k, base[1] + (p[1] - base[1]) * k]), '#d3a860', k > 0.9 ? 6 : 2.5); }
  // teratai napkin
  const pet = (a: number, l: number, w: number, h: string, h2: string) => at(c, X, 880, a, 1, () => { const d = `M0 20C${-w} ${-l * 0.15} ${-w * 0.9} ${-l * 0.66} 0 ${-l}C${w * 0.9} ${-l * 0.66} ${w} ${-l * 0.15} 0 20Z`; c.save(); c.translate(5, 7); pf(c, d, 'rgba(140,70,75,.2)'); c.restore(); pf(c, d, lg(c, -w, 0, w, 0, h, h2, h)); ln(c, [[0, 14], [0, -l * 0.94]], 'rgba(190,120,125,.45)', 2.4); });
  const b = 0.05 * wave(t, 2); for (const a of [-1.3, 1.3, -0.95, 0.95]) pet(a * (1 + b), 232, 74, '#f0ced0', '#fff7f5'); for (const a of [-0.58, 0.58]) pet(a * (1 - b), 226, 76, '#f6dadb', '#ffffff'); for (const a of [-0.24, 0.24]) pet(a * (1 + b), 214, 70, '#f9e3e2', '#ffffff'); pet(0.01 * wave(t, 1), 196, 66, '#fbeceb', '#ffffff');
  rr(c, X - 78, 872, 156, 34, 17, lg(c, X - 78, 0, X + 78, 0, ...GOLD)); for (let i = 0; i < 9; i++) el(c, X - 60 + i * 15, 889, 4.4, 4.4, '#fff3cf');
  for (let i = 0; i < 12; i++) { const u = fr(t + i * 0.618), x = 90 + ((i * 173) % 1100) + 50 * Math.sin(u * 7 + i), y = -40 + 960 * u; at(c, x, y, u * 9 + i, 0.8, () => { c.scale(1, 0.35 + 0.65 * Math.abs(Math.sin(u * 12 + i))); pf(c, 'M0 -22C18 -16 20 12 0 22C-20 12 -18 -16 0 -22Z', i % 2 ? '#f0b8ba' : '#fff'); }); }
  for (let i = 0; i < 6; i++) spk(c, X + Math.cos(-Math.PI / 2 - sp + (2 * sp * (i + 0.5)) / 6) * 524, 890 + Math.sin(-Math.PI / 2 - sp + (2 * sp * (i + 0.5)) / 6) * 524, 34, '#ffe9b8', pulse(fr(t * 2), i / 6, 0.06));
};
export const C0442NapkinOrigami: React.FC = () => <Cv draw={draw} bg={bg} />;
