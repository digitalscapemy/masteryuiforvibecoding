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
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k: number) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Tukar lukisan asas kepada sapuan berus: n sapuan, panjang L, tebal T, arah dir(x,y). */
const oil = (f: (c: C) => void, c: C, n: number, L: number, T: number, seed: number, dir: (x: number, y: number) => number, dots = false) => { const k = mk(f, W, H, 0.5), d = k.getContext('2d', {willReadFrequently: true})!.getImageData(0, 0, W / 2, H / 2).data, r = mulberry32(seed); c.drawImage(k, 0, 0, W, H); c.lineCap = 'round'; for (let i = 0; i < n; i++) { const z = 1 - (i / n) * 0.72, x = r() * W, y = r() * H, p = (Math.floor(y / 2) * (W / 2) + Math.floor(x / 2)) * 4, j = (r() - 0.5) * 38, a = dir(x, y) + (r() - 0.5) * 0.5, l = L * z * (0.6 + r() * 0.7); c.globalAlpha = 0.72; const q = `rgb(${d[p] + j | 0},${d[p + 1] + j | 0},${d[p + 2] + j | 0})`; if (dots) el(c, x, y, T * z, T * z, q); else ln(c, [[x - Math.cos(a) * l, y - Math.sin(a) * l], [x + Math.cos(a) * l, y + Math.sin(a) * l]], q, T * z * (0.6 + r() * 0.8)); } c.globalAlpha = 1; };

/** Lukisan minyak: ketuhar kayu kubah pada waktu malam, api menari dan piza masak di lantai batu. */
const OX = 1240, OY = 620;
const base = (c: C) => {
  full(c, lg(c, 0, 0, 0, H, '#101b3f', '#22356a', '#35406a', '#1d2436')); for (let i = 0; i < 46; i++) el(c, (i * 419) % 1900, (i * 173) % 460, 5, 5, '#ffe9b0'); for (const [x, r] of [[120, 190], [360, 150], [560, 200], [1780, 230]]) { el(c, x, 640, r, r * 1.25, '#14263a'); el(c, x - 30, 590, r * 0.6, r * 0.7, '#1e3a48'); } c.fillStyle = '#26301f'; c.fillRect(0, 760, W, 320); el(c, OX, 990, 820, 120, '#6b3a1f');
  rr(c, OX - 470, 760, 940, 250, 10, lg(c, OX - 470, 0, OX + 470, 0, '#8a5a40', '#b98258', '#6b4434')); for (let y = 0; y < 5; y++) for (let x = 0; x < 11; x++) rr(c, OX - 462 + x * 88 - (y % 2) * 40, 768 + y * 48, 78, 40, 6, mx('#8f553a', '#c98f62', ((x * 7 + y * 3) % 5) / 5));
  c.beginPath(); c.ellipse(OX, 770, 440, 460, 0, Math.PI, 0); c.fillStyle = rg(c, OX - 130, 430, 620, '#e8b184', '#b06a46', '#5a3026'); c.fill(); for (let k = 0; k < 7; k++) for (let i = 0; i < 16; i++) { const a = Math.PI + ((i + (k % 2) / 2) / 16) * Math.PI, r = 0.98 - k * 0.07; if (r > 0.56) el(c, OX + Math.cos(a) * 440 * r, 770 + Math.sin(a) * 460 * r, 26, 12, mx('#a5603f', '#e0a273', ((i * 5 + k) % 7) / 7), a + Math.PI / 2); }
  rr(c, OX + 120, 170, 100, 190, 8, '#8a5038'); rr(c, OX + 104, 150, 132, 36, 6, '#b5734e');
  c.beginPath(); c.ellipse(OX, 770, 262, 290, 0, Math.PI, 0); c.fillStyle = '#4a241a'; c.fill(); c.beginPath(); c.ellipse(OX, 770, 226, 252, 0, Math.PI, 0); c.fillStyle = rg(c, OX - 90, 720, 300, '#ffb13c', '#d9541c', '#4a1508'); c.fill(); el(c, OX, 770, 226, 26, '#c97a3c'); rr(c, OX - 290, 764, 580, 34, 6, '#c99b72');
  for (let i = 0; i < 9; i++) { el(c, 330 + (i % 5) * 88 + (i > 4 ? 44 : 0), i > 4 ? 870 : 940, 46, 44, '#7a4a2c'); el(c, 330 + (i % 5) * 88 + (i > 4 ? 44 : 0), i > 4 ? 870 : 940, 32, 30, '#d3a46a'); }
};
const bg = (c: C) => { oil(base, c, 15000, 26, 11, 7, (x, y) => (y > 760 ? 0.05 : Math.hypot(x - OX, y - 770) < 480 ? Math.atan2(y - 770, x - OX) + Math.PI / 2 : Math.sin(x * 0.004) * 0.7 + Math.cos(y * 0.006) * 0.6)); };
const draw = (c: C, t: number) => {
  glow(c, OX, 700, 620, '#ff8a2a', 0.34 + 0.05 * wave(t, 7) + 0.04 * wave(t, 11, 0.3)); c.save(); c.beginPath(); c.ellipse(OX, 772, 226, 252, 0, Math.PI, 0); c.ellipse(OX, 772, 226, 26, 0, 0, Math.PI); c.clip();
  for (let i = 0; i < 260; i++) { const u = fr(t * (3 + (i % 3)) + i * 0.618), g = (i * 0.377) % 1, x0 = OX - 200 + g * 260, hgt = 190 * (0.55 + 0.45 * Math.sin(i * 1.7)) * (1 - Math.abs(g - 0.42)), y = 766 - u * hgt, x = x0 + Math.sin(u * 5 + i + TAU * t * 2) * 20 * u + (OX - 60 - x0) * u * 0.5, s = (20 * (1 - u) + 4) * Math.min(1, u * 9) * Math.min(1, (1 - u) * 6), h = u < 0.3 ? '#fff0a8' : u < 0.6 ? '#ffc042' : u < 0.85 ? '#ff7a22' : '#c93a14'; c.globalAlpha = 0.85; ln(c, [[x, y + s * 1.2], [x + Math.sin(i + TAU * t * 3) * 7, y - s * 1.2]], h, s * 0.8); } c.globalAlpha = 1;
  for (const [x, a] of [[-150, 0.2], [-70, -0.15], [-110, 0.5]]) at(c, OX + x, 764, a, 1, () => { rr(c, -60, -14, 120, 26, 10, '#3a1a10'); rr(c, -54, -12, 104, 8, 4, '#ff8a34'); });
  el(c, OX + 92, 768, 112, 20, '#8a4a1c'); el(c, OX + 92, 760, 112, 19, '#e3a052'); el(c, OX + 92, 759, 94, 14, '#ffd05a'); for (let i = 0; i < 6; i++) { const a = TAU * (t + i / 6); el(c, OX + 92 + Math.cos(a) * 60, 759 + Math.sin(a) * 8.5, 15, 5, i % 2 ? '#c9331f' : '#4f8f3a'); } c.restore();
  for (let i = 0; i < 46; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618), x = OX - 120 + (i % 12) * 20 + Math.sin(u * 8 + i) * 50 + (i % 2 ? -1 : 1) * 90 * u, y = 640 - 620 * u; el(c, x, y, 4.5 * (1 - u) + 1, 4.5 * (1 - u) + 1, ca('#ffc05a', Math.sin(Math.PI * u))); }
  for (let i = 0; i < 22; i++) { const u = fr(t + i / 22), x = OX + 170 - 260 * u * u + Math.sin(u * 7 + i) * 24, y = 150 - 240 * u; c.globalAlpha = 0.16 * Math.sin(Math.PI * u); ln(c, [[x - 40 * u - 14, y + 12], [x + 40 * u + 14, y - 12]], '#aebbd6', 34 * (0.5 + u)); } c.globalAlpha = 1;
  glow(c, 480, 900, 420, '#ff8a2a', 0.08 + 0.03 * wave(t, 7));
};
export const C0413WoodOvenDome: React.FC = () => <Cv draw={draw} bg={bg} />;
