import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Jukebox klasik: buih naik dalam tiub neon, piring hitam bertukar. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
const SPR: Record<string, HTMLCanvasElement> = {};
/** Cahaya tambah (sprite gradien dicache). */
const gl = (c: C, x: number, y: number, r: number, col: string, o = 1, add = true) => {
  if (o <= 0.004 || r <= 0) return;
  let s = SPR[col];
  if (!s) { const [e, g] = mk(128, 128); g.fillStyle = rg(g, 64, 64, 64, al(col, 1), al(col, 0.42), al(col, 0.14), al(col, 0.03), al(col, 0)); g.fillRect(0, 0, 128, 128); s = SPR[col] = e; }
  const a = c.globalAlpha, m = c.globalCompositeOperation; c.globalAlpha = a * cl(o); if (add) c.globalCompositeOperation = 'lighter'; c.drawImage(s, x - r, y - r, r * 2, r * 2); c.globalAlpha = a; c.globalCompositeOperation = m;
};
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
/** Kamera perspektif: yaw, pitch, jarak, fokus, pusat skrin. y ke atas. */
const cam = (ya: number, pi: number, d: number, f: number, cx = W / 2, cy = H / 2) => { const a = Math.cos(ya), b = Math.sin(ya), e = Math.cos(pi), g = Math.sin(pi); return (x: number, y: number, z: number) => { const X = x * a - z * b, Z = x * b + z * a, Y = y * e + Z * g, D = Math.max(1, d - y * g + Z * e), k = f / D; return [cx + X * k, cy - Y * k, D, k]; }; };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
/** Kanvas 4K deterministik; lapisan pegun bg dilukis sekali sahaja. */
const stage = (bg: ((c: C) => void) | null, draw: (c: C, t: number) => void): React.FC => {
  let still: HTMLCanvasElement | null = null;
  return () => {
    const t = useT() % 1, ref = React.useRef<HTMLCanvasElement>(null);
    React.useLayoutEffect(() => {
      const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
      if (bg && !still) { const [e, g] = mk(W * 2, H * 2); g.scale(2, 2); g.lineCap = g.lineJoin = 'round'; bg(g); still = e; }
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      if (still) c.drawImage(still, 0, 0); else c.clearRect(0, 0, W * 2, H * 2);
      c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = c.lineJoin = 'round';
      draw(c, t);
    });
    return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
  };
};

const arch = (r: number, b: number) => { const p: number[][] = []; p.push([-r, b]); for (let i = 0; i <= 60; i++) { const a = PI + (i / 60) * PI; p.push([Math.cos(a) * r, -250 + Math.sin(a) * r * 0.95]); } p.push([r, b]); return p; };
const ap = (r: number, b: number, u: number) => { const s = b + 250, k = PI * r, T = s * 2 + k, d = u * T; if (d < s) return [-r, b - d]; if (d < s + k) { const a = PI + (d - s) / r; return [Math.cos(a) * r, -250 + Math.sin(a) * r * 0.95]; } return [r, -250 + (d - s - k)]; };
const bg = (c: C) => {
  c.fillStyle = lg(c, 0, 0, W, 0, '#3a0c12', '#57141a', '#2a080d'); c.fillRect(0, 0, W, H); for (let y = 0; y < 820; y += 56) for (let x = 0; x < W; x += 112) rr(c, x + ((y / 56) % 2 ? 56 : 0) - 56, y, 108, 52, 6, lg(c, 0, y, 0, y + 52, '#ffffff10', '#00000022')); bl(c, 70, (c) => { el(c, 640, 480, 420, 460, '#ff5a1a66'); }); P(c, 'M0 880H1920V1080H0Z', '#1a0709'); const V = cam(0, 0.42, 900, 900, 640, 300); for (let i = -14; i < 20; i++) for (let j = 0; j < 7; j++) if ((i + j) % 2) pl(c, [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([a, b]) => { const q = V(a * 130, -560, 0 + b * 130 - 300); return [q[0], Math.max(880, q[1])]; }), '#6b2a22'); sd(c, 640, 1010, 430, 44, 0.9);
  c.save(); c.translate(640, 560); pl(c, arch(330, 440), lg(c, -330, 0, 330, 0, '#4a1408', '#a3401c', '#d9793a', '#a3401c', '#3a0e06'), '#2a0804', 4); pl(c, arch(292, 420), '#1c0705'); pl(c, arch(196, 60), lg(c, 0, -430, 0, 60, '#ffb04a', '#8c2a12', '#2a0a08'), '#f0e0c8', 8); rr(c, -196, 84, 392, 150, 10, lg(c, 0, 84, 0, 234, '#fff0cf', '#e7b46a'), '#f4ead8', 6); for (let i = 0; i < 20; i++) rr(c, -180 + (i % 5) * 74, 98 + Math.floor(i / 5) * 32, 62, 22, 4, i % 3 ? '#fff9ea' : '#ffd0a0', '#b8643a', 2);
  rr(c, -196, 250, 392, 150, 10, '#3a110a', '#e8dccb', 6); for (let i = 0; i < 13; i++) { const a = PI + (i / 12) * PI; ln(c, 0, 392, Math.cos(a) * 190, 392 + Math.sin(a) * 132, lg(c, 0, 392, 0, 250, '#fff3da', '#c07a3a'), 7); } rr(c, -340, 430, 680, 24, 8, lg(c, 0, 430, 0, 454, '#fff', '#8a8f9a', '#e9ebf0')); c.restore();
};
const draw = (c: C, t: number) => {
  c.save(); c.translate(640, 560); const hue = ['#ff4a2a', '#ffb02a', '#ff3f86'];
  [[310, 420, 0], [238, 60, 1]].forEach(([r, b, k]) => { const q = arch(r, b); const a = hue[k], g = lg(c, 0, -540, 0, 440, a, hue[(k + 1) % 3], a); cv(c, q, al(a, 0.25), 58); cv(c, q, g, 34); cv(c, q, '#ffe6b888', 12); for (let i = 0; i < 46; i++) { const u = fr(t * 2 + i / 46) * 0.5, s = i % 2 ? u : 1 - u, [x, y] = ap(r, b, s), R = 3 + ((i * 7) % 6), j = 8 * Math.sin(i * 3 + TAU * 4 * t); el(c, x + j, y, R, R, '#fff7e0cc', '#ffffff', 1.4); } for (let i = 0; i <= 14; i++) { const [x, y] = ap(r, b, i / 14); gl(c, x, y, 130, a, 0.2 + 0.07 * wave(t, 5, i / 7)); } });
  c.save(); c.beginPath(); arch(190, 54).forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.clip(); for (let i = 0; i < 12; i++) { const a = -PI + i * PI / 11; c.globalAlpha = 0.25 + 0.2 * wave(t, 4, i / 6); pl(c, [[0, -60], [Math.cos(a) * 500, -60 + Math.sin(a) * 500], [Math.cos(a + 0.14) * 500, -60 + Math.sin(a + 0.14) * 500]], '#ffe08a'); } c.globalAlpha = 1;
  const sw = fr(t * 2), lift = ss(0, 0.16, sw) - ss(0.84, 1, sw), y = 30 - 190 * lift; for (let i = 0; i < 9; i++) el(c, 0, 48 - i * 7, 120, 20, i % 2 ? '#2b1a18' : '#120a0a', '#5a3a32', 1.5); ln(c, 0, 50, 0, y, '#d9dde6', 10); const ry = 22 + 92 * ss(0.2, 1, lift); el(c, 0, y, 128, ry, '#120b0c', '#5b4440', 3); for (let i = 1; i < 5; i++) el(c, 0, y, 128 - i * 16, ry * (1 - i * 0.125), null, '#ffffff22', 2); el(c, 0, y, 42, ry * 0.33, sw < 0.5 ? '#ff5a3a' : '#ff5a3a'); at(c, 0, y, 0, [1, ry / 128], () => at(c, 0, 0, TAU * 8 * t, 1, () => { c.globalAlpha = 0.28; pl(c, [[0, 0], [120, -26], [120, 26]], '#ffd9a0'); pl(c, [[0, 0], [-120, -26], [-120, 26]], '#ffd9a0'); c.globalAlpha = 1; ln(c, 12, 0, 36, 0, '#fff0d0', 6); })); el(c, 0, y, 7, 5, '#fff'); ln(c, 176, -40, 176, y - 6, '#c9ced8', 8); ln(c, 176, y - 8, 74, y - 4, '#eef1f6', 7); c.restore();
  for (let i = 0; i < 13; i++) { const a = PI + (i / 12) * PI, k = 0.5 + 0.5 * Math.cos(TAU * (4 * t - Math.abs(i - 6) / 6)); gl(c, Math.cos(a) * 150, 392 + Math.sin(a) * 104, 40, '#ffb04a', k * 0.6); } c.restore();
  gl(c, 640, 1000, 480, '#ff5a2a', 0.22 + 0.05 * wave(t, 5)); gl(c, 1250, 500, 620, '#ff5a2a', 0.08); vg(c, 0.45);
};
export const C0610JukeboxTubes: React.FC = stage(bg, draw);
