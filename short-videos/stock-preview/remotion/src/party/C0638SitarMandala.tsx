import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Sitar berayun di hadapan mandala berputar. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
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
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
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

const RU = '#9c1230', EM = '#0f6b52', GO = '#e6b347', CR = '#fbeccb';
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#7a0c26', '#a3173a', '#5e081c'); c.fillRect(0, 0, W, H); for (let y = 0; y < 12; y++) for (let x = 0; x < 20; x++) at(c, x * 104 + (y % 2) * 52, y * 96, 0.4, 0.5, () => P(c, 'M0 -50C40 -40 44 20 6 40C-30 50 -50 10 -30 -14C-16 -30 8 -18 0 0', null, '#c23a5255', 7)); rr(c, 24, 24, W - 48, H - 48, 20, null, GO, 8); rr(c, 44, 44, W - 88, H - 88, 12, null, EM, 14); rr(c, 62, 62, W - 124, H - 124, 8, null, GO, 3); nz(c, 0.07, 5, 3); };
const draw = (c: C, t: number) => {
  const cx = 1290, cy = 540, ring = (n: number, r: number, l: number, w: number, a: string, b: string, k: number) => { for (let i = 0; i < n; i++) at(c, cx, cy, (i / n) * TAU + k * TAU * t / n * 2, 1, () => { P(c, `M0 ${-r}C${-w} ${-r - l * 0.35} ${-w * 0.7} ${-r - l * 0.8} 0 ${-r - l}C${w * 0.7} ${-r - l * 0.8} ${w} ${-r - l * 0.35} 0 ${-r}Z`, a, GO, 2.5); P(c, `M0 ${-r - l * 0.15}C${-w * 0.45} ${-r - l * 0.4} ${-w * 0.3} ${-r - l * 0.65} 0 ${-r - l * 0.78}C${w * 0.3} ${-r - l * 0.65} ${w * 0.45} ${-r - l * 0.4} 0 ${-r - l * 0.15}Z`, b); el(c, 0, -r - l - 11, 5, 5, CR); }); };
  el(c, cx, cy, 470, 470, '#5e081c', GO, 5); ring(28, 356, 88, 40, EM, '#2fa37c', 1); el(c, cx, cy, 352, 352, CR, GO, 5); ring(20, 246, 88, 42, RU, '#e0526a', -1); el(c, cx, cy, 240, 240, EM, GO, 5); ring(16, 150, 74, 32, GO, CR, 1); el(c, cx, cy, 148, 148, RU, GO, 5); ring(12, 60, 74, 24, CR, '#e0526a', -1); for (let i = 0; i < 40; i++) { const a = i * TAU / 40 - TAU * t / 40 * 2; el(c, cx + Math.cos(a) * 334, cy + Math.sin(a) * 334, 6, 6, i % 2 ? RU : EM); }
  at(c, 1290, 560, 0.5 + 0.05 * wave(t, 2), 0.84, () => { c.translate(0, -10);
    sd(c, 30, 350, 220, 190, 0.5); rr(c, -36, -470, 72, 700, 10, lg(c, -36, 0, 36, 0, '#3a1408', '#8a3c18', '#c8763a', '#5a220e'), GO, 4); for (let i = 0; i < 17; i++) P(c, `M-44 ${-420 + i * 34}Q0 ${-438 + i * 34} 44 ${-420 + i * 34}`, null, GO, 6); el(c, 0, -540, 62, 74, lg(c, -60, 0, 60, 0, '#7a2c10', '#e09a4a', '#6a240c'), GO, 4); for (let i = 0; i < 7; i++) { const s = i % 2 ? 1 : -1; rr(c, s > 0 ? 34 : -98, -440 + i * 46, 64, 12, 6, '#4a1a0a'); el(c, s * 104, -434 + i * 46, 15, 11, CR, GO, 3); }
    P(c, 'M0 210C96 214 170 276 170 360C170 462 92 524 0 524S-170 462 -170 360C-170 276 -96 214 0 210Z', lg(c, -170, 210, 170, 524, '#f0a850', '#b8581e', '#5e210b'), GO, 5); P(c, 'M0 236C78 240 138 292 138 360C138 440 76 494 0 494S-138 440 -138 360C-138 292 -78 240 0 236Z', lg(c, -140, 236, 140, 494, '#fbd28a', '#dd8c3e')); for (let i = 0; i < 24; i++) { const a = i * TAU / 24; el(c, Math.cos(a) * 153, 364 + Math.sin(a) * 143, 7, 7, i % 2 ? CR : RU); } [-1, 1].forEach((s) => at(c, s * 70, 400, s * 0.5, [s, 1], () => P(c, 'M0 -34C26 -28 30 14 4 28C-20 34 -34 8 -20 -10C-10 -20 6 -12 0 2', null, RU, 5))); rr(c, -52, 372, 104, 20, 5, CR, '#6a3a10', 3);
    for (let i = 0; i < 7; i++) { const x = -27 + i * 9, k = pulse(t * 4, i / 7, 0.12), p: number[][] = []; for (let j = 0; j <= 18; j++) { const u = j / 18; p.push([x + Math.sin(PI * u) * 7 * k * Math.sin(TAU * 25 * t + i), -480 + u * 856]); } cv(c, p, mix('#d9d2c0', '#ffffff', k), 2.2); } P(c, 'M-40 470C-60 530 -30 560 -50 600', null, GO, 5); for (let i = 0; i < 5; i++) ln(c, -50, 600, -66 + i * 8 + 6 * wave(t, 2, 0.2), 650, i % 2 ? RU : EM, 5); });
  for (let i = 0; i < 26; i++) { const u = fr(t + i * 0.618), a = i * 2.4, r = 180 + u * 420, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; c.globalAlpha = Math.sin(PI * u); at(c, x, y, a + TAU * u, 1, () => P(c, 'M0 -15C14 -10 14 10 0 15C-14 10 -14 -10 0 -15Z', i % 2 ? '#ffb52e' : '#ff7a3a')); c.globalAlpha = 1; gl(c, x, y, 20, '#ffe08a', 0.3 * Math.sin(PI * u)); }
};
export const C0638SitarMandala: React.FC = stage(bg, draw);
