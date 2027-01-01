import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gerbang bunga matahari dengan bunga mengangguk. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 720, '#3f8fd8', '#8ac8ec', '#e0f0e0'); c.fillRect(0, 0, W, H); const r = mulberry32(5); for (let i = 0; i < 420; i++) { const x = r() * W, y = r() * 680, q = mix(y < 300 ? '#3f8fd8' : '#8ac8ec', '#ffffff', r() * 0.45); c.globalAlpha = 0.5; P(c, `M${x} ${y}q${50 + r() * 60} ${r() * 30 - 15} ${110 + r() * 90} ${r() * 20 - 10}`, null, q, 16 + r() * 18); } c.globalAlpha = 1; for (let i = 0; i < 130; i++) { const k = i % 3, x = [320, 1540, 980][k] + (r() - 0.5) * 440, y = [190, 240, 110][k] + (r() - 0.5) * 90; P(c, `M${x} ${y}q30 -22 64 2`, null, ['#ffffff', '#f0f4f8', '#fff4dc'][i % 3], 20 + r() * 16); } for (let i = 0; i < 90; i++) P(c, `M${r() * W} ${630 + r() * 60}q60 -26 130 0`, null, ['#4f8a4a', '#6aa04e', '#3f7844'][i % 3], 26); P(c, 'M0 690H1920V1080H0Z', '#7aa03a'); for (let j = 0; j < 9; j++) { const y = 690 + j * j * 4.6 + j * 8, s = 0.24 + j * 0.1; for (let i = 0; i < 64 / (1 + j * 0.34); i++) { const x = r() * W, yy = y + r() * 26; if (Math.abs(x - 960) < 110 + j * 46) continue; ln(c, x, yy, x, yy + 70 * s, '#4f7a2a', 9 * s); for (let k = 0; k < 10; k++) { const a = k * TAU / 10; el(c, x + Math.cos(a) * 24 * s, yy + Math.sin(a) * 24 * s, 15 * s, 9 * s, k % 2 ? '#ffc81f' : '#f4a81a', null, 0, a); } el(c, x, yy, 15 * s, 15 * s, '#5a3418'); } } P(c, 'M880 690H1040L1420 1080H500Z', '#d8b478'); for (let i = 0; i < 200; i++) { const u = r(), y = lp(695, 1080, u), x = 960 + (r() - 0.5) * lp(150, 880, u); P(c, `M${x} ${y}q${20 + 40 * u} -5 ${40 + 80 * u} 2`, null, ['#e8cc98', '#c89a5c', '#f4e0b4'][i % 3], 5 + 11 * u); } };
const sf = (c: C, x: number, y: number, s: number, a: number, k: number, op: number) => at(c, x, y, a, s, () => { el(c, 7, 12, 66, 66, '#2a3a1044'); [[20, 72, '#e08a10', 0], [18, 64, '#ffb81a', 0.16], [15, 52, '#ffd83a', 0.3]].forEach(([n, R, q, o], L) => { for (let i = 0; i < (n as number); i++) at(c, 0, 0, i * TAU / (n as number) + (o as number) + k, [0.86 + 0.14 * op, 1], () => { P(c, `M0 -18C-13 ${-(R as number) * 0.5} -11 ${-(R as number) * 0.9} 0 ${-(R as number)}C11 ${-(R as number) * 0.9} 13 ${-(R as number) * 0.5} 0 -18Z`, q as string); ln(c, -2, -28, -2, -(R as number) * 0.84, L === 2 ? '#fff0a0' : '#ffe06a88', 3.4); }); }); el(c, 0, 0, 29, 29, '#4a2810'); const r = mulberry32(k * 7 + 1); for (let i = 0; i < 40; i++) { const q = i * 2.4, d = Math.sqrt(i / 40) * 26; el(c, Math.cos(q) * d, Math.sin(q) * d, 3.2, 3.2, r() > 0.5 ? '#8a5424' : '#2a1408'); } });
const draw = (c: C, t: number) => {
  const AP = (u: number) => { if (u < 0.28) return [560 - 8 * Math.sin(u * 9), lp(1010, 560, u / 0.28)]; if (u > 0.72) return [1360 + 8 * Math.sin(u * 9), lp(560, 1010, (u - 0.72) / 0.28)]; const a = PI + (u - 0.28) / 0.44 * PI; return [960 + Math.cos(a) * 400, 560 + Math.sin(a) * 400]; }; const p = Array.from({length: 61}, (_, i) => AP(i / 60)); cv(c, p.map(([x, y]) => [x + 16, y + 12]), '#2a3a1044', 76); cv(c, p, '#6a4a28', 40); cv(c, p.map(([x, y]) => [x - 7, y - 5]), '#9a7040', 11); for (let i = 0; i < 190; i++) { const r = mulberry32(i), [x, y] = AP(r()), a = r() * TAU, d = 20 + r() * 62, w = 0.12 * wave(t, 2, r()); at(c, x + Math.cos(a) * d, y + Math.sin(a) * d, a + w, 0.7 + r() * 0.5, () => { P(c, 'M0 0C20 -32 62 -34 88 0C62 26 20 26 0 0Z', ['#3f7a30', '#5a9a3a', '#2f6428', '#7ab04a'][i % 4]); ln(c, 8, -2, 74, -2, '#a8d06a88', 4); }); }
  const N = 31; for (let L = 0; L < 2; L++) for (let i = L; i < N; i += 2) { const r = mulberry32(i + 300), [x, y] = AP((i + 0.5) / N), w = wave(t, 2, i * 0.09), ox = (r() - 0.5) * 50, oy = (r() - 0.5) * 50; sf(c, x + ox + 5 * w, y + oy + 4 * wave(t, 2, i * 0.09 + 0.25), 0.86 + r() * 0.42, 0.13 * w, i, 0.5 + 0.5 * wave(t, 2, i * 0.07)); }
  for (let i = 0; i < 26; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618), x = 480 + ((i * 197) % 980) + 60 * wave(t, 1, i * 0.3), y = 120 + u * 920; at(c, x, y, i + u * 9, [Math.sin(PI * u), Math.sin(PI * u) * (0.4 + 0.6 * Math.abs(Math.sin(u * 14 + i)))], () => { P(c, 'M0 -22C12 -14 12 12 0 22C-12 12 -12 -14 0 -22Z', i % 2 ? '#ffc81f' : '#f4a81a'); ln(c, -2, -14, -2, 14, '#fff0a0', 3); }); } for (let i = 0; i < 3; i++) { const q = TAU * (t * (i % 2 ? 2 : -2)) + i * 2, x = 960 + Math.cos(q) * (300 + i * 60), y = 440 + Math.sin(q * 1) * 150 + 30 * wave(t, 5, i * 0.3); at(c, x, y, 0, [Math.sin(q) * (i % 2 ? 1 : -1) > 0 ? -1 : 1, 1], () => { const f = Math.abs(wave(t, 36, i * 0.3)); el(c, -4, -18 - 6 * f, 15, 9 + 6 * f, '#ffffffbb', null, 0, -0.4); el(c, 0, 0, 20, 14, '#ffc81f'); [-6, 5].forEach((d) => rr(c, d, -13, 6, 26, 3, '#2a1a10')); el(c, 17, -2, 9, 9, '#2a1a10'); }); }
};
export const C0731SunflowerArch: React.FC = stage(bg, draw);
