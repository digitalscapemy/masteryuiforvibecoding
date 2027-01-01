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
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const GOLD: Stop[] = [[0, '#5e3a08'], [0.12, '#b9812a'], [0.26, '#ffe9a6'], [0.36, '#e0a93f'], [0.55, '#8a5614'], [0.72, '#d79b34'], [0.84, '#fff0bd'], [0.93, '#b27823'], [1, '#4c2e06']];
const beam = (c: C, x: number, y: number, ang: number, len: number, w0: number, w1: number, h: string, a: number) => { c.save(); c.globalCompositeOperation = 'lighter'; c.translate(x, y); c.rotate(ang); for (const k of [1, 0.66, 0.36]) { c.fillStyle = lg(c, 0, 0, 0, len, ca(h, a * 0.5), [0.5, ca(h, a * 0.2)], [1, ca(h, 0)]); c.beginPath(); c.moveTo(-w0 * k, 0); c.lineTo(w0 * k, 0); c.lineTo(w1 * k, len); c.lineTo(-w1 * k, len); c.fill(); } c.restore(); };

/** Art nouveau: lampu kaki pentas berbentuk cengkerang menyala bergilir, tirai hijau dan jumbai beralun. */
const K = '#2a1a0c'; const bg = (c: C) => { for (let i = 0; i < 24; i++) { c.fillStyle = lg(c, i * 80, 0, i * 80 + 80, 0, '#0c2a22', '#1f5a48', '#2f7a60', '#184a3a', '#0c2a22'); c.fillRect(i * 80, 0, 81, 880); } rr(c, 0, 840, W, 240, 0, lg(c, 0, 840, 0, H, '#7a3a22', '#4a2012')); for (let i = 0; i < 12; i++) ln(c, [[i * 170 - 20 + (i - 6) * 10, 842], [i * 170 - 20 + (i - 6) * 50, H]], 'rgba(30,10,4,.5)', 4); ln(c, [[0, 842], [W, 842]], '#2a0e06', 6); };
const shell = (c: C, x: number, y: number, r: number, L: number) => at(c, x, y, 0, 1, () => { glow(c, 0, -r * 0.5, r * 2.1, '#ffb84a', 0.5 * L); const n = 9, e = (i: number) => -Math.PI + (i / n) * Math.PI; let d = `M${-r * 0.3} ${r * 0.12}L${-r} ${0}`; for (let i = 0; i < n; i++) { const m = (e(i) + e(i + 1)) / 2, b = e(i + 1); d += `Q${Math.cos(m) * r * 1.2} ${Math.sin(m) * r * 1.2} ${Math.cos(b) * r} ${Math.sin(b) * r}`; } d += `L${r * 0.3} ${r * 0.12}Z`; pf(c, d, rg(c, 0, 0, r * 1.15, mx('#a8701e', '#fffbe6', L), [0.45, mx('#8a5a1c', '#ffdf8a', L)], mx('#6a4212', '#e8a03a', L))); for (let i = 1; i < n; i++) ps(c, `M0 ${r * 0.08}L${Math.cos(e(i)) * r} ${Math.sin(e(i)) * r}`, mx('#3f2408', '#9a5a14', L), 4); for (let i = 0; i < n; i++) { const m = (e(i) + e(i + 1)) / 2; ps(c, `M${Math.cos(m) * r * 0.3} ${Math.sin(m) * r * 0.3}L${Math.cos(m) * r * 0.98} ${Math.sin(m) * r * 0.98}`, ca('#fff6d0', 0.2 + 0.5 * L), 6); } ps(c, d, K, 6); pf(c, `M${-r * 0.42} ${r * 0.08}C${-r * 0.5} ${r * 0.42} ${r * 0.5} ${r * 0.42} ${r * 0.42} ${r * 0.08}Z`, lg(c, -r * 0.4, 0, r * 0.4, 0, ...GOLD)); ps(c, `M${-r * 0.42} ${r * 0.08}C${-r * 0.5} ${r * 0.42} ${r * 0.5} ${r * 0.42} ${r * 0.42} ${r * 0.08}Z`, K, 5); for (const s of [-1, 1]) { const q = `M${s * r * 0.3} ${r * 0.24}C${s * r * 0.8} ${r * 0.4} ${s * r * 1.1} ${r * 0.1} ${s * r * 0.92} ${r * 0.08}C${s * r * 0.78} ${r * 0.06} ${s * r * 0.8} ${r * 0.24} ${s * r * 0.92} ${r * 0.2}`; ps(c, q, K, 13); ps(c, q, '#d79b34', 7); } });
const draw = (c: C, t: number) => {
  const L = arr(7, (i) => 0.14 + 0.86 * Math.max(0, 0.5 + 0.5 * Math.cos(TAU * (t * 2 - i / 7))) ** 2); for (let i = 0; i < 7; i++) { const x = 150 + i * 270; beam(c, x, 950, Math.PI, 1000, 50, 250, '#ffc25a', 0.75 * L[i]); c.save(); c.translate(x, 930); c.scale(1, 0.3); glow(c, 0, 0, 300, '#ffb04a', 0.5 * L[i]); c.restore(); }
  const sw = (u: number) => 18 * wave(t, 1, u) + 7 * wave(t, 3, u); let d = `M0 0L${W} 0L${W} 110`; for (let i = 5; i >= 0; i--) d += `C${i * 320 + 250 + sw(i)} ${290 + sw(i * 0.3)} ${i * 320 + 70 + sw(i)} ${290 + sw(i * 0.3)} ${i * 320} 110`; d += 'Z'; c.save(); c.translate(10, 26); pf(c, d, 'rgba(0,0,0,.35)'); c.restore(); pf(c, d, lg(c, 0, 0, 0, 250, '#5a0f1a', '#a82434', '#7a1626')); for (let i = 0; i < 6; i++) for (let k = 1; k < 4; k++) ps(c, `M${i * 320} ${20 * k}C${i * 320 + 80} ${50 + k * 46 + sw(i * 0.3)} ${i * 320 + 240} ${50 + k * 46 + sw(i * 0.3)} ${i * 320 + 320} ${20 * k}`, 'rgba(50,4,12,.5)', 6); ps(c, d, '#e0a93f', 13); ps(c, d, '#fff0bd', 3);
  for (let i = 0; i < 7; i++) { const a = 0.13 * wave(t, 2, i * 0.16); for (const s of [1, 0]) at(c, i * 320 + s * 24, 104 + s * 18, a, 1, () => { const f = s ? 'rgba(0,0,0,.32)' : ''; rr(c, -5, 0, 10, 60, 4, f || '#d79b34'); el(c, 0, 66, 21, 19, f || rg(c, -6, 58, 30, '#fff0bd', '#e0a93f', '#7a4c10')); pf(c, 'M-18 78L-31 190Q0 204 31 190L18 78Z', f || lg(c, -30, 0, 30, 0, ...GOLD)); if (!s) for (let k = -3; k < 4; k++) ln(c, [[k * 5, 84], [k * 9, 192]], 'rgba(70,40,6,.55)', 2); rr(c, -21, 76, 42, 13, 6, f || '#a8242f'); }); }
  for (let i = 0; i < 7; i++) shell(c, 150 + i * 270, 985, 104, L[i]); for (let i = 0; i < 40; i++) { const u = fr(t + i * 0.618), x = (i * 311) % W, q = L[Math.max(0, Math.min(6, Math.round((x - 150) / 270)))]; glow(c, x + 20 * Math.sin(u * 7 + i), 900 - 620 * u, 12, '#ffdf9a', Math.sin(Math.PI * u) * q); } vig(c, 0.35, '#06100c');
};
export const C0532ShellFootlights: React.FC = () => <Cv draw={draw} bg={bg} />;
