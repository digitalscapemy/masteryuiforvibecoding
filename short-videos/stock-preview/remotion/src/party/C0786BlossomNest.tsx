import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sarang telur biru di dahan berbunga, lukisan halus. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#f4ecd8', '#f0e4c8', '#e8d8b4'); c.fillRect(0, 0, W, H); for (let k = 0; k < 14; k++) { const r = mulberry32(k); el(c, r() * W, r() * H, 200 + r() * 260, 120 + r() * 160, al(k % 2 ? '#fffaf0' : '#dcc8a0', 0.1)); } for (let i = 0; i < 900; i++) { const r = mulberry32(i + 90), x = r() * W, y = r() * H, a = r() * 6; ln(c, x, y, x + Math.cos(a) * 16, y + Math.sin(a) * 16, '#a8905c1c', 1.6); } el(c, 1480, 300, 150, 150, '#fbf6e8'); el(c, 1480, 300, 158, 158, null, '#dcc8a055', 8); const br = (p: number[][], w: number) => { for (let i = 0; i < p.length - 1; i++) { const u = i / (p.length - 1); for (let k = 0; k < 6; k++) { const r = mulberry32(i * 9 + k + w), o = (k - 2.5) / 6 * w * (1 - u * 0.66); ln(c, p[i][0] + o * 0.3, p[i][1] + o, p[i + 1][0] + o * 0.3 + r() * 5, p[i + 1][1] + o * 0.94, mix('#3a2a22', '#8a6c54', r() * 0.8), w / 6 * (1.2 - u * 0.6) + 1.5); } } }; const cu = (a: number[], b: number[], d: number[], e: number[], n = 26) => Array.from({length: n}, (_, i) => { const u = i / (n - 1), v = 1 - u; return [v ** 3 * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * d[0] + u ** 3 * e[0], v ** 3 * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * d[1] + u ** 3 * e[1]]; }); br(cu([-40, 900], [260, 800], [520, 850], [860, 740]), 62); br(cu([800, 760], [960, 700], [1080, 740], [1260, 620]), 30); br(cu([240, 840], [300, 620], [200, 480], [320, 260]), 32); br(cu([300, 420], [380, 360], [460, 360], [560, 250]), 16); br(cu([870, 740], [950, 560], [900, 460], [1010, 330]), 24); br(cu([1080, 700], [1160, 740], [1240, 780], [1380, 770]), 15); br(cu([300, 300], [240, 200], [180, 160], [120, 60]), 15); };
const BLS = [[320, 260, 1.1], [220, 420, 0.9], [560, 250, 1.1], [460, 350, 0.8], [1010, 330, 1.1], [930, 470, 0.95], [980, 560, 0.7], [1260, 620, 1.1], [1160, 690, 0.8], [1380, 770, 0.9], [120, 70, 1], [200, 180, 0.8], [270, 620, 0.85], [150, 850, 0.9], [60, 900, 1], [1090, 720, 0.75], [360, 190, 0.7], [1060, 260, 0.7], [620, 210, 0.7]];
const draw = (c: C, t: number) => {
  const bl5 = (x: number, y: number, s: number, k: number) => at(c, x, y, k * 1.7 + 0.05 * wave(t, 2, k * 0.13), s, () => { for (let i = 0; i < 5; i++) at(c, 0, 0, i * TAU / 5, 1 + 0.025 * wave(t, 2, i * 0.2 + k * 0.1), () => { P(c, 'M0 0C-32 -18 -36 -54 -12 -66C-4 -70 0 -62 0 -60C0 -62 4 -70 12 -66C36 -54 32 -18 0 0Z', rg(c, 0, -8, 66, '#f4c4cc', '#fdf4f2', '#ffffff'), '#c8a8a4', 2); P(c, 'M0 -10V-44M-4 -12Q-14 -30 -14 -44M4 -12Q14 -30 14 -44', null, '#e8b4bc66', 1.8); }); for (let i = 0; i < 13; i++) { const a = i * TAU / 13; ln(c, 0, 0, Math.cos(a) * (18 + i % 3 * 5), Math.sin(a) * (18 + i % 3 * 5), '#b87a6a', 1.8); el(c, Math.cos(a) * (19 + i % 3 * 5), Math.sin(a) * (19 + i % 3 * 5), 3.2, 3.2, '#d8a02e'); } el(c, 0, 0, 7, 7, '#a8c078'); }); const bud = (x: number, y: number, a: number) => at(c, x, y, a, 1, () => { P(c, 'M0 0C-15 -10 -15 -30 0 -40C15 -30 15 -10 0 0Z', rg(c, 0, -24, 26, '#ffffff', '#f4c4cc'), '#c8a8a4', 2); P(c, 'M-11 0Q0 -16 11 0Q0 8 -11 0Z', '#7a8a4a'); });
  const X = 660, Y = 740, tw = (n: number, y0: number, y1: number, s: number, fw: boolean) => { for (let i = 0; i < n; i++) { const r = mulberry32(i + s), u = r(), y = lp(y0, y1, u), w = 236 * Math.sqrt(Math.max(0.05, 1 - ((y - Y + 10) / 170) ** 2)), x0 = X - w * (0.6 + r() * 0.5), x1 = X + w * (0.6 + r() * 0.5), d = fw ? 22 + r() * 30 : -14 - r() * 20; P(c, `M${x0} ${y - r() * 16}Q${X + (r() - 0.5) * 160} ${y + d} ${x1} ${y - r() * 16}`, null, mix('#5a4230', '#d8b88a', r()), 2.5 + r() * 4); } }; el(c, X, Y + 130, 240, 24, '#5a423018'); tw(60, Y - 46, Y - 10, 5, false); el(c, X, Y - 12, 200, 44, '#4a3424'); const egg = (x: number, y: number, a: number, k: number) => { const tr = [0.1, 0.45, 0.72][k], u = fr(t - tr) / 0.16, w = u < 1 ? 0.13 * Math.sin(u * PI * 5) * Math.sin(u * PI) : 0; at(c, x, y, a + w, 1, () => { P(c, 'M-58 14C-58 -40 -28 -84 0 -84C28 -84 58 -40 58 14C58 52 30 66 0 66C-30 66 -58 52 -58 14Z', rg(c, -20, -36, 124, '#dcf4f4', '#8accd4', '#4a98a8', '#2f6e80'), '#3a7a8a88', 2); const r = mulberry32(k + 9); for (let i = 0; i < 26; i++) el(c, (r() - 0.5) * 84, -60 + r() * 104, 1.5 + r() * 3, 1.5 + r() * 2.4, '#5a4a3a66'); el(c, -20, -42, 9, 18, '#ffffff99', null, 0, 0.4); }); }; egg(X - 96, Y - 36, -0.3, 0); egg(X + 98, Y - 34, 0.3, 2); egg(X, Y - 44, 0.04, 1); for (let i = 0; i < 6; i++) at(c, X - 150 + i * 62, Y - 6 + (i % 2) * 9, i * 1.3 + 0.06 * wave(t, 2, i * 0.2), 1, () => P(c, 'M0 0Q34 -24 76 -14Q44 14 0 0Z', i % 2 ? '#fffaf4' : '#e8dcc8', '#b8a48888', 1.6)); tw(150, Y - 6, Y + 130, 200, true); for (let i = 0; i < 16; i++) { const r = mulberry32(i + 500), s = i % 2 ? 1 : -1; P(c, `M${X + s * 180} ${Y + r() * 80}q${s * (40 + r() * 50)} ${-30 + r() * 40} ${s * (70 + r() * 60)} ${-46 + r() * 90}`, null, mix('#5a4230', '#d8b88a', r()), 3); }
  [[360, 330, -0.4], [260, 520, -1.4], [520, 300, 0.4], [1100, 690, -0.3], [1320, 790, 2.2], [960, 400, 1], [180, 130, -0.8], [1210, 650, 0.6]].forEach(([x, y, a], i) => bud(x, y, a + 0.05 * wave(t, 2, i * 0.2))); BLS.forEach(([x, y, s], k) => bl5(x, y, s, k)); bl5(X - 250, Y + 30, 0.9, 30); bl5(X + 244, Y + 24, 0.8, 31); for (let i = 0; i < 26; i++) { const u = fr(t * (1 + (i % 3 === 0 ? 1 : 0)) + i * 0.618), x = fr(i * 0.377) * 1500 - 40 + 420 * u + 50 * Math.sin(u * 7 + i), y = -30 + u * 1140; at(c, x, y, i + u * 8, [1, 0.45 + 0.5 * Math.sin(u * 14 + i)], () => { c.globalAlpha = 0.9 * Math.min(1, Math.sin(PI * u) * 4); P(c, 'M0 18C-20 8 -22 -14 -8 -20C-3 -22 0 -18 0 -16C0 -18 3 -22 8 -20C22 -14 20 8 0 18Z', i % 2 ? '#ffffff' : '#fbe4e4', '#d8b4b088', 1.5); c.globalAlpha = 1; }); } vg(c, 0.2);
};
export const C0786BlossomNest: React.FC = stage(bg, draw);
