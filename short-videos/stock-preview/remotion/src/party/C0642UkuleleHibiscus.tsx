import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Ukulele di dek pantai dikelilingi hibiscus berputar. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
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

const BD = 'M0 -120C64 -124 108 -86 104 -30C102 10 74 18 76 54C80 92 146 104 148 190C148 276 78 318 0 318S-148 276 -148 190C-146 104 -80 92 -76 54C-74 18 -102 10 -104 -30C-108 -86 -64 -124 0 -120Z';
const bg = (c: C) => { const r = mulberry32(6); for (let i = 0; i < 9; i++) { const y = i * 124 - 20; c.fillStyle = ['#56c2c0', '#62cdca', '#4bb5b5', '#6ed4cf'][i % 4]; c.fillRect(0, y, W, 121); c.fillStyle = '#1f7476'; c.fillRect(0, y + 119, W, 5); for (let k = 0; k < 26; k++) { c.globalAlpha = 0.12; P(c, `M${r() * W} ${y + r() * 116}q${60 + r() * 100} ${r() * 10 - 5} ${150 + r() * 260} 0`, null, r() > 0.5 ? '#eafffb' : '#1b6f74', 3 + r() * 5); } c.globalAlpha = 1; } P(c, 'M1920 640C1700 700 1640 860 1480 900S1240 1000 1200 1080H1920Z', '#f7dca0'); P(c, 'M1920 680C1720 730 1660 880 1510 920S1290 1010 1260 1080H1920Z', '#fbe7b8'); nz(c, 0.1, 3, 3); };
const hib = (c: C, x: number, y: number, s: number, a: number, A: string, B: string, op: number) => at(c, x, y, a, s, () => { c.save(); c.globalAlpha = 0.25; el(c, 14, 20, 120, 110, '#0d3a40'); c.restore(); for (let i = 0; i < 5; i++) at(c, 0, 0, i * TAU / 5, [0.55 + 0.45 * op, 0.8 + 0.2 * op], () => { P(c, 'M0 0C-60 -30 -84 -100 -40 -132C-20 -146 -6 -126 4 -134C30 -148 66 -128 66 -92C64 -50 30 -20 0 0Z', A); P(c, 'M0 0C-20 -30 -24 -70 -14 -100C4 -80 12 -40 0 0Z', B); P(c, 'M2 -14C10 -50 24 -80 40 -100M-4 -16C-22 -50 -34 -76 -46 -96', null, al(B, 0.7), 4); }); el(c, 0, 0, 24, 24, '#8c1236'); at(c, 0, 0, -0.5 - a, 1, () => { ln(c, 0, 0, 0, -86, '#ffd75a', 11); for (let i = 0; i < 9; i++) el(c, (i % 2 ? 9 : -9), -44 - i * 5, 6, 6, '#fff0a0'); el(c, 0, -90, 8, 8, '#e8303a'); }); });
const draw = (c: C, t: number) => {
  c.save(); c.globalAlpha = 0.16; for (let i = 0; i < 10; i++) at(c, 1960, 60, 2.2 + i * 0.16 + 0.05 * wave(t, 2, i * 0.07), 1.9, () => P(c, 'M0 0C90 -46 250 -40 360 20C240 6 100 12 0 0Z', '#0b4a50')); c.restore();
  const F: [number, number, number, string, string][] = [[300, 260, 1.05, '#ff5a6e', '#c21f4a'], [1010, 250, 0.85, '#ffb03a', '#e8602a'], [250, 850, 0.9, '#ffd94a', '#f08a2a'], [1090, 860, 1.15, '#ff7fb0', '#d8346e'], [690, 980, 0.7, '#fff4ea', '#f2a0b0']];
  F.forEach(([x, y, s, a, b], i) => { for (let k = 0; k < 2; k++) at(c, x, y, i + k * 2.6 + 0.07 * wave(t, 2, i * 0.2), s * 1.2, () => { P(c, 'M0 0C50 -70 150 -80 210 -20C150 30 60 40 0 0Z', k ? '#1f8a5a' : '#2fa86a'); P(c, 'M0 0Q100 -30 200 -18', null, '#bfe8a0', 4); }); });
  const s = wave(t, 2); at(c, 650 + 10 * s, 620, 0.52 + 0.06 * s, 1.18, () => {
    c.save(); c.globalAlpha = 0.35; c.translate(22, 30); P(c, BD, '#0d3a40'); rr(c, -24, -520, 48, 420, 8, '#0d3a40'); c.restore(); P(c, BD, '#7a3a16'); at(c, 0, 4, 0, 0.965, () => P(c, BD, lg(c, -150, -100, 150, 300, '#f8b85a', '#e28a34', '#b85c1e'))); c.save(); c.clip(new Path2D(BD)); const r = mulberry32(8); for (let i = 0; i < 46; i++) { const x = -150 + i * 6.6; P(c, `M${x} -130Q${x + r() * 14 - 7} 90 ${x + r() * 8} 330`, null, i % 3 ? '#a8501a22' : '#ffe0a033', 3); } c.restore(); el(c, 0, 80, 52, 52, '#f6e2b4'); el(c, 0, 80, 46, 46, '#c83a4a'); el(c, 0, 80, 40, 40, '#2a120a'); for (let i = 0; i < 16; i++) el(c, Math.cos(i * TAU / 16) * 49, 80 + Math.sin(i * TAU / 16) * 49, 3, 3, '#2a8f8a'); rr(c, -56, 200, 112, 22, 8, '#5a2410', '#f6c36a', 2); rr(c, -46, 196, 92, 7, 3, '#fff3d8');
    P(c, 'M-22 -110L-19 -430H19L22 -110V20Q0 32 -22 20Z', '#5a2410'); for (let i = 0; i < 12; i++) ln(c, -20, -404 + i * 32 - i * i * 0.5, 20, -404 + i * 32 - i * i * 0.5, '#f3d9a0', 3); [-270, -180, -60].forEach((y) => el(c, 0, y, 5, 5, '#fff3d8')); P(c, 'M-20 -428L-36 -470L-34 -540Q0 -566 34 -540L36 -470L20 -428Z', '#c2702c', '#7a3a16', 4); [[-1, -470], [1, -470], [-1, -514], [1, -514]].forEach(([k, y]) => { el(c, k * 46, y, 11, 9, '#fff3d8', '#8a6a4a', 2); el(c, k * 20, y, 6, 6, '#d9dde0'); }); for (let i = 0; i < 4; i++) { const k = pulse(t * 4, i / 4, 0.14), p: number[][] = []; for (let j = 0; j <= 14; j++) { const u = j / 14; p.push([-13.5 + i * 9 + Math.sin(PI * u) * 6 * k * Math.sin(TAU * 25 * t + i), -430 + u * 628]); } cv(c, p, '#fffbe8', 2.6); } });
  F.forEach(([x, y, q, a, b], i) => hib(c, x, y, q, TAU / 5 * t * (i % 2 ? -1 : 1) * 1 + i, a, b, 0.5 + 0.5 * wave(t, 2, i * 0.2)));
  for (let i = 0; i < 12; i++) { const u = fr(t + i * 0.618), x = 200 + ((i * 331) % 1700), y = -60 + u * 1200; at(c, x + 50 * wave(t, 1, i * 0.2), y, i + u * 5, 0.7, () => P(c, 'M0 0C-30 -16 -42 -50 -20 -66C10 -74 34 -60 32 -40C30 -20 14 -8 0 0Z', F[i % 5][3])); }
};
export const C0642UkuleleHibiscus: React.FC = stage(bg, draw);
