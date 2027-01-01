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
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const GOLD: Stop[] = [[0, '#5e3a08'], [0.12, '#b9812a'], [0.26, '#ffe9a6'], [0.36, '#e0a93f'], [0.55, '#8a5614'], [0.72, '#d79b34'], [0.84, '#fff0bd'], [0.93, '#b27823'], [1, '#4c2e06']];
const beam = (c: C, x: number, y: number, ang: number, len: number, w0: number, w1: number, h: string, a: number) => { c.save(); c.globalCompositeOperation = 'lighter'; c.translate(x, y); c.rotate(ang); for (const k of [1, 0.66, 0.36]) { c.fillStyle = lg(c, 0, 0, 0, len, ca(h, a * 0.5), [0.5, ca(h, a * 0.2)], [1, ca(h, 0)]); c.beginPath(); c.moveTo(-w0 * k, 0); c.lineTo(w0 * k, 0); c.lineTo(w1 * k, len); c.lineTo(-w1 * k, len); c.fill(); } c.restore(); };

/** Koridor permaidani merah malam dengan bintang cahaya menyala di lantai, kamera mara ke hadapan. */
const F = 900, N = 10, PZ = 300; const P = (x: number, y: number, z: number) => [960 + (x * F) / z, 430 + (y * F) / z, F / z]; const bg = (c: C) => { full(c, lg(c, 0, 0, 0, 480, '#07061a', '#1a1038', '#4a2040')); glow(c, 960, 430, 760, '#ffb45a', 0.5); c.fillStyle = lg(c, 0, 430, 0, H, '#3a1a30', '#120a1e', '#070512'); c.fillRect(0, 432, W, 650); };
const draw = (c: C, t: number) => {
  for (let i = 0; i < 8; i++) { const s = i % 2 ? 1 : -1; beam(c, 960 + s * (120 + (i >> 1) * 230), 440, Math.PI + s * (0.16 + 0.1 * (i >> 1)) + 0.1 * wave(t, 1, i * 0.13), 900, 8, 90, i % 3 ? '#ffcf8a' : '#c9a0ff', 0.2); } for (let i = 0; i < 60; i++) { const a = 0.4 + 0.6 * Math.max(0, wave(t, 1 + (i % 3), i * 0.37)); el(c, (i * 373) % W, (i * 149) % 400, 1.8, 1.8, `rgba(255,244,220,${0.7 * a})`); }
  const off = fr(t * 2) * PZ, w2 = Math.floor(t * 2); pg(c, [P(-190, 260, 3600), P(190, 260, 3600), P(190, 260, 240), P(-190, 260, 240)], lg(c, 0, 490, 0, H, '#e0485a', '#b81c34', '#6a0c1e')); for (const s of [-1, 1]) pg(c, [P(s * 190, 260, 3600), P(s * 172, 260, 3600), P(s * 172, 260, 240), P(s * 190, 260, 240)], lg(c, 0, 490, 0, H, '#ffe9a8', '#e0a93f', '#8a5a14')); glow(c, 960, 430, 300, '#fff3d0', 0.9); el(c, 960, 430, 50, 56, 'rgba(255,255,255,.75)');
  for (let i = N; i >= 0; i--) { const z = i * PZ - off + 330, wi = (((i + w2) % 2) + 2) % 2, al = Math.min(1, Math.max(0, (z - 250) / 160)) * Math.min(1, Math.max(0, (N * PZ + 330 - z) / 900)); if (al <= 0) continue; const o = [0, 260, z]; const near = Math.max(0, 1 - Math.abs(z - 1000) / 900), pw = 0.55 + 0.45 * near; const S = (r: number, k: number, rot: number) => arr(10, (j) => { const a = rot + (j / 10) * TAU, q = j % 2 ? r * k : r; return P(o[0] + Math.sin(a) * q, 260, z + Math.cos(a) * q * 1.0); }); const c0 = P(0, 259, z), k0 = c0[2]; c.globalAlpha = al; c.save(); c.translate(c0[0], c0[1]); c.scale(1, 0.34); glow(c, 0, 0, 230 * k0, '#ffcf6a', 0.75 * pw); c.restore(); pg(c, S(112, 0.45, 0), '#7a4c10'); pg(c, S(104, 0.45, 0), mx('#e0a93f', '#fff6d0', pw)); pg(c, S(66, 0.45, 0), mx('#c98a2c', '#ffffff', pw * 0.8));
    for (const s of [-1, 1]) { const a = P(s * 262, 260, z + 60), b = P(s * 262, 96, z + 60), k = a[2]; sh(c, a[0] + 8 * k, a[1], 46 * k, 9 * k, 0.5); el(c, a[0], a[1], 34 * k, 10 * k, '#a8741e'); rr(c, a[0] - 8 * k, b[1], 16 * k, a[1] - b[1], 3, lg(c, a[0] - 8 * k, 0, a[0] + 8 * k, 0, ...GOLD)); el(c, b[0], b[1] - 8 * k, 15 * k, 15 * k, rg(c, b[0] - 5 * k, b[1] - 14 * k, 22 * k, '#fff6d6', '#e0a93f', '#7a4c10')); glow(c, b[0], b[1] - 8 * k, 74 * k, '#ffd98a', 0.5); const q = P(s * 262, 104, z + 60 + PZ), m = P(s * 262, 176, z + 60 + PZ * 0.5); if (z + PZ < N * PZ) { ps(c, `M${b[0]} ${b[1] + 6 * k}Q${m[0]} ${m[1] + 20 * m[2]} ${q[0]} ${q[1]}`, '#5f0c1e', 15 * m[2]); ps(c, `M${b[0]} ${b[1] + 6 * k}Q${m[0]} ${m[1] + 20 * m[2]} ${q[0]} ${q[1]}`, '#c9283e', 8 * m[2]); } } c.globalAlpha = 1; void wi; }
  for (let i = 0; i < 46; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618), p = P(-600 + ((i * 173) % 1200), 250 - 620 * u, 500 + ((i * 97) % 1500)); glow(c, p[0], p[1], 16, '#ffdf9a', 0.8 * Math.sin(Math.PI * u)); } vig(c, 0.4, '#04030e');
};
export const C0525CarpetStarsPath: React.FC = () => <Cv draw={draw} bg={bg} />;
