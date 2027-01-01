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
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });
/** Bunga ros tampak depan, lapisan kelopak; o = darjah mekar 0..1. */
const rose = (c: C, x: number, y: number, r: number, a: string, b: string, rot = 0, o = 1) => at(c, x, y, rot, 1, () => { const L = [[1, 7, 0.4], [0.8, 6, 0.38], [0.6, 5, 0.32], [0.42, 4, 0.25], [0.25, 3, 0.17]], dk = mx(b, '#4a1420', 0.22), lt = mx(a, '#ffffff', 0.45); el(c, 0, 0, r * 0.7, r * 0.7, b); L.forEach(([k, n, q], i) => { const z = 0.62 + 0.38 * o * (1 - i * 0.05); for (let j = 0; j < n; j++) { const an = (j / n) * TAU + i * 0.62, d = r * k * 0.6 * z, px = Math.cos(an) * d, py = Math.sin(an) * d, w = r * (q + 0.05), h = w * 0.74, nx = -Math.sin(an), ny = Math.cos(an); at(c, px, py, an, 1, () => { c.beginPath(); c.moveTo(-h * 1.1, -w * 0.55); c.bezierCurveTo(-h * 0.3, -w * 1.25, h * 0.95, -w * 1.1, h, -w * 0.18); c.bezierCurveTo(h * 1.12, w * 0.3, h * 0.7, w * 1.2, -h * 1.1, w * 0.6); c.closePath(); c.fillStyle = lg(c, -h * 0.9, w * 0.5, h * 0.8, -w * 0.4, dk, [0.3, mx(b, a, 0.35)], [0.68, a], lt); c.fill(); c.strokeStyle = ca(lt, 0.9); c.lineWidth = Math.max(0.5, r * 0.018); c.beginPath(); c.moveTo(-h * 0.5, -w * 0.95); c.bezierCurveTo(h * 0.2, -w * 1.15, h * 0.95, -w, h, -w * 0.18); c.bezierCurveTo(h * 1.1, w * 0.2, h * 0.9, w * 0.7, h * 0.3, w * 0.88); c.stroke(); }); void nx; void ny; } }); c.strokeStyle = dk; c.lineWidth = r * 0.03; c.beginPath(); for (let i = 0; i < 26; i++) { const u = i / 25, q = u * 9; c.lineTo(Math.cos(q) * r * 0.15 * u, Math.sin(q) * r * 0.15 * u); } c.stroke(); });
/** Lukisan piksel: f(p) melukis segi empat pada grid gw×gh. */
const px = (c: C, s: number) => (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x) * s, Math.round(y) * s, Math.round(w) * s, Math.round(h) * s); };

/** Gouache: gerbang bunga di tebing laut, kain sifon berkibar dan ombak memukul pantai. */
const dry = (c: C, x: number, y: number, w: number, h: number, a: string, n: number, seed: number, sl = 0) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { const X0 = x + r() * w, Y = y + r() * h, l = 40 + r() * 160; ln(c, [[X0, Y], [X0 + l, Y + l * sl + (r() - 0.5) * 8]], ca(a, 0.08 + r() * 0.2), 4 + r() * 14); } };
const bg = (c: C) => {
  full(c, lg(c, 0, 0, 0, 560, '#8fc8ea', '#dff0f2', '#fde7d2')); dry(c, -100, 0, W + 100, 420, '#ffffff', 90, 3); dry(c, -100, 300, W + 100, 220, '#ffd9c0', 70, 4); for (const [x, y, s] of [[300, 180, 1], [1560, 130, 0.8], [860, 110, 0.6]]) for (let i = 0; i < 6; i++) el(c, x + (i - 2.5) * 52 * s, y - 20 * Math.sin(i * 1.3) * s, 60 * s, 30 * s, 'rgba(255,255,255,.75)');
  pf(c, 'M0 560L0 500C120 470 240 480 330 520L400 560Z', '#a9b8cf'); c.fillStyle = lg(c, 0, 550, 0, H, '#3f8fc0', '#1f6fa8', '#0f4f88'); c.fillRect(0, 552, W, 530); dry(c, -100, 556, W + 100, 400, '#8fd0e0', 130, 6); dry(c, -100, 600, W + 100, 420, '#0f4a80', 90, 7);
  pf(c, 'M760 1080C740 980 820 940 800 870C860 800 900 790 980 770L1920 740L1920 1080Z', '#c9b08a'); pf(c, 'M760 1080C740 980 820 940 800 870C850 890 830 960 900 1000C880 1040 900 1060 900 1080Z', '#8f7050'); dry(c, 860, 870, 1060, 210, '#e9d4ac', 90, 8); dry(c, 860, 880, 1060, 200, '#9a7c58', 60, 9, 0.3); pf(c, 'M800 872C900 780 1400 740 1920 742L1920 850C1400 830 1000 850 800 872Z', '#8fb46a'); dry(c, 830, 780, 1060, 66, '#c9dc8a', 80, 10); dry(c, 860, 790, 1060, 66, '#5f8a4a', 60, 11); };
const X = 1330, Y = 830;
const draw = (c: C, t: number) => {
  for (let k = 0; k < 6; k++) { const y = 620 + k * 76, d = k % 2 ? 1 : -1; c.beginPath(); for (let x = 0; x <= 980; x += 20) c.lineTo(x, y + (5 + k * 2) * Math.sin((x / 320) * TAU + d * TAU * t * 2 + k)); c.strokeStyle = `rgba(230,248,250,${0.35 + k * 0.06})`; c.lineWidth = 5 + k * 1.5; c.setLineDash([120 + k * 20, 70]); c.stroke(); c.setLineDash([]); }
  for (let i = 0; i < 2; i++) { const u = fr(t + i * 0.5), x = i ? -60 + 1000 * u : 940 - 1000 * u, s = i ? 1 : 0.7, a = Math.min(1, Math.sin(Math.PI * u) * 5); c.globalAlpha = a; at(c, x, 612 + i * 56, 0.04 * wave(t, 3, i * 0.4), [i ? s : -s, s], () => { pf(c, 'M-44 0L44 0L30 20L-30 20Z', '#8a4a34'); pf(c, 'M0 -6L0 -96C40 -70 50 -30 46 -6Z', '#ffffff'); pf(c, 'M-6 -6L-6 -84C-30 -56 -36 -26 -34 -6Z', '#ffe2cc'); }); c.globalAlpha = 1; }
  const f0 = 0.5 + 0.5 * wave(t, 2); for (let i = 0; i < 9; i++) el(c, 760 + Math.sin(i * 2) * 44 - i * 2, 890 + i * 22, 50 + 26 * f0, 11 + 6 * f0, `rgba(255,255,255,${0.35 + 0.3 * f0})`);
  for (const s of [-1, 1]) for (let i = 2; i >= 0; i--) { const x = X + s * (250 + i * 78), y = Y + 40 + (2 - i) * 46, k = 0.72 + (2 - i) * 0.13; at(c, x, y, 0, [k * s, k], () => { ps(c, 'M-34 0L-30 -66M34 0L30 -66M-30 -66L-38 -150M30 -66L30 -150', '#ffffff', 8); rr(c, -38, -74, 74, 15, 5, '#f4f0e8'); rr(c, -42, -156, 76, 46, 10, '#ffffff'); ps(c, `M-20 -132Q${-10 + 20 * wave(t, 2, i * 0.2)} -80 ${-26 + 26 * wave(t, 2, i * 0.2)} -24`, '#f6c6b0', 9); }); }
  for (const s of [-1, 1]) { rr(c, X + s * 190 - 11, Y - 480, 22, 480, 5, '#b98a5a'); rr(c, X + s * 190 - 11, Y - 480, 8, 480, 4, '#deb27c'); } rr(c, X - 216, Y - 492, 432, 24, 6, '#b98a5a'); rr(c, X - 216, Y - 492, 432, 9, 4, '#deb27c');
  // sifon
  for (const [s, l] of [[-1, 1], [1, 0.7]] as number[][]) for (let k = 0; k < 4; k++) { const w = (u: number) => wave(t, 2, -u * 0.5 + k * 0.08 + (s > 0 ? 0.3 : 0)); c.beginPath(); for (let i = 0; i <= 16; i++) { const u = i / 16; c.lineTo(X + s * (190 - k * 26) - 150 * u * u * l + 34 * w(u) * u, Y - 476 + 470 * u); } for (let i = 16; i >= 0; i--) { const u = i / 16; c.lineTo(X + s * (190 - k * 26) + 40 + 26 * u - 150 * u * u * l + 34 * wave(t, 2, -u * 0.5 + k * 0.08 + 0.12 + (s > 0 ? 0.3 : 0)) * u, Y - 476 + 470 * u); } c.closePath(); c.fillStyle = `rgba(255,${252 - k * 6},${248 - k * 12},${0.42 + k * 0.05})`; c.fill(); }
  const r = mulberry32(8); for (let i = 0; i < 46; i++) { const u = i / 45, x = X - 230 + 450 * u, y = Y - 486 - 20 * Math.sin(u * 9) + (r() - 0.5) * 50, a = r() * 6 + 0.1 * wave(t, 1, u); leaf(c, x, y, a, 62, 20, i % 3 ? '#6f9a5a' : '#a3c07a'); } for (let i = 0; i < 9; i++) leaf(c, X - 205 + (i % 3) * 14, Y - 440 + i * 38, 1.2 + (i % 2) * 0.9 + 0.1 * wave(t, 1, i * 0.1), 64, 20, i % 2 ? '#6f9a5a' : '#a3c07a');
  for (let i = 0; i < 20; i++) { const u = i < 14 ? i / 13 : 0, x = i < 14 ? X - 220 + 440 * u : X - 200 + (i % 2) * 34, y = i < 14 ? Y - 486 + (i % 3) * 18 - 20 : Y - 440 + (i - 14) * 48; rose(c, x, y, 26 + (i % 3) * 9, ['#ffd9c6', '#fff6ee', '#f5a890'][i % 3], ['#e59a7c', '#e6cdb8', '#c9684f'][i % 3], i + 0.05 * wave(t, 1, i * 0.1)); }
  for (let i = 0; i < 20; i++) { const u = fr(t + i * 0.618), x = X + 200 - 1400 * u + 40 * Math.sin(u * 9 + i), y = Y - 470 + 420 * u + ((i * 37) % 200) - 60; at(c, x, y, u * 12 + i, Math.min(1, u * 8) * Math.min(1, (1 - u) * 6), () => el(c, 0, 0, 12, 7, i % 2 ? '#ffc9b4' : '#fff')); }
};
export const C0455CliffArch: React.FC = () => <Cv draw={draw} bg={bg} />;
