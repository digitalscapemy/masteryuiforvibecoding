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
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k: number) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** Tiub neon: a = kecerahan 0..1. */
const neon = (c: C, d: string, h: string, w: number, a: number) => { const p = new Path2D(d); c.strokeStyle = mx(h, '#15101c', 0.72); c.lineWidth = w; c.stroke(p); if (a < 0.02) return; c.save(); c.globalCompositeOperation = 'lighter'; for (const [k, o] of [[7.5, 0.035], [5, 0.06], [3.2, 0.1], [2, 0.18]]) { c.strokeStyle = ca(h, o * a); c.lineWidth = w * k; c.stroke(p); } c.restore(); c.strokeStyle = ca(h, a); c.lineWidth = w; c.stroke(p); c.strokeStyle = ca('#ffffff', 0.85 * a); c.lineWidth = w * 0.42; c.stroke(p); };

/** Papan neon gelas highball berpayung di dinding bata: tiub menyala bergilir dan aras air naik. */
const bg = (c: C) => { full(c, '#14101c'); const r = mulberry32(4); for (let y = 0; y < 23; y++) for (let x = -1; x < 17; x++) { const q = r(); rr(c, x * 120 + (y % 2) * 60 + 3, y * 48 + 3, 114, 42, 4, mx('#2a1c2c', '#46303c', q)); rr(c, x * 120 + (y % 2) * 60 + 3, y * 48 + 3, 114, 7, 3, 'rgba(255,220,240,.05)'); } grain(c, 0.13, 8, 40000); vig(c, 0.75); };
const A = 'M500 300L540 860C542 884 560 890 580 890L760 890C780 890 798 884 800 860L840 300Z';
const lit = (t: number, k: number) => { const a = sm(k * 0.075 + 0.02, k * 0.075 + 0.05, t), f = a > 0.05 && a < 0.95 ? 0.4 + 0.6 * Math.abs(Math.sin(a * 20)) : 1; return a * f * (1 - sm(0.92, 0.985, t)); };
const draw = (c: C, t0: number) => {
  const t = fr(t0 + 0.6), al = arr(9, (k) => lit(t, k)); glow(c, 670, 600, 760, '#22e0ff', 0.22 * al[0]); glow(c, 820, 260, 560, '#ff3fa8', 0.26 * al[3]); glow(c, 670, 740, 520, '#ffb02e', 0.2 * al[1]);
  for (const [x, y] of [[520, 560], [820, 560], [670, 890], [960, 190], [430, 300]]) { rr(c, x - 6, y - 12, 12, 24, 3, '#6a5a6a'); }
  ps(c, 'M670 900C670 1000 900 1010 1000 1090', '#0a0810', 7);
  neon(c, A, '#2fe3ff', 11, al[0]);
  for (let i = 0; i < 6; i++) { const y = 850 - i * 66, hw = 124 + (850 - y) * 0.07, a = al[1] * sm(0.18 + i * 0.05, 0.22 + i * 0.05, t), d = arr(13, (k) => `${k ? 'L' : 'M'}${670 - hw + (k * hw) / 6} ${y + 9 * Math.sin(k * 1.05 + TAU * 2 * t0 + i)}`).join(''); neon(c, d, i < 2 ? '#ff4f6a' : i < 4 ? '#ff8a2e' : '#ffc83a', 9, a); }
  for (const [x, y, r, k] of [[610, 410, 0.2, 4], [735, 440, -0.25, 4], [670, 350, 0.5, 4]]) at(c, x, y + 5 * wave(t0, 2, x), r, 1, () => neon(c, 'M-40 -40L40 -40L40 40L-40 40Z', '#bff4ff', 7, al[k]));
  neon(c, 'M760 300L905 60', '#ffffff', 8, al[2]);
  at(c, 890, 150, 0.35, 1, () => { neon(c, 'M-210 60C-190 -90 190 -90 210 60C160 30 110 30 70 60C40 30 -40 30 -70 60C-110 30 -160 30 -210 60Z', '#ff4fb4', 11, al[3]); neon(c, 'M0 -54C-50 -20 -66 20 -70 56M0 -54C50 -20 66 20 70 56', '#ff4fb4', 7, al[3]); neon(c, 'M0 50L0 250', '#ffd84a', 8, al[3]); });
  neon(c, 'M500 300A104 104 0 1 1 560 180', '#ffb02e', 11, al[5]); at(c, 470, 205, TAU * t0 * 0, 1, () => { for (let i = 0; i < 6; i++) { const a = 2.2 + i * 0.62; neon(c, `M0 20L${Math.cos(a) * 74} ${20 + Math.sin(a) * 74}`, '#ffe06a', 6, al[5]); } });
  const ch = Math.floor(t0 * 20 + 0.5); for (let i = 0; i < 10; i++) { const a = al[6] * ((i + ch) % 5 < 3 ? 1 : 0.25); neon(c, `M${1010 + i * 62} 905l26 0`, '#2fe3ff', 9, a); neon(c, `M${1010 + i * 62} 935l26 0`, '#ff4fb4', 9, al[6] * ((i - ch + 200) % 5 < 3 ? 1 : 0.25)); }
  glow(c, 670, 1080, 700, '#2fe3ff', 0.16 * al[0]);
};
export const C0434NeonHighball: React.FC = () => <Cv draw={draw} bg={bg} />;
