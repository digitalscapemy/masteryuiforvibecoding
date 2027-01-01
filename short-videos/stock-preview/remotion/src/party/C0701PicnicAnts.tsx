import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Semut beratur membawa makanan piknik. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Bayang jatuh kertas. */
const dsh = (c: C, dx: number, dy: number, b: number, col: string, f: () => void) => { c.save(); c.shadowColor = col; c.shadowBlur = b * 2; c.shadowOffsetX = dx * 2; c.shadowOffsetY = dy * 2; f(); c.restore(); };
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

const K = '#2a1a1c';
const bg = (c: C) => { c.fillStyle = '#6aa84a'; c.fillRect(0, 0, W, H); const r = mulberry32(3); for (let i = 0; i < 500; i++) { const x = r() * W, y = r() * H; ln(c, x, y, x + r() * 12 - 6, y - 14, r() > 0.5 ? '#7fbf58' : '#558a3a', 4); } c.save(); c.translate(960, 540); c.rotate(-0.04); dsh(c, 6, 12, 16, '#1a3a1077', () => rr(c, -880, -490, 1760, 980, 10, '#fdf6ec')); c.save(); c.beginPath(); c.rect(-880, -490, 1760, 980); c.clip(); const S = 98; for (let i = -9; i < 9; i++) { c.fillStyle = '#d8303a88'; c.fillRect(i * S * 2, -500, S, 1000); } for (let j = -5; j < 6; j++) { c.fillStyle = '#d8303a88'; c.fillRect(-900, j * S * 2, 1800, S); } c.restore(); for (let i = 0; i < 88; i++) { ln(c, -870 + i * 20, -490, -870 + i * 20, -512, '#fdf6ec', 5); ln(c, -870 + i * 20, 490, -870 + i * 20, 512, '#fdf6ec', 5); } c.restore();
  const sh = (x: number, y: number, a: number, b: number) => el(c, x + 10, y + 16, a, b, '#5a10182e'); sh(330, 300, 190, 190); el(c, 330, 300, 190, 190, '#ffffff'); el(c, 330, 300, 150, 150, '#eef2f6'); [[-60, -20, -0.3], [50, 30, 0.5]].forEach(([dx, dy, a]) => at(c, 330 + dx, 300 + dy, a, 1, () => { P(c, 'M-76 50L0 -76L76 50Z', '#f0c88a', '#b8803a', 5); P(c, 'M-76 50L-64 30L64 30L76 50Z', '#6ac04a'); P(c, 'M-68 38L-58 20L58 20L68 38Z', '#e84a3a'); })); sh(1610, 790, 210, 130); at(c, 1610, 780, -0.3, 1, () => { P(c, 'M-200 -40A200 200 0 0 0 200 -40Z', '#3fa04a'); P(c, 'M-178 -40A178 178 0 0 0 178 -40Z', '#e8f4c8'); P(c, 'M-162 -40A162 162 0 0 0 162 -40Z', '#f0404a'); for (let i = 0; i < 11; i++) { const q = 0.3 + (i % 6) * 0.5, d = i < 6 ? 124 : 74; el(c, Math.cos(q) * d, -40 + Math.sin(q) * d, 6, 10, K, null, 0, q - PI / 2); } }); sh(1560, 250, 210, 150); rr(c, 1370, 120, 380, 250, 40, '#b8783a', '#7a4a1e', 7); for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) rr(c, 1386 + i * 40, 134 + j * 38, 34, 32, 6, (i + j) % 2 ? '#d89a54' : '#c48644'); rr(c, 1400, 150, 320, 190, 26, '#fff4dc'); [[1460, 220, '#e83a4a'], [1540, 200, '#ffb02e'], [1620, 230, '#6ac04a'], [1500, 290, '#ffb02e'], [1590, 300, '#e83a4a'], [1670, 290, '#8a4ac0']].forEach(([x, y, q]) => { el(c, x as number, y as number, 42, 42, q as string); el(c, (x as number) - 12, (y as number) - 14, 12, 9, '#ffffff77'); }); P(c, 'M1390 245Q1560 190 1730 245', null, '#7a4a1e', 20); };
const PT = (s: number) => { const a = TAU * s; return [960 + 700 * Math.cos(a) * (1 - 0.12 * Math.cos(3 * a)), 560 + 350 * Math.sin(a) + 46 * Math.sin(3 * a)]; };
const FD: ((c: C) => void)[] = [(c) => { [-20, 20].forEach((x) => { ln(c, x, 0, 4, -54, '#4a8a3a', 5); el(c, x, 6, 23, 23, '#d8203a', K, 4); el(c, x - 7, -1, 6, 5, '#ffb0b8'); }); }, (c) => { P(c, 'M-44 20L40 -26V22L-44 34Z', '#ffc83a', K, 4); P(c, 'M-44 20L40 -26L40 -8L-44 24Z', '#ffe07a'); el(c, -6, 14, 6, 5, '#d8982a'); el(c, 22, 6, 7, 6, '#d8982a'); }, (c) => { P(c, 'M-40 26L-30 -20H34L42 26Z', '#8a4a2a', K, 4); rr(c, -38, -28, 78, 18, 9, '#ffb0c8', K, 4); el(c, 0, -36, 11, 11, '#d8203a', K, 3); }, (c) => { P(c, 'M0 -34C30 -36 42 -6 24 20C14 36 -14 36 -24 20C-42 -6 -30 -36 0 -34Z', '#e8303a', K, 4); for (let i = 0; i < 7; i++) el(c, -18 + (i * 13) % 36, -14 + i * 6, 2.6, 4, '#ffe07a'); P(c, 'M-20 -32L0 -44L20 -32L0 -22Z', '#4a9a3a', K, 3); }, (c) => { rr(c, -36, -24, 72, 48, 12, '#e8b060', K, 4); for (let i = 0; i < 4; i++) ln(c, -24 + i * 16, -14, -24 + i * 16, 14, '#b87a34', 4); }];
const draw = (c: C, t: number) => {
  const n = 15; for (let i = 0; i < n; i++) { const s = i / n + t * 5 / n, [x, y] = PT(s), q = PT(s + 0.004), a = Math.atan2(q[1] - y, q[0] - x), ph = t * 30 + i * 0.2; at(c, x, y, a, 1.08, () => { c.save(); c.translate(5, 9); [[-44, 24, 16], [-12, 15, 12], [20, 19, 16]].forEach(([d, e, f]) => el(c, d, 0, e, f, '#5a101833')); c.restore(); for (let k = -1; k <= 1; k++) [-1, 1].forEach((m) => { const sw = Math.sin(TAU * ph + (k + m * 0.5) * PI) * 13; cv(c, [[-12 + k * 9, m * 6], [-12 + k * 16 + sw * 0.4, m * 25], [-12 + k * 25 + sw, m * 36]], K, 5); }); el(c, -46, 0, 27, 18, '#5a2f2c', K, 4); el(c, -54, -6, 9, 5, '#a8685a'); el(c, -12, 0, 17, 12, '#5a2f2c', K, 4); el(c, 22, 0, 21, 18, '#5a2f2c', K, 4); [-1, 1].forEach((m) => { cv(c, [[34, m * 9], [48, m * 14], [62, m * 26 + 4 * Math.sin(TAU * ph + m)]], K, 4); el(c, 29, m * 9, 6, 6, '#ffffff'); el(c, 31, m * 9, 3, 3, K); }); }); if (i % 5 !== 3) { const bob = 3 * Math.sin(TAU * ph); el(c, x + 9, y + 15, 40, 26, '#5a10182a'); at(c, x, y - 12 + bob * 0.6, 0.09 * Math.sin(TAU * ph), 1.12 + bob * 0.006, () => FD[i % 5](c)); } }
  c.save(); c.globalAlpha = 0.13; for (let i = 0; i < 12; i++) at(c, -60 + (i % 3) * 90, -40 + i * 16, 0.2 + i * 0.13 + 0.05 * wave(t, 2, i * 0.13), 1.5, () => P(c, 'M0 0C70 -60 180 -60 270 0C180 50 70 50 0 0Z', '#1a2a10')); c.restore();
};
export const C0701PicnicAnts: React.FC = stage(bg, draw);
