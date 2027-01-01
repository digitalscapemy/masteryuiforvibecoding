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
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Realistik: kiub ais jatuh ke dalam gelas batu rendah, percikan mahkota dan riak ambar. */
const X = 960;
const bg = (c: C) => { full(c, lg(c, 0, 0, 0, H, '#0a0708', '#1d110c', '#0c0605')); glow(c, X, 620, 760, '#c96a1a', 0.42); glow(c, X - 420, 200, 360, '#ffb45a', 0.12); c.fillStyle = lg(c, 0, 920, 0, H, '#2a160c', '#070303'); c.fillRect(0, 930, W, 150); glow(c, X, 965, 620, '#ff9a3a', 0.45); sh(c, X, 934, 430, 24, 0.6); vig(c, 0.7); };
const cube = (c: C, x: number, y: number, s: number, a: number, o = 1) => at(c, x, y, a, s, () => { c.globalAlpha = o; const f = [[-62, -40], [6, -66], [66, -34], [60, 42], [-6, 70], [-66, 36]]; pg(c, f, 'rgba(255,240,214,.3)'); pg(c, [[-62, -40], [6, -66], [66, -34], [-4, -8]], 'rgba(255,255,255,.62)'); pg(c, [[-62, -40], [-4, -8], [-6, 70], [-66, 36]], 'rgba(255,228,186,.28)'); pg(c, [[66, -34], [-4, -8], [-6, 70], [60, 42]], 'rgba(255,208,140,.42)'); for (const p of [[[-62, -40], [-4, -8]], [[66, -34], [-4, -8]], [[-4, -8], [-6, 70]]]) ln(c, p, 'rgba(255,255,255,.8)', 3); c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = 3; c.beginPath(); f.forEach((q) => c.lineTo(q[0], q[1])); c.closePath(); c.stroke(); pg(c, [[-44, -22], [-20, -12], [-24, 30], [-48, 20]], 'rgba(255,255,255,.35)'); pg(c, [[16, 6], [44, -6], [40, 20]], 'rgba(255,255,255,.3)'); c.globalAlpha = 1; });
const draw = (c: C, t0: number) => {
  const t = fr(t0 + 0.34), TI = 0.3, Y0 = 610, gw = (y: number) => 262 - (y - 420) * 0.05, wob = (x: number) => { const q = t - TI, A = q > 0 ? Math.exp(-q * 5.5) * (1 - sm(0.85, 1, t)) : 0; return A * 46 * Math.cos(Math.abs(x) * 0.026 - q * TAU * 5) * sm(0, 0.03, q) + 4 * Math.sin(x * 0.018 + TAU * t0) + 3 * Math.sin(x * 0.031 - TAU * 2 * t0); };
  c.translate(X, 960); c.scale(1.34, 1.34); c.translate(-X, -960);
  rr(c, X - 262, 420, 524, 520, [6, 6, 46, 46], lg(c, X - 262, 0, X + 262, 0, 'rgba(255,230,190,.28)', [0.07, 'rgba(255,240,220,.04)'], [0.9, 'rgba(255,240,220,.03)'], 'rgba(255,230,190,.26)'));
  c.save(); c.beginPath(); c.moveTo(X - gw(Y0) + 14, Y0); for (let i = 0; i <= 60; i++) { const x = -248 + (i * 496) / 60; c.lineTo(X + x, Y0 + wob(x)); } c.lineTo(X + 230, 850); c.quadraticCurveTo(X + 226, 872, X + 200, 872); c.lineTo(X - 200, 872); c.quadraticCurveTo(X - 226, 872, X - 230, 850); c.closePath(); c.fillStyle = lg(c, 0, 600, 0, 872, '#ffb84a', '#e8811c', '#a8480c', '#d98022'); c.fill(); c.save(); c.clip();
  glow(c, X - 130, 820, 260, '#ffe08a', 0.5); for (let k = 0; k < 5; k++) { c.beginPath(); for (let i = 0; i <= 30; i++) c.lineTo(X - 250 + i * 17, 690 + k * 38 + 13 * Math.sin(i * 0.5 + k * 2 + TAU * t0 * (k % 2 ? 1 : -1))); c.strokeStyle = 'rgba(255,236,170,.24)'; c.lineWidth = 8; c.stroke(); }
  cube(c, X - 130 + 5 * wave(t0, 1), 690 + 7 * wave(t0, 2, 0.2), 1.22, 0.3 + 0.08 * wave(t0, 1)); cube(c, X + 128 - 5 * wave(t0, 1, 0.3), 738 + 6 * wave(t0, 2, 0.6), 1.12, -0.35 + 0.07 * wave(t0, 1, 0.4));
  const u = t - TI; if (u > 0) { const d = 620 + 150 * (1 - Math.exp(-u * 9)) - 70 * sm(0.1, 0.5, u); cube(c, X + 6, d, 1.25 * (1 - 0.1 * sm(0.3, 0.6, u)), 0.6 + 1.1 * (1 - Math.exp(-u * 5)), 1 - sm(0.5, 0.64, u)); for (let i = 0; i < 40; i++) { const q = u / (0.3 + (i % 5) * 0.07); if (q < 1) el(c, X + Math.sin(i * 5) * 110 * (0.5 + q), 800 - 180 * q - ((i * 13) % 60), 7 * (1 - q) + 2, 7 * (1 - q) + 2, 'rgba(255,246,214,.55)'); } }
  c.restore(); c.restore(); c.beginPath(); for (let i = 0; i <= 60; i++) { const x = -247 + (i * 494) / 60; c.lineTo(X + x, Y0 + wob(x)); } c.strokeStyle = 'rgba(255,244,206,.9)'; c.lineWidth = 5; c.stroke();
  if (t < TI + 0.01) { const q = t / TI, y = -160 + 790 * q * q; cube(c, X + 6, y, 1.25, 0.6 - 1.6 * (1 - q)); }
  // mahkota percikan
  const s = (t - TI) / 0.3; if (s > 0 && s < 1) { const h = Math.sin(Math.PI * Math.min(1, s * 1.25)) * 190; if (h > 0) { c.beginPath(); c.moveTo(X - 120 - 40 * s, Y0 + 6); for (let i = 0; i <= 8; i++) { const x = -150 + i * 37.5, k = i % 2 ? 1 : 0.5; c.quadraticCurveTo(X + (x - 19) * (1 + 0.3 * s), Y0 - h * 0.25, X + x * (1.05 + 0.5 * s), Y0 - h * k); } c.quadraticCurveTo(X + 170, Y0 - h * 0.2, X + 130 + 40 * s, Y0 + 6); c.closePath(); c.fillStyle = lg(c, 0, Y0 - h, 0, Y0, 'rgba(255,214,120,.75)', 'rgba(240,140,40,.72)'); c.fill(); c.strokeStyle = 'rgba(255,246,214,.75)'; c.lineWidth = 3; c.stroke(); } }
  for (let i = 0; i < 46; i++) { const r0 = ((i * 0.618) % 1), q = (t - TI - 0.01) / (0.3 + r0 * 0.16); if (q < 0 || q > 1) continue; const a = -Math.PI / 2 + (i / 45 - 0.5) * 1.7, v = 250 + 320 * ((i * 0.377) % 1), x = X + Math.cos(a) * v * q * 0.95, y = Y0 - 10 + Math.sin(a) * v * q * 1.8 + 640 * q * q; if (y > Y0 + 10 && Math.abs(x - X) < 250) continue; const z = (5 + r0 * 11) * (1 - 0.5 * q); el(c, x, y, z, z * 1.2, rg(c, x - z * 0.3, y - z * 0.4, z * 1.5, '#fff6d8', '#ffc25a', '#b9580e')); }
  rr(c, X - 232, 872, 464, 58, [10, 10, 34, 34], lg(c, X - 232, 0, X + 232, 0, 'rgba(255,220,160,.5)', [0.2, 'rgba(140,70,20,.4)'], [0.5, 'rgba(255,210,130,.5)'], [0.8, 'rgba(120,60,20,.4)'], 'rgba(255,230,180,.55)')); rs(c, X - 262, 420, 524, 520, [6, 6, 46, 46], 'rgba(255,240,214,.55)', 4); es(c, X, 420, 262, 20, 'rgba(255,248,232,.85)', 4.5); rr(c, X - 240, 450, 20, 400, 10, 'rgba(255,255,255,.38)'); rr(c, X - 208, 450, 7, 330, 4, 'rgba(255,255,255,.22)'); rr(c, X + 222, 450, 11, 390, 6, 'rgba(255,255,255,.25)');
};
export const C0436IceCubePlunge: React.FC = () => <Cv draw={draw} bg={bg} />;
