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
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Tiub neon: a = kecerahan 0..1. */
const neon = (c: C, d: string, h: string, w: number, a: number) => { const p = new Path2D(d); c.strokeStyle = mx(h, '#15101c', 0.72); c.lineWidth = w; c.stroke(p); if (a < 0.02) return; c.save(); c.globalCompositeOperation = 'lighter'; for (const [k, o] of [[7.5, 0.035], [5, 0.06], [3.2, 0.1], [2, 0.18]]) { c.strokeStyle = ca(h, o * a); c.lineWidth = w * k; c.stroke(p); } c.restore(); c.strokeStyle = ca(h, a); c.lineWidth = w; c.stroke(p); c.strokeStyle = ca('#ffffff', 0.85 * a); c.lineWidth = w * 0.42; c.stroke(p); };

/** Neon: tiub neon berbentuk piala dan bintang berkelip pada dinding konkrit. */
const X = 1330; const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#35323f', '#2a2733', '#1f1c28')); for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) { rr(c, i * 400 - 40, j * 370 - 10, 394, 364, 2, `rgba(255,255,255,${0.012 + ((i * 3 + j * 5) % 4) * 0.008})`); for (const [a, b] of [[40, 40], [350, 40], [40, 320], [350, 320]]) { el(c, i * 400 - 40 + a, j * 370 - 10 + b, 10, 10, '#15131c'); es(c, i * 400 - 40 + a, j * 370 - 10 + b, 10, 10, 'rgba(255,255,255,.08)', 2, 0, 0.3, 2.6); } } grain(c, 0.12, 7, 52000); const r = mulberry32(3); for (let i = 0; i < 80; i++) el(c, r() * W, r() * H, 1 + r() * 4, 1 + r() * 3, 'rgba(0,0,0,.35)'); for (const x of [X - 140, X + 140]) ln(c, [[x, 0], [x, 190]], '#121018', 5); };
const draw = (c: C, t: number) => {
  const fk = (k: number, s: number) => { const q = fr(t + s), f = q > 0.42 && q < 0.5 ? 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(q * 900 + k)) ** 2 : 1; return f * (0.94 + 0.06 * wave(t, 9, k)); }, Y = '#ffc93a', P = '#ff4f9a', V = '#a06aff', B = '#4ad8ff'; const on = fk(0, 0.1); glow(c, X, 460, 640, '#ff8a4a', 0.2 * on); glow(c, X, 900, 420, V, 0.22); c.save(); c.translate(12, 16); c.globalAlpha = 0.5; const cup = `M${X - 150} 230L${X + 150} 230L${X + 142} 350C${X + 130} 470 ${X + 70} 540 ${X + 22} 566L${X + 22} 640C${X + 22} 680 ${X + 90} 690 ${X + 92} 730L${X - 92} 730C${X - 90} 690 ${X - 22} 680 ${X - 22} 640L${X - 22} 566C${X - 70} 540 ${X - 130} 470 ${X - 142} 350Z`; for (const w of [13]) ps(c, cup, '#000000', w); c.restore(); neon(c, cup, Y, 11, on); for (const s of [-1, 1]) neon(c, `M${X + s * 158} 262C${X + s * 262} 250 ${X + s * 262} 440 ${X + s * 120} 458`, P, 10, fk(2, 0.6)); neon(c, `M${X - 128} 764L${X + 128} 764L${X + 128} 836L${X - 128} 836Z`, V, 10, fk(3, 0.3)); const sp = (x: number, y: number, r: number, k = 0.46) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * k : r; d += `${i ? 'L' : 'M'}${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`; } return d + 'Z'; }; neon(c, sp(X, 370, 74), P, 9, 0.35 + 0.65 * sm(-0.3, 0.4, wave(t, 2))); const ST = [[-330, 250, 44], [330, 250, 44], [-280, 620, 32], [280, 620, 32], [-400, 450, 26], [400, 450, 26]]; ST.forEach(([x, y, r], i) => neon(c, sp(X + x, y, r), [B, B, V, V, Y, Y][i], 7, 0.06 + 0.94 * sm(-0.1, 0.5, wave(t, 3, (i >> 1) * 0.33)))); for (let i = 0; i < 9; i++) { const a = Math.PI + 0.35 + (i / 8) * (Math.PI - 0.7), q = Math.max(0, Math.cos(TAU * (t * 3 - Math.abs(i - 4) * 0.12))), r0 = 290, x = X + Math.cos(a) * r0 * 1.0, y = 330 + Math.sin(a) * r0 * 0.86; neon(c, `M${x} ${y}L${X + Math.cos(a) * (r0 + 62)} ${330 + Math.sin(a) * (r0 + 62) * 0.86}`, [P, Y, B][i % 3], 8, 0.08 + 0.92 * q); } neon(c, `M${X - 60} 800L${X + 60} 800`, B, 7, 0.5 + 0.5 * wave(t, 2, 0.2)); for (let i = 0; i < 40; i++) { const u = fr(t + i * i * 0.137); el(c, X - 560 + ((i * 197) % 1100), 1000 - 900 * u, 2, 2, ca(['#ffdf9a', '#ffb0d0', '#c4b0ff'][i % 3], 0.5 * Math.sin(Math.PI * u))); } vig(c, 0.45, '#08060e');
};
export const C0593NeonWinnerCup: React.FC = () => <Cv draw={draw} bg={bg} />;
