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
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));
const SILV: Stop[] = [[0, '#3b434d'], [0.13, '#9aa5b0'], [0.27, '#ffffff'], [0.38, '#bcc6cf'], [0.56, '#5d6873'], [0.73, '#aab5bf'], [0.85, '#f4f8fb'], [0.94, '#87929d'], [1, '#2f363f']];
const flame = (c: C, x: number, y: number, s: number, t: number, ph: number, k = 6) => { const w = wave(t, k, ph) * 5 + wave(t, k * 2 + 1, ph * 2) * 2.5, h = 78 + wave(t, k + 3, ph) * 7; at(c, x, y, 0, s, () => { glow(c, w * 0.4, -38, 120, '#ff9a2e', 0.5); pf(c, `M0 4C-22 -4 -20 -34 ${-6 + w * 0.5} ${-h * 0.62}C${w * 0.6} ${-h * 0.8} ${w} ${-h} ${w} ${-h}C${4 + w} ${-h * 0.72} 24 -36 18 -12C14 2 6 6 0 4Z`, lg(c, 0, -h, 0, 4, '#ffb52e', '#ffd969', '#fff6cf')); pf(c, `M0 0C-10 -4 -9 -22 ${w * 0.3} ${-h * 0.45}C8 -24 10 -6 0 0Z`, '#fffdf0'); }); };
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });

/** Deretan bekas pemanas buffet perak: penutup roll-top terbuka bergilir dan wap naik. */
const bg = (c: C) => {
  full(c, lg(c, 0, 0, 0, 860, '#2a1a22', '#5a3038', '#8a4c40')); const r = mulberry32(3); for (let i = 0; i < 60; i++) { const q = 20 + r() * 60; el(c, r() * W, r() * 520, q, q, ca('#ffcf8a', 0.03 + r() * 0.07)); } for (const x of [180, 700, 1220, 1740]) { rr(c, x - 110, 0, 220, 700, 0, lg(c, x - 110, 0, x + 110, 0, 'rgba(40,10,20,.0)', 'rgba(255,200,150,.08)', 'rgba(40,10,20,0)')); glow(c, x, 150, 260, '#ffcf8a', 0.35); el(c, x, 150, 20, 30, '#fff0cc'); }
  c.fillStyle = lg(c, 0, 845, 0, 900, '#fffaf2', '#dccdbf'); c.fillRect(0, 845, W, 60); c.fillStyle = lg(c, 0, 900, 0, H, '#7d1f35', '#3c0c1a'); c.fillRect(0, 895, W, 200); for (let i = 0; i < 40; i++) { const x = i * 50; c.fillStyle = lg(c, x, 0, x + 50, 0, 'rgba(0,0,0,.4)', 'rgba(255,170,170,.2)', 'rgba(0,0,0,.35)'); c.fillRect(x, 895, 50, 190); } for (let i = 0; i < 12; i++) ps(c, `M${i * 170 - 20} 893Q${i * 170 + 65} 985 ${i * 170 + 150} 893`, '#fff3e6', 16); vig(c, 0.45, '#14040a');
};
const FD = [(c: C) => { el(c, 0, 0, 176, 40, '#a8461c'); for (let i = 0; i < 24; i++) el(c, Math.cos(i * 2.4) * 150 * Math.sqrt((i + 1) / 25), -12 + Math.sin(i * 2.4) * 26 * Math.sqrt((i + 1) / 25), 24, 15, ['#d9742c', '#b9501e', '#e8a04a'][i % 3]); for (let i = 0; i < 8; i++) leaf(c, Math.cos(i * 2) * 110, -18 + Math.sin(i * 3) * 18, i, 24, 9, '#4f9a3c'); },
  (c: C) => { pf(c, 'M-176 6C-120 -50 120 -50 176 6C120 40 -120 40 -176 6Z', '#f6e6b0'); for (let i = 0; i < 110; i++) at(c, Math.cos(i * 2.4) * 160 * Math.sqrt((i + 1) / 111), -14 + Math.sin(i * 2.4) * 27 * Math.sqrt((i + 1) / 111), i, 1, () => el(c, 0, 0, 9, 3, i % 9 ? (i % 3 ? '#fffbe2' : '#ffd557') : '#d9402f')); },
  (c: C) => { el(c, 0, 0, 176, 38, '#3f7a30'); for (let i = 0; i < 22; i++) { const x = Math.cos(i * 2.4) * 150 * Math.sqrt((i + 1) / 23), y = -14 + Math.sin(i * 2.4) * 25 * Math.sqrt((i + 1) / 23); if (i % 3) { for (const [a, b] of [[-10, 0], [10, 0], [0, -10]]) el(c, x + a, y + b, 14, 12, i % 2 ? '#4f9f3c' : '#6dbb4c'); } else { el(c, x, y, 20, 12, '#f28a2c'); el(c, x, y, 12, 7, '#ffb054'); } } },
  (c: C) => { el(c, 0, 0, 176, 38, '#b23a24'); for (let i = 0; i < 26; i++) { const x = Math.cos(i * 2.4) * 150 * Math.sqrt((i + 1) / 27), y = -14 + Math.sin(i * 2.4) * 25 * Math.sqrt((i + 1) / 27); ps(c, `M${x - 20} ${y}c8 -22 32 -18 38 2`, i % 2 ? '#ff9a6a' : '#f57a4c', 12); ps(c, `M${x - 18} ${y - 3}c8 -18 28 -14 34 2`, '#ffd0b4', 3); } }];
const draw = (c: C, t: number) => {
  for (let k = 0; k < 4; k++) {
    const x = 270 + k * 462, o = ud(fr(t + 0.5 - k * 0.14 + 0.08), 0.1, 0.32, 0.6, 0.84), y = 640;
    sh(c, x, 858, 230, 20, 0.5, '#3a1510'); for (const s of [-1, 1]) { ps(c, `M${x + s * 180} 700L${x + s * 196} 850`, lg(c, x - 200, 0, x + 200, 0, ...SILV), 15); el(c, x + s * 196, 852, 18, 7, '#dfe5ea'); }
    for (const s of [-70, 70]) { rr(c, x + s - 30, 822, 60, 34, 6, lg(c, x + s - 30, 0, x + s + 30, 0, ...SILV)); flame(c, x + s, 824, 0.42, t, k * 0.2 + s, 7); }
    // tudung belakang (terbuka) sebelum isi
    const H1 = 168, hh = H1 * Math.cos(o * 1.9), dome = (h: number, a: number) => { c.globalAlpha = a; c.beginPath(); c.moveTo(x - 204, y); c.bezierCurveTo(x - 200, y - h * 1.25, x + 200, y - h * 1.25, x + 204, y); c.ellipse(x, y, 204, 42, 0, 0, Math.PI); c.closePath(); c.fillStyle = lg(c, x - 204, 0, x + 204, 0, '#4c5660', [0.12, '#aab4bd'], [0.25, '#ffffff'], [0.4, '#c6ced6'], [0.58, '#77828c'], [0.75, '#e8edf1'], [0.88, '#a2adb6'], '#3e4750'); c.fill(); c.globalAlpha = 1; };
    c.beginPath(); c.moveTo(x - 204, y); c.bezierCurveTo(x - 200, y - H1 * 1.25 * sm(0.3, 1, o), x + 200, y - H1 * 1.25 * sm(0.3, 1, o), x + 204, y); c.closePath(); c.fillStyle = lg(c, 0, y - 170, 0, y, '#8d98a2', '#4a545d', '#2e363d'); c.fill();
    el(c, x, y, 206, 44, '#3a434b'); el(c, x, y + 3, 190, 38, '#1e2429'); at(c, x, y + 2, 0, 1, () => FD[k](c)); glow(c, x, y - 20, 210, '#ffb35a', 0.22 * o);
    for (let i = 0; i < 5; i++) { const u = fr(t * 2 + i / 5 + k * 0.13), a = o * Math.sin(Math.PI * u) * 0.5; if (a > 0.01) { const q = x - 110 + i * 54; for (const w of [26, 12]) ps(c, `M${q} ${y - 16 - u * 200}c-36 -40 36 -72 0 -120c-22 -30 6 -50 4 -74`, ca('#fff4e6', a * 0.45), w); } }
    if (hh > 0) { dome(hh, 1); ps(c, `M${x - 150} ${y - hh * 0.5}C${x - 100} ${y - hh * 0.8} ${x - 30} ${y - hh * 0.86} ${x + 30} ${y - hh * 0.84}`, 'rgba(255,255,255,.75)', 7); }
    const hy = y + 30 - Math.sin(Math.min(1.9, o * 1.9)) * 168, hz = y + 34 - 200 * o; rr(c, x - 50, (hh > 0 ? y + 24 - (H1 * 0.9) * Math.sin(o * 1.2) : hz + 0) - 9 + 0 * hy, 100, 16, 8, lg(c, x - 50, 0, x + 50, 0, '#6b4a1a', '#ffe5a0', '#7c5820'));
    c.beginPath(); c.ellipse(x, y, 210, 46, 0, 0, Math.PI); c.lineTo(x - 210, y + 46); c.ellipse(x, y + 46, 210, 46, 0, Math.PI, 0, true); c.closePath(); c.fillStyle = lg(c, x - 210, 0, x + 210, 0, ...SILV); c.fill(); es(c, x, y, 208, 45, '#f6f9fb', 5, 0, 0, Math.PI); es(c, x, y + 46, 208, 45, 'rgba(60,70,80,.7)', 3, 0, 0, Math.PI);
  }
};
export const C0421ChafingBuffet: React.FC = () => <Cv draw={draw} bg={bg} />;
