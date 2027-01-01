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
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k: number) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });

/** Minimalis dari atas: pinggan, garpu, pisau dan gelas menggelongsor ke kedudukan hidangan formal. */
const X = 760, Y = 540;
const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#b9c6b0', '#a5b59c', '#93a58b')); for (let i = 0; i < 640; i++) { c.fillStyle = i % 2 ? 'rgba(255,255,255,.07)' : 'rgba(50,70,45,.05)'; c.fillRect(i * 3, 0, 1.2, H); if (i < 360) c.fillRect(0, i * 3, W, 1.2); } c.fillStyle = lg(c, 0, 0, W, H, 'rgba(255,255,240,.28)', 'rgba(255,255,255,0)', 'rgba(20,40,20,.2)'); c.fillRect(0, 0, W, H); };
const gd = (c: C, w: number) => lg(c, -w, 0, w, 0, '#9a6d1e', '#f8dd94', '#cf9f42', '#8a5f18');
const plate = (c: C, r: number, a: string, rim: string) => { el(c, 0, 0, r, r, a); es(c, 0, 0, r - 5, r - 5, rim, 5); el(c, 0, 0, r * 0.72, r * 0.72, rg(c, -r * 0.2, -r * 0.25, r, '#ffffff', a, mx(a, '#8a8a7a', 0.25))); es(c, 0, 0, r * 0.72, r * 0.72, 'rgba(110,110,90,.18)', 3); };
const IT: {x: number; y: number; dx: number; dy: number; r: number; R: number; s: [number, number]; f: (c: C) => void}[] = [
  {x: 0, y: 0, dx: 0, dy: 1000, r: 0.8, R: 330, s: [330, 330], f: (c) => { el(c, 0, 0, 325, 325, '#e9e2cf'); for (let i = 0; i < 46; i++) es(c, 0, 0, 12 + i * 6.8, 12 + i * 6.8, i % 2 ? 'rgba(150,125,80,.3)' : 'rgba(255,255,255,.5)', 3); }},
  {x: 0, y: 0, dx: 0, dy: -1000, r: -0.8, R: 266, s: [266, 266], f: (c) => plate(c, 264, '#fbfaf5', '#d9b25c')},
  {x: -385, y: 20, dx: -700, dy: 0, r: -1.2, R: 0, s: [40, 220], f: (c) => { rr(c, -9, -40, 18, 250, 9, gd(c, 12)); pf(c, 'M-26 -212L-26 -110C-26 -70 -12 -60 -9 -36L9 -36C12 -60 26 -70 26 -110L26 -212L17 -212L17 -120L10 -120L10 -212L-4 -212L-4 -120L-10 -120L-10 -212Z', gd(c, 26)); }},
  {x: -450, y: 34, dx: -760, dy: 120, r: -1.6, R: 0, s: [40, 190], f: (c) => { c.scale(0.86, 0.86); rr(c, -9, -40, 18, 250, 9, gd(c, 12)); pf(c, 'M-26 -212L-26 -110C-26 -70 -12 -60 -9 -36L9 -36C12 -60 26 -70 26 -110L26 -212L17 -212L17 -120L10 -120L10 -212L-4 -212L-4 -120L-10 -120L-10 -212Z', gd(c, 26)); }},
  {x: 385, y: 20, dx: 1300, dy: 0, r: 1.2, R: 0, s: [30, 220], f: (c) => { rr(c, -10, -6, 20, 216, 10, gd(c, 12)); pf(c, 'M-10 0L-14 -180C-14 -216 14 -226 16 -190L12 0Z', lg(c, -14, 0, 16, 0, '#fdf0c4', '#d2a549', '#a87a26')); }},
  {x: 450, y: 34, dx: 1260, dy: 160, r: 1.6, R: 0, s: [34, 190], f: (c) => { rr(c, -8, -60, 16, 240, 8, gd(c, 11)); el(c, 0, -116, 34, 62, gd(c, 34)); el(c, -4, -122, 20, 42, 'rgba(255,250,220,.55)'); }},
  {x: 300, y: -350, dx: 500, dy: -700, r: 0.5, R: 76, s: [76, 76], f: (c) => { el(c, 0, 0, 74, 74, 'rgba(255,255,255,.35)'); es(c, 0, 0, 72, 72, 'rgba(255,255,255,.95)', 4); es(c, 0, 0, 50, 50, 'rgba(255,255,255,.5)', 3); el(c, 0, 0, 12, 12, 'rgba(255,255,255,.7)'); c.beginPath(); c.arc(0, 0, 60, 3.6, 4.7); c.strokeStyle = '#fff'; c.lineWidth = 7; c.stroke(); }},
  {x: 420, y: -270, dx: 700, dy: -600, r: 0.5, R: 58, s: [58, 58], f: (c) => { el(c, 0, 0, 56, 56, 'rgba(255,255,255,.35)'); es(c, 0, 0, 54, 54, 'rgba(255,255,255,.95)', 4); el(c, 0, 0, 40, 40, 'rgba(228,190,110,.55)'); c.beginPath(); c.arc(0, 0, 44, 3.6, 4.7); c.strokeStyle = '#fff'; c.lineWidth = 6; c.stroke(); }},
  {x: -330, y: -330, dx: -500, dy: -700, r: -0.9, R: 104, s: [104, 104], f: (c) => { plate(c, 102, '#fbfaf5', '#d9b25c'); rr(c, -6, -70, 12, 140, 6, gd(c, 9)); }},
  {x: 0, y: 4, dx: -300, dy: 1000, r: 2.2, R: 0, s: [80, 180], f: (c) => { pf(c, 'M-62 -170L62 -170L70 170L-70 170Z', lg(c, -70, 0, 70, 0, '#8fa387', '#c9d5bf', '#a9baa0')); for (const x of [-34, 0, 34]) ln(c, [[x * 0.9, -170], [x, 170]], 'rgba(70,90,65,.35)', 3); rr(c, -76, -16, 152, 32, 8, lg(c, -76, 0, 76, 0, '#9a6d1e', '#fbe6a8', '#c9983a', '#fbe6a8', '#8a5f18')); for (let i = 0; i < 9; i++) { const a = i % 2 ? -0.9 : 0.9; leaf(c, 0, 90 - i * 26, -Math.PI / 2 + a, 58, 12, i % 2 ? '#5f7d4f' : '#7c9a66'); } ps(c, 'M0 110C6 20 -4 -60 0 -150', '#5a6f45', 4); }},
];
let SP: HTMLCanvasElement[] | null = null, SH: HTMLCanvasElement[] | null = null;
const draw = (c: C, t0: number) => {
  SP ??= IT.map((q) => mk((k) => { k.translate(340, 340); q.f(k); }, 680, 680)); SH ??= IT.map((q) => mk((k) => { k.filter = 'blur(14px)'; k.translate(340, 340); k.fillStyle = 'rgba(30,45,25,.55)'; k.beginPath(); if (q.R) k.arc(0, 0, q.R * 0.98, 0, TAU); else k.roundRect(-q.s[0] * 0.5, -q.s[1], q.s[0], q.s[1] * 2, 14); k.fill(); }, 680, 680, 1));
  const t = fr(t0 + 0.6); IT.forEach((q, i) => { const d = i * 0.034, o = 1 - sm(0.02 + d, 0.16 + d, t) * (1 - sm(0.68 + d * 0.5, 0.84 + d * 0.5, t)), x = X + q.x + q.dx * o * 1.3, y = Y + q.y + q.dy * o * 1.3, rot = q.r * o + (o === 0 ? 0 : 0), l = 10 + 60 * o; at(c, x + l * 0.8, y + l, rot, 1, () => c.drawImage(SH![i], -340, -340, 680, 680)); at(c, x, y, rot, 1, () => c.drawImage(SP![i], -340, -340, 680, 680)); });
  const s = fr(t0 * 2); for (const [x, y, k] of [[300, -350, 0], [420, -270, 0.2], [385, -140, 0.4], [-385, -150, 0.6], [180, -190, 0.8]]) spk(c, X + x - 20, Y + y - 26, 40, '#fff4cc', pulse(s, k, 0.05) * (t > 0.5 && t < 0.68 ? 1 : 0.0));
};
export const C0441PlaceSetting: React.FC = () => <Cv draw={draw} bg={bg} />;
