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
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };
/** Kamera 3D: yaw, pitch, jarak, fokus, pusat skrin → [x, y, skala, kedalaman]. */
const cam = (yaw: number, pitch: number, dist: number, f: number, cx: number, cy: number) => { const a = Math.cos(yaw), b = Math.sin(yaw), p = Math.cos(pitch), q = Math.sin(pitch); return (x: number, y: number, z: number) => { const X = a * x + b * z, Z = -b * x + a * z, Y = p * y - q * Z, D = q * y + p * Z + dist, s = f / D; return [cx + X * s, cy - Y * s, s, D]; }; };

/** Wireframe bercahaya: tangga lingkaran menuju bintang, anak tangga menyala satu demi satu. */
const bg = (c: C) => { full(c, rg(c, 1330, 300, 1500, '#2a2470', '#12103c', '#070618')); const r = mulberry32(6); for (let i = 0; i < 260; i++) el(c, r() * W, r() * H, 0.8 + r() * 1.3, 0.8 + r() * 1.3, ca('#cfd4ff', 0.15 + r() * 0.5)); };
const draw = (c: C, t: number) => {
  const P = cam(TAU * t, -0.3, 1500, 1350, 1330, 600), N = 44, n = 22, A = (i: number) => (i / n) * TAU, Y = (i: number) => -430 + i * 18.6, G = '#ffc94a', B0 = '#5a5ae8'; for (let i = 0; i < 40; i++) { const u = (i * 0.618) % 1, a = i * 1.7, p = P(Math.cos(a) * (300 + 300 * u), -500 + 1000 * fr(i * 0.377 + t), Math.sin(a) * (300 + 300 * u)); el(c, p[0], p[1], 2.4, 2.4, ca('#a8b0ff', 0.6 * Math.sin(Math.PI * fr(i * 0.377 + t)))); }
  c.save(); c.globalCompositeOperation = 'lighter'; for (let r = 0; r < 4; r++) { const q = 300 + r * 90; c.beginPath(); for (let i = 0; i <= 90; i++) { const a = (i / 90) * TAU, p = P(Math.cos(a) * q, -450, Math.sin(a) * q); c.lineTo(p[0], p[1]); } c.strokeStyle = ca(B0, 0.45 - r * 0.1); c.lineWidth = 2; c.stroke(); } const S = arr(N, (i) => { const e = fr(t * 2 - i / N), L = Math.exp(-e * 5.5) * Math.min(1, e * 40), a = A(i), b = A(i + 0.92), y = Y(i), v = (an: number, r: number, yy: number) => P(Math.cos(an) * r, yy, Math.sin(an) * r), q = [v(a, 70, y), v(a, 260, y), v(b, 260, y), v(b, 70, y)], w = [v(a, 70, y - 16), v(a, 260, y - 16), v(b, 260, y - 16), v(b, 70, y - 16)], z = (q[0][3] + q[2][3]) / 2; return {z, d: () => { const f = Math.max(0.3, Math.min(1, 1.5 - (z - 1240) / 560)), h = mx(B0, G, Math.min(1, L * 1.3)); pg(c, q, ca(h, 0.07 * f + 0.36 * L)); for (const [lw, al] of [[9, 0.12], [2.6, 0.85]]) { ln(c, [...q, q[0]], ca(h, al * f * (0.55 + 0.45 * L)), lw); } ln(c, [...w, w[0]], ca(h, 0.35 * f), 1.6); for (let k = 0; k < 4; k++) ln(c, [q[k], w[k]], ca(h, 0.4 * f), 1.6); const r0 = v(a, 258, y), r1 = v(a, 258, y + 92); ln(c, [r0, r1], ca(h, 0.5 * f), 2); const r2 = v(A(i + 1), 258, Y(i + 1) + 92); if (i < N - 1) { ln(c, [r1, r2], ca(h, 0.15 * f), 10); ln(c, [r1, r2], ca(mx(h, '#ffffff', 0.3), 0.9 * f), 3.4); } if (L > 0.1) { const m = v((a + b) / 2, 165, y); glow(c, m[0], m[1], 120 * m[2], G, L * 0.34); } }}; }); S.sort((a, b) => b.z - a.z).forEach((s) => s.d()); for (const q of [-1, 1]) void q; const p0 = P(0, -450, 0), p1 = P(0, 420, 0); ln(c, [p0, p1], ca(B0, 0.3), 14); ln(c, [p0, p1], ca('#b8baff', 0.8), 3); c.restore();
  const T = P(0, 470, 0), pu = 0.75 + 0.25 * wave(t, 4); glow(c, T[0], T[1] - 20, 330, '#ffb93a', 0.55 * pu); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + (TAU * t) / 12 * 2, r = 92 + 12 * pu; ln(c, [[T[0] + Math.cos(a) * r, T[1] - 20 + Math.sin(a) * r], [T[0] + Math.cos(a) * (r + 36), T[1] - 20 + Math.sin(a) * (r + 36)]], ca('#ffe08a', 0.7), 3.4); } star(c, T[0], T[1] - 20, 72, 0.46, 5, 0, ca('#ffc94a', 0.35)); c.save(); c.globalCompositeOperation = 'lighter'; for (const [w, a] of [[14, 0.2], [4.5, 1]]) { c.beginPath(); for (let i = 0; i <= 10; i++) { const a2 = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 33 : 72; c.lineTo(T[0] + Math.cos(a2) * r, T[1] - 20 + Math.sin(a2) * r); } c.strokeStyle = ca('#fff0b8', a); c.lineWidth = w; c.stroke(); } c.restore(); vig(c, 0.35, '#04031a');
};
export const C0557GlowStaircase: React.FC = () => <Cv draw={draw} bg={bg} />;
