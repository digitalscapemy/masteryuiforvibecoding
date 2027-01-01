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
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };
const beam = (c: C, x: number, y: number, ang: number, len: number, w0: number, w1: number, h: string, a: number) => { c.save(); c.globalCompositeOperation = 'lighter'; c.translate(x, y); c.rotate(ang); for (const k of [1, 0.66, 0.36]) { c.fillStyle = lg(c, 0, 0, 0, len, ca(h, a * 0.5), [0.5, ca(h, a * 0.2)], [1, ca(h, 0)]); c.beginPath(); c.moveTo(-w0 * k, 0); c.lineTo(w0 * k, 0); c.lineTo(w1 * k, len); c.lineTo(-w1 * k, len); c.fill(); } c.restore(); };
const clip = (c: C, d: string, f: () => void) => { c.save(); c.clip(new Path2D(d)); f(); c.restore(); };

/** Rostrum kayu dengan lima mikrofon di pentas biru korporat, cahaya latar bergerak perlahan. */
const X = 1330; const bg = (c: C) => { full(c, lg(c, 0, 0, 0, 860, '#081a44', '#12357c', '#1f5ab0')); for (let i = 0; i < 13; i++) { const x = i * 160; c.fillStyle = lg(c, x, 0, x + 160, 0, 'rgba(255,255,255,.06)', 'rgba(255,255,255,0)', 'rgba(0,0,20,.2)'); c.fillRect(x, 0, 158, 850); } glow(c, X, 420, 760, '#7fc0ff', 0.34); c.fillStyle = lg(c, 0, 850, 0, H, '#1a4a94', '#071c48'); c.fillRect(0, 850, W, 230); glow(c, X, 960, 560, '#8fd0ff', 0.3); rr(c, 0, 846, W, 8, 0, '#5fa8f0'); };
const draw = (c: C, t: number) => {
  for (let i = 0; i < 6; i++) { const a = -0.5 + i * 0.2 + 0.16 * wave(t, 1, i * 0.17); beam(c, 160 + i * 320, -60, -a, 1250, 14, 150, i % 2 ? '#8fd6ff' : '#5f9aff', 0.24 + 0.06 * wave(t, 1, i * 0.3)); } for (let i = 0; i < 40; i++) { const u = fr(t + i * 0.618); el(c, ((i * 277) % W) + 26 * Math.sin(u * 7 + i), 860 - 860 * u, 2.4, 2.4, `rgba(200,230,255,${0.6 * Math.sin(Math.PI * u)})`); }
  sh(c, X, 1000, 300, 36, 0.7, '#020a20'); pg(c, [[X - 190, 985], [X + 190, 985], [X + 214, 1012], [X - 214, 1012]], '#3a1f10'); const wd: Stop[] = ['#4a2812', [0.12, '#8a5228'], [0.4, '#b9783f'], [0.62, '#96602f'], [0.9, '#6a3c1c'], '#3a1e0e']; pg(c, [[X - 150, 560], [X + 150, 560], [X + 176, 988], [X - 176, 988]], lg(c, X - 176, 0, X + 176, 0, ...wd)); clip(c, `M${X - 150} 560L${X + 150} 560L${X + 176} 988L${X - 176} 988Z`, () => { const r = mulberry32(5); for (let i = 0; i < 60; i++) { const x = X - 180 + i * 6; ps(c, `M${x} 556C${x + 8 * r()} 700 ${x - 8 * r()} 840 ${x + 3} 990`, r() > 0.5 ? 'rgba(50,22,8,.2)' : 'rgba(255,214,160,.1)', 1 + r() * 3); } }); pg(c, [[X - 110, 630], [X + 110, 630], [X + 124, 930], [X - 124, 930]], 'rgba(40,18,6,.28)'); pg(c, [[X - 104, 638], [X + 104, 638], [X + 117, 922], [X - 117, 922]], lg(c, X - 110, 0, X + 110, 0, '#8a5228', '#c98a4c', '#7a4622')); el(c, X, 775, 62, 62, lg(c, X - 62, 713, X + 62, 837, '#fff0b8', '#c9952e', '#7a5214')); el(c, X, 775, 51, 51, '#1f5ab0'); star(c, X, 777, 36, 0.42, 5, TAU * t / 5, '#ffe9a8');
  pg(c, [[X - 210, 566], [X + 210, 566], [X + 176, 462], [X - 176, 462]], lg(c, 0, 462, 0, 566, '#d99a5c', '#9a6030')); pg(c, [[X - 156, 548], [X + 156, 548], [X + 134, 478], [X - 134, 478]], '#fbf8f0'); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) ln(c, [[X + s * (18 - i), 492 + i * 15], [X + s * (118 + i * 3), 492 + i * 15]], '#c9d0da', 4); ln(c, [[X, 480], [X, 548]], '#d6d9e0', 2); rr(c, X - 218, 562, 436, 26, 6, lg(c, X - 218, 0, X + 218, 0, ...wd)); rr(c, X - 218, 562, 436, 7, 3, 'rgba(255,220,170,.5)');
  [-148, -76, 0, 76, 148].forEach((dx, i) => { const sw = 7 * wave(t, 1, i * 0.19), x0 = X + dx, x1 = X + dx * 0.72 + sw, y1 = 330 - (2 - Math.abs(i - 2)) * 24, d = `M${x0} 470C${x0 + dx * 0.18} 420 ${x1 + dx * 0.24} ${y1 + 90} ${x1} ${y1 + 30}`; ps(c, d, '#0e1218', 12); ps(c, d, '#5a6674', 6); ps(c, d, 'rgba(255,255,255,.4)', 2); el(c, x0, 472, 22, 9, '#1a2028'); at(c, x1, y1, Math.atan2(30, -dx * 0.24 * 0.4) - Math.PI / 2 + sw * 0.008, 1, () => { rr(c, -14, -6, 28, 52, 9, lg(c, -14, 0, 14, 0, '#11151b', '#5a6674', '#11151b')); const h = ['#d9363f', '#2f7fd0', '#22262e', '#e8a92e', '#2fa06a'][i]; rr(c, -19, 12, 38, 26, 5, h); rr(c, -19, 12, 38, 7, 4, 'rgba(255,255,255,.3)'); el(c, 0, -22, 27, 32, rg(c, -9, -36, 46, '#7a8694', '#2c343e', '#0c1016')); c.save(); c.beginPath(); c.ellipse(0, -22, 27, 32, 0, 0, TAU); c.clip(); for (let k = -6; k < 7; k++) { ln(c, [[k * 7 - 30, -60], [k * 7 + 30, 16]], 'rgba(255,255,255,.14)', 1.4); ln(c, [[k * 7 + 30, -60], [k * 7 - 30, 16]], 'rgba(255,255,255,.14)', 1.4); } c.restore(); }); });
  for (let i = 0; i < 3; i++) { const u = fr(t * 2 + i / 3); c.globalAlpha = 0.5 * (1 - u); for (const s of [-1, 1]) es(c, X, 320, 190 + 130 * u, 150 + 90 * u, '#bfe4ff', 4, 0, s > 0 ? -0.5 : Math.PI - 0.5, s > 0 ? 0.5 : Math.PI + 0.5); } c.globalAlpha = 1; vig(c, 0.35, '#020820');
};
export const C0502LecternMics: React.FC = () => <Cv draw={draw} bg={bg} />;
