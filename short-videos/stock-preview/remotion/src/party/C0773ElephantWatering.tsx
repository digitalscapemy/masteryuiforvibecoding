import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Anak gajah menyiram bunga yang tumbuh. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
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
const star = (c: C, x: number, y: number, R: number, r: number, n: number, a: number, f: Ink, s?: Ink, w = 3) => pl(c, Array.from({length: n * 2}, (_, i) => { const q = a + (i * Math.PI) / n - Math.PI / 2, k = i % 2 ? r : R; return [x + Math.cos(q) * k, y + Math.sin(q) * k]; }), f, s, w);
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

const G = '#8aa4bc', GD = '#6c88a4', GL = '#a8c0d4', PK = '#f4a4b4';
const bg = (c: C) => { c.fillStyle = '#fdf0ea'; c.fillRect(0, 0, W, H); el(c, 1560, 220, 110, 110, '#ffdca0'); P(c, 'M-20 700C300 560 700 620 1100 680S1700 600 1940 660V1100H-20Z', '#d4e8c8'); P(c, 'M-20 820C400 760 900 800 1300 790S1800 800 1940 780V1100H-20Z', '#a8d09a'); const r = mulberry32(5); for (let i = 0; i < 90; i++) { const x = r() * W, y = 830 + r() * 240; P(c, `M${x} ${y}q-4 -18 -10 -26M${x} ${y}q0 -20 2 -32M${x} ${y}q6 -16 12 -24`, null, '#86b87a', 5); } for (let i = 0; i < 700; i++) { const x = r() * W, y = 660 + r() * 420; el(c, x, y, 2 + r() * 3, 2 + r() * 2, i % 2 ? '#ffffff30' : '#5a8a5022'); } P(c, 'M1000 930Q1400 890 1860 930Q1880 1010 1800 1020H1060Q980 1000 1000 930Z', '#a87a5c'); for (let i = 0; i < 50; i++) el(c, 1030 + r() * 800, 930 + r() * 76, 5, 4, '#8a5f44'); };
const draw = (c: C, t: number) => {
  const X = 560, b = 5 * wave(t, 2); el(c, X, 1010, 300, 24, '#5a8a5055'); const leg = (x: number, q: string) => { P(c, `M${x - 46} 800V990Q${x - 46} 1008 ${x - 28} 1008H${x + 34}Q${x + 50} 1008 ${x + 50} 990V800Z`, q); [-22, 2, 26].forEach((d) => P(c, `M${x + d - 10} 1006a11 12 0 0 1 22 0Z`, '#fde8e0')); }; leg(X - 90, GD); leg(X + 150, GD); P(c, `M${X - 216} ${740 + b}C${X - 262} ${760 + b} ${X - 268} ${820} ${X - 250 + 16 * wave(t, 3)} ${860}l-12 26m12 -26l14 24`, null, GD, 13); P(c, `M${X - 226} ${800 + b * 0.5}C${X - 240} ${620 + b} ${X - 110} ${560 + b} ${X + 20} ${570 + b}C${X + 160} ${580 + b} ${X + 220} 680 ${X + 216} 800C${X + 210} 920 ${X + 100} 930 ${X} 930C${X - 130} 930 ${X - 220} 910 ${X - 226} ${800 + b * 0.5}Z`, G); leg(X - 150, G); leg(X + 90, G); const r0 = mulberry32(3); for (let i = 0; i < 90; i++) { const a = r0() * TAU, d = Math.sqrt(r0()); ln(c, X + Math.cos(a) * d * 190, 750 + Math.sin(a) * d * 150, X + Math.cos(a) * d * 190 + 12, 750 + Math.sin(a) * d * 150 + 3, al(i % 2 ? GL : GD, 0.45), 4); } P(c, `M${X - 130} ${590 + b}Q${X - 20} ${540 + b} ${X + 90} ${586 + b}L${X + 110} ${700 + b}Q${X - 20} ${740 + b} ${X - 150} ${706 + b}Z`, PK); P(c, `M${X - 150} ${700 + b}Q${X - 20} ${736 + b} ${X + 110} ${696 + b}`, null, '#ffdca0', 11); for (let i = 0; i < 3; i++) star(c, X - 90 + i * 74, 646 + b, 17, 8, 5, 0, '#fff4e0');
  const HX = X + 230, HY = 560 + b * 1.4, s = Math.max(0, 1) , tw = 10 * wave(t, 4); const tk = [[HX + 90, HY + 50], [HX + 170, HY + 130], [HX + 270, HY + 90 + tw * 0.4], [HX + 300, HY - 40 + tw], [HX + 390, HY - 90 + tw]]; void s; const near = (k: number) => at(c, HX - 60, HY - 20, k * (0.1 + 0.1 * wave(t, 2, 0.1)), 1, () => { P(c, 'M30 -90C-60 -160 -190 -110 -190 10C-190 110 -110 170 -30 130C30 100 60 40 30 -90Z', GD); P(c, 'M10 -66C-60 -116 -156 -80 -156 10C-156 84 -96 126 -34 98C10 74 30 20 10 -66Z', PK); }); cv(c, tk, GD, 78); el(c, HX, HY, 150, 146, G); for (let i = 0; i < tk.length - 1; i++) void i; cv(c, tk.map(([x, y]) => [x - 2, y - 4]), G, 66); for (let i = 0; i < 9; i++) { const u = 0.14 + i * 0.09, k = u * 4, q = Math.min(3, Math.floor(k)), f = k - q, x = lp(tk[q][0], tk[q + 1][0], f), y = lp(tk[q][1], tk[q + 1][1], f); void x; void y; } const TX = HX + 410, TY = HY - 98 + tw; at(c, TX, TY, -0.4, 1, () => { el(c, 0, 0, 18, 37, GD); el(c, 4, 0, 11, 24, '#5a748e'); }); near(1); el(c, HX + 66, HY - 24, 15, 18 * (1 - Math.max(0, wave(t, 1)) ** 60 * 0.9), '#2a3a4a'); el(c, HX + 71, HY - 30, 5, 5, '#ffffff'); P(c, `M${HX + 44} ${HY - 62}q24 -18 48 -4`, null, GD, 7); el(c, HX + 46, HY + 32, 26, 17, '#f4a4b499'); P(c, `M${HX + 30} ${HY + 90}Q${HX + 62} ${HY + 124} ${HX + 104} ${HY + 106}`, null, '#5a748e', 7); [-16, 0, 16].forEach((d) => P(c, `M${HX - 14 + d} ${HY - 138}q${d * 0.6 + 4 * wave(t, 2)} -30 ${d * 1.4} -44`, null, GD, 7));
  for (let i = 0; i < 90; i++) { const r = mulberry32(i), u = fr(t * 4 + r()), v = 0.5 + r() * 0.62, x = TX + 20 + u * 560 * v, y = TY - 10 - 330 * u * (0.7 + r() * 0.3) + 830 * u * u; if (y > 940) continue; at(c, x, y, Math.atan2(-330 + 1660 * u, 560 * v) - 1.57, 0.6 + r() * 0.6, () => P(c, 'M0 -18C11 -4 12 8 0 12C-12 8 -11 -4 0 -18Z', i % 3 ? '#7cc4e4' : '#b4e0f4')); } for (let i = 0; i < 14; i++) { const u = fr(t * 4 + i / 14), x = 1150 + (i * 149) % 620; el(c, x, 950 + (i % 3) * 14, 24 * u, 7 * u, null, al('#b4e0f4', 1 - u), 4); }
  [[1090, 0.9, '#f48aa0'], [1230, 1.15, '#ffffff'], [1370, 1, '#ffc46a'], [1510, 1.25, '#f48aa0'], [1650, 1, '#c4a4e4'], [1780, 0.9, '#ffffff']].forEach(([x, s2, q], i) => { const u = fr(t + i * 0.13), g = ss(0.02, 0.42, u) * (1 - ss(0.86, 0.99, u)), o = ss(0.3, 0.55, u) * (1 - ss(0.84, 0.95, u)), hh = 230 * g * (s2 as number), sw = 9 * wave(t, 3, i * 0.2) * g, px = x as number; if (g < 0.01) return; P(c, `M${px} 956Q${px - 6} ${956 - hh * 0.5} ${px + sw} ${956 - hh}`, null, '#5a9a5c', 11); [-1, 1].forEach((d) => at(c, px, 956 - hh * (0.3 + (d > 0 ? 0.16 : 0)), d > 0 ? -0.5 : PI + 0.5, g, () => P(c, 'M0 0C24 -28 66 -26 88 0C66 20 24 18 0 0Z', '#6cb06c'))); at(c, px + sw, 956 - hh, sw * 0.02, g * (s2 as number), () => { if (o < 0.98) P(c, 'M-22 8C-26 -24 -10 -42 0 -50C10 -42 26 -24 22 8Z', q as string); for (let k = 0; k < 8; k++) at(c, 0, 0, k * TAU / 8, o, () => P(c, 'M0 0C-25 -22 -22 -62 0 -74C22 -62 25 -22 0 0Z', k % 2 ? q as string : mix(q as string, '#e86a8a', 0.14))); el(c, 0, 0, 23 * o, 23 * o, '#f0a03a'); el(c, -5, -6, 8 * o, 6 * o, '#ffd48a'); }); }); [0, 1].forEach((i) => { const a = TAU * (t + i * 0.45), x = 1420 + Math.cos(a) * 330, y = 480 + Math.sin(a * 2) * 90, f = 0.3 + 0.7 * Math.abs(wave(t, 22, i * 0.2)); at(c, x, y, 0.3 * Math.sin(a), 1, () => { [-1, 1].forEach((d) => at(c, 0, 0, 0, [d * f, 1], () => P(c, 'M0 0C14 -46 62 -48 60 -16C58 4 44 8 38 10C46 28 20 42 0 8Z', i ? '#f48aa0' : '#ffc46a'))); rr(c, -4, -18, 8, 42, 4, '#5a4a5a'); }); });
};
export const C0773ElephantWatering: React.FC = stage(bg, draw);
