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
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
/** Jasad putaran tampak depan: prof [jejari, y]; col = gradien melintang; ry = nisbah elips. */
const lathe = (c: C, x: number, prof: number[][], col: Stop[], ry = 0.16) => {
  const R = Math.max(...prof.map((p) => p[0])), a = prof[0], z = prof[prof.length - 1];
  c.beginPath(); c.moveTo(x - a[0], a[1]); prof.forEach((p) => c.lineTo(x - p[0], p[1])); c.ellipse(x, z[1], z[0], z[0] * ry, 0, Math.PI, 0, true); [...prof].reverse().forEach((p) => c.lineTo(x + p[0], p[1])); c.closePath();
  c.fillStyle = lg(c, x - R, 0, x + R, 0, ...col); c.fill();
};
/** Kepingan hingar lembut (awan/kabus/asap) sebagai sprit. */
const puff = (r: number, h: string, a: number) => mk((c) => { c.fillStyle = rg(c, r, r, r, ca(h, a), [0.4, ca(h, a * 0.55)], [0.75, ca(h, a * 0.12)], [1, ca(h, 0)]); c.fillRect(0, 0, 2 * r, 2 * r); }, 2 * r, 2 * r, 1);
/** Warna logam dari k 0..1 melalui senarai hentian. */
const ramp = (s: string[], k: number) => { const q = Math.max(0, Math.min(0.9999, k)) * (s.length - 1), i = Math.floor(q); return mx(s[i], s[i + 1], q - i); };

/** Mikrofon vintaj krom berputar perlahan dalam asap teal, kilauan krom mengalir. */
const X = 1290; const bg = (c: C) => { full(c, rg(c, X, 420, 1300, '#2f7a7c', '#144448', '#061a1e')); glow(c, X - 200, 200, 620, '#9fe8e0', 0.2); vig(c, 0.5, '#020c0e'); };
let SM: HTMLCanvasElement[] | null = null; const env = (q: number) => { const s = ['#0e1a1e', '#3a5a60', '#dff2f2', '#ffffff', '#8fb0b4', '#2a4448', '#0c1618', '#5f868a', '#eefafa', '#a9c6c8', '#1c3236']; return ramp(s, q); };
const draw = (c: C, t: number) => {
  SM ??= ['#bff0ea', '#7fc4c8'].map((h) => puff(300, h, 0.2)); for (let i = 0; i < 12; i++) { const u = fr(t + i / 12), x = -300 + 2500 * u, y = 560 + 260 * Math.sin(i * 2.4) + 60 * Math.sin(u * 7 + i), s = 300 + 90 * Math.sin(i * 1.7); c.globalAlpha = 0.5 * Math.sin(Math.PI * u); c.drawImage(SM[i % 2], x - s * 1.4, y - s * 0.7, s * 2.8, s * 1.4); } c.globalAlpha = 1;
  const a = TAU * t, by = 1010; sh(c, X, by + 10, 250, 24, 0.6, '#000'); lathe(c, X, [[90, by - 40], [190, by - 16], [212, by], [212, by + 12]], ['#0c1618', [0.15, '#5f868a'], [0.3, '#f4ffff'], [0.45, '#7fa4a8'], [0.65, '#23393c'], [0.85, '#a9c6c8'], '#0c1618'], 0.14); rr(c, X - 17, 690, 34, by - 720, 6, lg(c, X - 17, 0, X + 17, 0, '#0c1618', [0.3, '#f4ffff'], [0.55, '#5f868a'], '#101e20')); rr(c, X - 30, 760, 60, 40, 8, lg(c, X - 30, 0, X + 30, 0, '#0c1618', [0.3, '#e6f6f6'], [0.55, '#4a6e72'], '#101e20')); ps(c, `M${X - 150} 560C${X - 150} 700 ${X - 60} 720 ${X} 720C${X + 60} 720 ${X + 150} 700 ${X + 150} 560`, '#14262a', 27); ps(c, `M${X - 150} 560C${X - 150} 700 ${X - 60} 720 ${X} 720C${X + 60} 720 ${X + 150} 700 ${X + 150} 560`, '#a9c6c8', 13); ps(c, `M${X - 153} 560C${X - 150} 690 ${X - 60} 712 ${X} 714`, '#ffffff', 4);
  // kepala: badan kapsul dengan rusuk; putaran = rusuk menegak bergerak
  const T0 = 170, B0 = 640, prof = (y: number) => { const u = (y - T0) / (B0 - T0); return 158 * Math.min(1, Math.sqrt(1 - Math.max(0, 1 - u / 0.3) ** 2)) * (u > 0.72 ? 1 - 0.28 * ((u - 0.72) / 0.28) ** 1.6 : 1); }; const shp = arr(48, (i) => { const y = T0 + ((B0 - T0) * i) / 47; return [X - prof(y), y]; }).concat(arr(48, (i) => { const y = B0 - ((B0 - T0) * i) / 47; return [X + prof(y), y]; })); pg(c, shp, '#081214'); c.save(); c.beginPath(); shp.forEach((p) => c.lineTo(p[0], p[1])); c.closePath(); c.clip(); glow(c, X, 400, 200, '#ff9a3a', 0.22 + 0.1 * wave(t, 2)); for (let j = 0; j < 40; j++) for (let i = 0; i < 26; i++) { const x = X - 156 + i * 12.5 + (j % 2) * 6, y = T0 + j * 12; el(c, x, y, 3.2, 3.2, 'rgba(160,190,194,.35)'); }
  const n = 14; for (let i = 0; i < n; i++) { const b = (i / n) * TAU + a / 2 * 0 + a * (2 / n) * (n / 2) / (n / 2); const z = Math.cos(b), s = Math.sin(b); if (z < 0) continue; const w = 13 * z + 3, P = (k: number) => arr(30, (m) => { const y = T0 + 4 + ((B0 - T0 - 110) * m) / 29; return [X + s * prof(y) * 0.98 + k * w, y]; }); const A = P(-0.5), B = P(0.5); pg(c, [...A, ...[...B].reverse()], lg(c, X + s * 150 - w, 0, X + s * 150 + w, 0, env(0.2 + 0.3 * z), env(0.5 + 0.25 * s), env(0.05))); ln(c, P(-0.16), `rgba(255,255,255,${0.8 * z ** 2})`, 2.4 * z + 0.6); }
  for (const [y, h] of [[470, 44], [536, 70]]) { for (let i = 0; i < 64; i++) { const x0 = X - 160 + i * 5, q = (x0 - X) / 160; c.fillStyle = env(fr(0.5 + 0.42 * Math.asin(Math.max(-1, Math.min(1, q))) / 1.57 + 0.12 * wave(t, 1, q * 0.3))); c.fillRect(x0, y, 5.6, h); } c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(X - 160, y, 320, 3); c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(X - 160, y + h - 4, 320, 5); } for (let i = 0; i < 5; i++) { c.fillStyle = 'rgba(8,20,22,.7)'; c.fillRect(X - 150, 616 + i * 8, 300, 3); } const cr2 = fr(t * 1) * 2 - 1; c.fillStyle = lg(c, X + cr2 * 260 - 50, 0, X + cr2 * 260 + 50, 0, 'rgba(255,255,255,0)', `rgba(255,255,255,${0.34 * (1 - Math.abs(cr2))})`, 'rgba(255,255,255,0)'); c.fillRect(X - 170, T0, 340, 500); c.restore(); c.beginPath(); shp.forEach((p) => c.lineTo(p[0], p[1])); c.closePath(); c.strokeStyle = '#16282c'; c.lineWidth = 10; c.stroke(); c.strokeStyle = '#cfe6e8'; c.lineWidth = 4; c.stroke(); rr(c, X - 24, 548, 48, 48, 8, '#0e1c20'); rs(c, X - 24, 548, 48, 48, 8, '#dff2f2', 3); star(c, X, 573, 16, 0.45, 5, 0, '#ffb04a'); for (const [x, y, p] of [[-96, 236, 0], [110, 480, 0.4], [-120, 560, 0.7]]) spk(c, X + x, y, 62, '#ffffff', 0.15 + 0.8 * pulse(fr(t * 2), p, 0.07));
};
export const C0510RibbonMic: React.FC = () => <Cv draw={draw} bg={bg} />;
