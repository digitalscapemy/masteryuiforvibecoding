import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Synthesizer modular: kabel beralun, LED penjujukan berlari. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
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
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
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

const PX = [760, 1000, 1180, 1420, 1660], PW = [232, 172, 232, 232, 260], COL = ['#ff7a2f', '#2f9db5', '#e8b93a', '#d9455f', '#5b6f7a', '#7ab86a'];
const jack = (c: C, x: number, y: number) => { el(c, x, y, 21, 21, lg(c, x - 20, y - 20, x + 20, y + 20, '#fdfdfd', '#8e9297', '#d6d9dc')); el(c, x, y, 12, 12, '#1a1a1c'); };
const J: number[][] = []; PX.forEach((x, k) => { for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) J.push([x + PW[k] * (0.22 + i * 0.28), 820 + j * 78]); });
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, 0, '#8a8077', '#b9afa4', '#6f665e'); c.fillRect(0, 0, W, H); rr(c, 700, -20, 1300, 1120, 0, '#3a2a20'); rr(c, 700, 0, 40, H, 0, lg(c, 700, 0, 740, 0, '#a8683a', '#6f3f1f')); bl(c, 26, (c) => rr(c, 640, -40, 60, 1200, 0, '#00000088'));
  PX.forEach((x, k) => { rr(c, x, 30, PW[k], 1020, 8, lg(c, x, 0, x + PW[k], 1000, '#fdf6e8', '#efe4cf', '#dccdb2'), '#9c8c72', 2); [[x + 18, 52], [x + PW[k] - 18, 52], [x + 18, 1028], [x + PW[k] - 18, 1028]].forEach(([a, b]) => { el(c, a, b, 9, 9, '#a9a294', '#6b6353', 1.5); ln(c, a - 5, b - 5, a + 5, b + 5, '#6b6353', 2.5); }); rr(c, x + 20, 84, PW[k] - 40, 9, 4, COL[k]); rr(c, x + 14, 780, PW[k] - 28, 170, 12, '#00000012'); }); J.forEach(([x, y]) => jack(c, x, y)); nz(c, 0.04); };
const knob = (c: C, x: number, y: number, r: number, a: number, col: string) => { sd(c, x + r * 0.3, y + r * 0.45, r * 1.5, r * 1.4, 0.55); for (let i = 0; i < 11; i++) { const q = 2.36 + i * 0.471; el(c, x + Math.cos(q) * r * 1.32, y + Math.sin(q) * r * 1.32, 2.6, 2.6, '#7d705b'); } el(c, x, y, r, r, lg(c, x - r, y - r, x + r, y + r, '#5b5651', '#1f1d1b')); el(c, x, y, r * 0.76, r * 0.76, lg(c, x - r, y - r, x + r, y + r, mix(col, '#ffffff', 0.35), col)); ln(c, x + Math.cos(a) * r * 0.25, y + Math.sin(a) * r * 0.25, x + Math.cos(a) * r * 0.92, y + Math.sin(a) * r * 0.92, '#fffdf5', r * 0.14); };
const draw = (c: C, t: number) => {
  const st = Math.floor(t * 32) % 16; PX.forEach((x, k) => { const w = PW[k]; if (k === 1) { for (let i = 0; i < 8; i++) { const v = 0.5 + 0.42 * wave(t, 1 + (i % 3), i * 0.21), yy = 130 + i * 76; rr(c, x + 26, yy, w - 52, 12, 6, '#3b352e'); const X = x + 34 + (w - 84) * v; sd(c, X + 14, yy + 14, 26, 20, 0.5); rr(c, X, yy - 14, 24, 40, 5, lg(c, X, 0, X + 24, 0, '#fff', '#9a9389')); ln(c, X + 12, yy - 10, X + 12, yy + 22, '#ff7a2f', 3); } } else if (k === 3) { for (let i = 0; i < 16; i++) { const a = x + 46 + (i % 4) * 47, b = 150 + Math.floor(i / 4) * 66, on = i === st, pat = (i * 5) % 7 < 3; const q = fr(t * 32 / 16 - i / 16), o = Math.exp(-q * 14); rr(c, a - 17, b - 17, 34, 34, 7, pat ? '#5a4a3c' : '#cfc2aa', '#8a7b64', 2); rr(c, a - 11, b - 11, 22, 22, 5, mix(pat ? '#8c3f1f' : '#b4a78f', '#ffd9a0', on ? 1 : o)); gl(c, a, b, 52, '#ff8a3a', o * (pat ? 1 : 0.5)); } for (let i = 0; i < 4; i++) knob(c, x + 70 + (i % 2) * 94, 480 + Math.floor(i / 2) * 140, 34, -1.57 + 1.8 * wave(t, 1, i * 0.25), COL[3]); } else if (k === 2) { rr(c, x + 26, 124, w - 52, 200, 12, '#16221f', '#8a7b64', 4); c.save(); c.beginPath(); c.roundRect(x + 30, 128, w - 60, 192, 10); c.clip(); const p: number[][] = []; for (let i = 0; i <= 60; i++) { const u = i / 60; p.push([x + 26 + u * (w - 52), 224 + 62 * Math.sin(u * 14 - TAU * 6 * t) * Math.cos(u * 5 + TAU * t)]); } cv(c, p, '#5bffb855', 14); cv(c, p, '#b9ffe0', 4); c.restore(); for (let i = 0; i < 6; i++) knob(c, x + 68 + (i % 2) * 96, 400 + Math.floor(i / 2) * 128, 34, -1.57 + 2 * wave(t, 1 + (i % 2), i * 0.17), COL[2]); } else { knob(c, x + w / 2, 220, 72, -1.57 + 2.1 * wave(t, 1, k * 0.2), COL[k]); for (let i = 0; i < 6; i++) knob(c, x + w * (0.28 + (i % 2) * 0.44), 400 + Math.floor(i / 2) * 128, 32, -1.57 + 1.9 * wave(t, 1 + (i % 2), i * 0.23 + k * 0.1), i % 3 ? '#3f4a50' : COL[k]); } });
  J.forEach(([x, y], i) => { const o = pulse(t, fr(i * 0.618), 0.05) + pulse(t, fr(i * 0.618 + 0.5), 0.05); gl(c, x, y - 30, 26, i % 2 ? '#ff5a3a' : '#7dffb0', o); el(c, x, y - 30, 4.5, 4.5, mix('#5a3a30', '#fff0e0', o)); });
  const L = [[0, 15, 0], [3, 20, 1], [7, 25, 2], [1, 11, 3], [16, 29, 4], [9, 22, 5], [5, 18, 0], [13, 27, 1]];
  L.forEach(([a, b, k], i) => { const A = J[a], B = J[b], dx = B[0] - A[0], sag = 130 + Math.abs(dx) * 0.22 + 16 * wave(t, 1 + (i % 2), i * 0.17), m = 14 * wave(t, 2, i * 0.23), d = `M${A[0]} ${A[1]}C${A[0] + m} ${A[1] + sag} ${B[0] + m} ${B[1] + sag} ${B[0]} ${B[1]}`, ds = `M${A[0] + 14} ${A[1] + 18}C${A[0] + m + 24} ${A[1] + sag + 22} ${B[0] + m + 24} ${B[1] + sag + 22} ${B[0] + 14} ${B[1] + 18}`; P(c, ds, null, '#3a2a1438', 17); P(c, d, null, mix(COL[k], '#1a0f0a', 0.35), 15); P(c, d, null, COL[k], 11); c.save(); c.translate(-2, -2); P(c, d, null, '#ffffff66', 3); c.restore(); [A, B].forEach(([x, y]) => { el(c, x, y, 16, 16, lg(c, x - 14, y - 14, x + 14, y + 14, mix(COL[k], '#ffffff', 0.5), COL[k], mix(COL[k], '#1a0f0a', 0.4))); el(c, x - 4, y - 5, 5, 4, '#ffffff99'); }); });
  gl(c, 200, 200, 620, '#ffe3b8', 0.1 + 0.03 * wave(t, 2)); vg(c, 0.32);
};
export const C0623ModularSynth: React.FC = stage(bg, draw);
