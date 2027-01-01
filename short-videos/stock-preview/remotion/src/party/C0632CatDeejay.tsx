import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kucing DJ mengangguk di belakang dua piring hitam. */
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
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

const K = '#231438';
const bg = (c: C) => { c.fillStyle = '#ff7fb5'; c.fillRect(0, 0, W, H); for (let i = 0; i < 16; i++) { const a = PI + i * PI / 15; pl(c, [[1240, 900], [1240 + Math.cos(a) * 2200, 900 + Math.sin(a) * 2200], [1240 + Math.cos(a + 0.1) * 2200, 900 + Math.sin(a + 0.1) * 2200]], '#ff92c2'); } el(c, 1240, 560, 440, 440, '#c8f03c'); el(c, 1240, 560, 390, 390, '#d9f76a'); };
const draw = (c: C, t: number) => {
  const n = 20, s = Math.sin(TAU * n / 2 * t), nod = Math.abs(Math.sin(PI * n / 2 * t * 2)) * 16, til = 0.07 * s; for (let i = 0; i < 2; i++) { const u = fr(t * 10 + i / 2); el(c, 1240, 560, 440 + u * 130, 440 + u * 130, null, al('#c8f03c', (1 - u) * 0.8), 16 * (1 - u) + 1); }
  const tail = Array.from({length: 14}, (_, i) => { const u = i / 13; return [1470 + u * 190 + 26 * Math.sin(u * 4 - TAU * 5 * t) * u, 780 - u * 250 - Math.sin(u * 3) * 60]; }); cv(c, tail, K, 74); cv(c, tail, '#8a6bd6', 54);
  P(c, 'M1020 900C1010 700 1100 610 1240 610S1470 700 1460 900Z', '#8a6bd6', K, 12); P(c, 'M1130 900C1120 760 1180 690 1240 690S1360 760 1350 900Z', '#e9ddff');
  at(c, 1240, 560 + nod, til, 1, () => {
    [-1, 1].forEach((e) => at(c, e * 150, -150, e * 0.06 * Math.sin(TAU * n / 2 * t + 1), [e, 1], () => { P(c, 'M-60 30L66 -130Q86 -140 90 -112L96 70Z', '#8a6bd6', K, 12); P(c, 'M0 16L58 -76L62 46Z', '#ffb3d1'); }));
    P(c, 'M-236 0C-240 -130 -130 -196 0 -196S240 -130 236 0C232 112 130 164 0 164S-232 112 -236 0Z', '#8a6bd6', K, 12); P(c, 'M-60 -190Q-50 -130 -60 -104M0 -196V-110M60 -190Q50 -130 60 -104', null, '#5a3fa8', 15);
    el(c, 0, 74, 104, 68, '#e9ddff'); P(c, 'M-22 32H22Q10 58 0 60Q-10 58 -22 32Z', '#ff5f95', K, 6); const op = 8 + 24 * Math.abs(Math.sin(PI * 5 * t)); P(c, `M-46 78Q-22 100 0 78Q22 100 46 78`, null, K, 8); P(c, `M-20 92Q0 ${92 + op * 2.4} 20 92Z`, '#ff5f95', K, 6); [-1, 1].forEach((e) => [0, 1, 2].forEach((i) => ln(c, e * 120, 60 + i * 20, e * 230, 40 + i * 34 + 5 * s, K, 6)));
    P(c, 'M-176 -66H176L164 10Q154 40 110 40H60Q20 40 12 0H-12Q-20 40 -60 40H-110Q-154 40 -164 10Z', K); P(c, 'M-160 -54H-20L-32 6Q-40 26 -64 26H-106Q-140 26 -148 6ZM160 -54H20L32 6Q40 26 64 26H106Q140 26 148 6Z', lg(c, 0, -54, 0, 26, '#26d3c8', '#1a6fd8')); const gx = -150 + 300 * fr(t * 2); c.save(); c.clip(new Path2D('M-160 -54H-20L-32 6Q-40 26 -64 26H-106Q-140 26 -148 6ZM160 -54H20L32 6Q40 26 64 26H106Q140 26 148 6Z')); pl(c, [[gx - 20, -60], [gx + 16, -60], [gx - 20, 40], [gx - 56, 40]], '#ffffff99'); c.restore();
    c.beginPath(); c.ellipse(0, -20, 246, 226, 0, PI * 1.04, PI * 1.96); c.strokeStyle = K; c.lineWidth = 44; c.stroke(); c.strokeStyle = '#ffd23a'; c.lineWidth = 22; c.stroke(); [-1, 1].forEach((e) => { rr(c, e * 242 - 40, -56, 80, 150, 36, '#ff5f95', K, 11); rr(c, e * 262 - 16, -30, 32, 96, 16, '#ffd23a', K, 8); });
  });
  rr(c, 640, 880, 1200, 260, 30, K); rr(c, 652, 892, 1176, 260, 22, '#2f2350'); rr(c, 652, 892, 1176, 24, [22, 22, 0, 0], '#c8f03c');
  [860, 1620].forEach((x, i) => { at(c, x, 980, 0, [1, 0.36], () => { el(c, 0, 0, 190, 190, K); at(c, 0, 0, TAU * 6 * t * (i ? -1 : 1) + (i ? 0 : 0.9 * wave(t, 5)), 1, () => { el(c, 0, 0, 176, 176, '#111018'); for (let k = 1; k < 5; k++) el(c, 0, 0, 176 - k * 22, 176 - k * 22, null, '#4a4366', 4); pl(c, [[0, 0], [170, -36], [170, 36]], '#ffffff2e'); pl(c, [[0, 0], [-170, -36], [-170, 36]], '#ffffff2e'); el(c, 0, 0, 60, 60, i ? '#ff5f95' : '#ffd23a'); ln(c, 18, 0, 46, 0, K, 12); el(c, 0, 0, 10, 10, K); }); }); });
  const hop = [Math.max(0, s) * 26, Math.max(0, -s) * 26]; [[960, 950, 0], [1520, 950, 1]].forEach(([x, y, i]) => { const Y = y - hop[i]; P(c, `M${x + (i ? -130 : 130)} 860Q${x + (i ? -30 : 30)} ${Y - 110} ${x} ${Y}`, null, K, 84); P(c, `M${x + (i ? -130 : 130)} 860Q${x + (i ? -30 : 30)} ${Y - 110} ${x} ${Y}`, null, '#8a6bd6', 62); el(c, x, Y, 54, 42, '#e9ddff', K, 10); [-18, 0, 18].forEach((d) => ln(c, x + d, Y + 12, x + d, Y + 30, K, 6)); });
  for (let i = 0; i < 7; i++) { const x = 1100 + i * 46, v = 0.5 + 0.5 * wave(t, 5 + (i % 3), i * 0.3); rr(c, x, 1050 - v * 80, 30, 80, 6, i % 2 ? '#26d3c8' : '#c8f03c', K, 5); }
  for (let i = 0; i < 9; i++) { const u = fr(t * 2 + i * 0.618), e = i % 2 ? 1 : -1, x = 1240 + e * (340 + u * 200) + 20 * wave(t, 2, i * 0.3), y = 640 - u * 480, k = Math.sin(PI * u); if (k > 0.02) at(c, x, y, 0.2 * wave(t, 2, i * 0.2), k, () => { const d = 'M4 -60L54 -74V6A24 18 0 1 1 42 -8V-52L16 -44V22A24 18 0 1 1 4 8Z'; P(c, d, i % 3 ? '#ffffff' : '#ffd23a', K, 8); }); }
};
export const C0632CatDeejay: React.FC = stage(bg, draw);
