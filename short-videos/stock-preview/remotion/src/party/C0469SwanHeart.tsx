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
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };

/** Minimalis: dua angsa saling mendekat membentuk hati di tasik fajar, riak air menyebar. */
const bg = (c: C) => { full(c, lg(c, 0, 0, 0, 620, '#b9a6dc', '#e2bfe0', '#ffdcc4')); el(c, 960, 560, 150, 150, rg(c, 960, 560, 150, '#fff6df', '#ffe3bb', '#ffd2a8')); glow(c, 960, 560, 520, '#fff0cf', 0.4, false); for (const [a, h, o] of [[520, 60, '#b79ccc'], [560, 46, '#9f88bf']] as [number, number, string][]) { c.beginPath(); c.moveTo(0, 640); for (let x = 0; x <= W; x += 30) c.lineTo(x, a + 50 - h * (0.5 + 0.5 * Math.sin(x * 0.005 + a)) - h * 0.5 * Math.sin(x * 0.0023)); c.lineTo(W, 640); c.fillStyle = o; c.fill(); } c.fillStyle = lg(c, 0, 612, 0, H, '#f6cfc4', '#c6a6d6', '#8f7fc0', '#6a66a8'); c.fillRect(0, 612, W, 470); c.fillStyle = lg(c, 0, 560, 0, 680, 'rgba(255,240,235,0)', 'rgba(255,240,235,.6)', 'rgba(255,240,235,0)'); c.fillRect(0, 560, W, 120); };
const swan = (c: C, k: number, w: number) => { // menghadap kanan, paruh di (0,0)
  const N = `M-14 -6C-56 -44 -116 -64 -150 -20C-184 30 -150 96 -96 160C-60 204 -40 240 -56 284L-150 300C-150 250 -176 200 -204 150C-250 66 -250 -40 -180 -92C-110 -134 -30 -90 -6 -34Z`; pf(c, 'M-60 250C-150 190 -330 190 -440 120C-410 190 -440 230 -520 244C-470 330 -340 372 -200 366C-90 360 -30 320 -60 250Z', lg(c, -500, 150, -60, 360, '#ffffff', '#f3ecf8', '#cdbfe0')); pf(c, N, lg(c, -230, 0, -20, 0, '#ffffff', '#fbf7fd', '#d9cbe8')); for (let i = 0; i < 5; i++) ps(c, `M${-150 - i * 22} ${262 + i * 6}C${-230 - i * 26} ${300 - i * 18 - 7 * w} ${-330 - i * 22} ${280 - i * 26 - 10 * w} ${-400 - i * 14} ${232 - i * 22 - 12 * w}`, i % 2 ? '#e2d6ee' : '#ffffff', 34 - i * 3); pf(c, 'M-22 -38C-4 -30 6 -12 4 4C-12 8 -32 2 -42 -12Z', '#f08a3c'); pf(c, 'M-44 -36C-30 -44 -18 -40 -14 -30L-36 -8Z', '#2f2740'); el(c, -50, -36, 6.5, 6.5, '#2f2740'); el(c, -52, -38, 2, 2, '#fff'); void k; };
const draw = (c: C, t: number) => {
  const o = 0.5 - 0.5 * Math.cos(TAU * t), d = 4 + 120 * (1 - sm(0.1, 0.9, o)), bb = 5 * wave(t, 2), Y = 430;
  for (let k = 0; k < 2; k++) for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const u = fr(t * 1 + i / 4), x = 960 + s * (d + 290); if (!k) es(c, x, 800, 230 + 560 * u, 22 + 74 * u, ca('#ffffff', 0.5 * (1 - u) * Math.min(1, u * 6)), 4.5 * (1 - u) + 1); }
  for (const s of [-1, 1]) { c.save(); c.globalAlpha = 0.3; at(c, 960 - s * d, 2 * 796 - Y - bb, 0.015 * s * wave(t, 1), [s, -0.82], () => { c.translate(0, -60); swan(c, s, wave(t, 2)); }); c.restore(); }
  for (let i = 0; i < 30; i++) { const y = 815 + i * 9, a = wave(t, 2, i * 0.13) * 24; rr(c, 960 - 520 + a + ((i * 97) % 300), y, 180 + ((i * 53) % 240), 3.5, 2, `rgba(255,255,255,${0.13 + 0.1 * wave(t, 2, i * 0.3)})`); }
  for (const s of [-1, 1]) at(c, 960 - s * d, Y + bb, 0.03 * (1 - o) * s, [s, 1], () => swan(c, s, wave(t, 2)));
  const h = sm(0.75, 1, o); glow(c, 960, 500, 330, '#ffe2c4', 0.5 * h, false); for (let i = 0; i < 9; i++) { const u = fr(t + i / 9), a = Math.sin(Math.PI * u) * h; at(c, 960 + Math.sin(i * 2.4) * 150 + 20 * Math.sin(u * 7 + i), 400 - 330 * u, 0.2 * Math.sin(u * 6 + i), (0.5 + (i % 3) * 0.25) * (a > 0 ? 1 : 0), () => pf(c, 'M0 22C-46 -8 -30 -46 0 -20C30 -46 46 -8 0 22Z', ca(i % 2 ? '#f58aa8' : '#ffffff', a))); } for (let i = 0; i < 24; i++) spk(c, (i * 317) % W, 660 + ((i * 83) % 380), 26, '#fff6e6', pulse(fr(t * 2), i / 24, 0.035) * 0.8);
};
export const C0469SwanHeart: React.FC = () => <Cv draw={draw} bg={bg} />;
