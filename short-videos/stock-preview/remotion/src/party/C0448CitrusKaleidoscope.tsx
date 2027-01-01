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
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k: number) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
/** Hirisan sitrus tampak atas. */
const sctr = (c: C, x: number, y: number, r: number, rot: number, peel: string, pith: string, pulp: string, n = 9) => at(c, x, y, rot, 1, () => { el(c, 0, 0, r, r, peel); el(c, 0, 0, r * 0.92, r * 0.92, pith); for (let i = 0; i < n; i++) { const a = (i / n) * TAU, b = ((i + 1) / n) * TAU, m = (a + b) / 2, q = 0.07; c.fillStyle = rg(c, 0, 0, r * 0.85, mx(pulp, '#ffffff', 0.35), pulp, pulp); c.beginPath(); c.moveTo(Math.cos(m) * r * 0.09, Math.sin(m) * r * 0.09); c.lineTo(Math.cos(a + q) * r * 0.76, Math.sin(a + q) * r * 0.76); c.quadraticCurveTo(Math.cos(m) * r * 0.93, Math.sin(m) * r * 0.93, Math.cos(b - q) * r * 0.76, Math.sin(b - q) * r * 0.76); c.closePath(); c.fill(); c.strokeStyle = ca('#ffffff', 0.28); c.lineWidth = r * 0.014; for (const u of [-0.5, 0, 0.5]) { const e = m + (u * TAU) / n / 1.7; c.beginPath(); c.moveTo(Math.cos(e) * r * 0.34, Math.sin(e) * r * 0.34); c.lineTo(Math.cos(e) * r * 0.7, Math.sin(e) * r * 0.7); c.stroke(); } } });

/** Kaleidoskop sitrus: cincin hirisan limau, oren dan limau gedang berputar simetri memenuhi bingkai. */
const PC = [['#ef7d12', '#fff0d2', '#ffa12c'], ['#58a024', '#f2fbdc', '#a4d84a'], ['#f2c21c', '#fffbe0', '#ffe04a'], ['#f0654a', '#ffeadc', '#ff6a70']];
let SL: HTMLCanvasElement[] | null = null;
const draw = (c: C, t: number) => {
  SL ??= PC.map((q, i) => mk((k) => { k.translate(200, 200); sh(k, 8, 12, 196, 196, 0.5, '#7a1a00'); sctr(k, 0, 0, 180, 0, q[0], q[1], q[2], [10, 8, 9, 11][i]); k.globalCompositeOperation = 'source-atop'; k.fillStyle = rg(k, -50, -60, 260, 'rgba(255,255,255,.35)', 'rgba(255,255,255,0)', 'rgba(120,20,0,.28)'); k.fillRect(-200, -200, 400, 400); }, 400, 400, 2));
  full(c, rg(c, W / 2, H / 2, 1100, '#ffe27a', '#ff9a2e', '#d93a3a')); const X = W / 2, Y = H / 2, br = 0.5 - 0.5 * Math.cos(TAU * t); for (let i = 0; i < 24; i++) { const a = (i / 24 + t / 12) * TAU; if (i % 2) pg(c, [[X, Y], [X + Math.cos(a) * 1200, Y + Math.sin(a) * 1200], [X + Math.cos(a + TAU / 24) * 1200, Y + Math.sin(a + TAU / 24) * 1200]], 'rgba(255,240,150,.28)'); }
  const ring = (R: number, n: number, s: number, k: number, dir: number, spin: number, ph: number) => { for (let i = 0; i < n; i++) { const a = (i / n + (dir * t) / n + ph) * TAU, x = X + Math.cos(a) * R, y = Y + Math.sin(a) * R; if (x < -s || x > W + s || y < -s || y > H + s) continue; at(c, x, y, a + spin * TAU * t, s / 180, () => c.drawImage(SL![k], -200, -200, 400, 400)); } };
  ring(1010, 24, 190, 2, 1, -1, 0); ring(820 + 24 * br, 20, 150 + 14 * br, 0, -1, 1, 0.02); ring(650 - 20 * br, 16, 120, 1, 1, -1, 0); ring(510 + 26 * br, 12, 142, 3, -1, 1, 0.04); ring(352 - 16 * br, 12, 96 + 10 * br, 2, 1, -1, 0); ring(222 + 20 * br, 6, 112, 0, -1, 1, 0.08); ring(0, 1, 158 + 14 * br, 1, 0, 1, 0);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + 0.26; spk(c, X + Math.cos(a) * 430, Y + Math.sin(a) * 430, 54, '#fff6c0', pulse(fr(t * 2), (i % 3) / 3, 0.09) * 0.9); } glow(c, X, Y, 620, '#fff0a0', 0.18); c.save(); vig(c, 0.3, '#7a1000'); c.restore();
};
export const C0448CitrusKaleidoscope: React.FC = () => <Cv draw={draw} />;
