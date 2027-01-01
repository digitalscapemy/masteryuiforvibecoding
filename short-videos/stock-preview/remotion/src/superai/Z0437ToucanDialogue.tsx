import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, pulse, useT, wave} from '../lib';

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const star = (x: number, y: number, n: number, R: number, q: number, a = 0) => Array.from({length: n * 2}, (_, i) => { const r = i % 2 ? q : R, u = a + (i * Math.PI) / n; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** dua tukan mekanikal bertukar buih warna; paruh bergerak, buih terbang. Teknik: flat vektor. */
const bub = (c: any, k: number, h: string, s: number) => at(c, 0, 0, 0, s, () => { rr(c, -64, -44, 128, 82, 36, h); poly(c, [[-20, 30], [14, 34], [-30, 64]], h); if (k === 0) for (let i = 0; i < 3; i++) circ(c, -28 + i * 28, -4, 9, '#ffffff'); else if (k === 1) { rr(c, -36, -18, 72, 10, 5, '#ffffff'); rr(c, -36, 2, 46, 10, 5, '#ffffff'); } else if (k === 2) poly(c, star(0, -3, 5, 28, 13, -Math.PI / 2), '#ffffff'); else path(c, 'M0 20 C-44 -8 -22 -36 0 -16 C22 -36 44 -8 0 20Z', '#ffffff'); });
const leaf = (c: any, x: number, y: number, a: number, L: number, h: string, h2: string) => at(c, x, y, a, 1, () => { path(c, `M0 0 Q${L * 0.4} ${-L * 0.34} ${L} 0 Q${L * 0.4} ${L * 0.34} 0 0Z`, h); path(c, `M0 0 Q${L * 0.4} ${L * 0.34} ${L} 0Z`, h2); for (let i = 1; i < 6; i++) line(c, [[(i * L) / 7, 0], [(i * L) / 7 + L * 0.1, -L * 0.14 * Math.sin((i / 6) * 3)]], h2, 3); });
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#bff0e6', '#f9efc2')); circ(c, 960, 560, 380, '#fff6d8'); for (let i = 0; i < 9; i++) { leaf(c, -40, 200 + i * 110, -0.5 + i * 0.13, 360, '#56bf95', '#3fa67f'); leaf(c, W + 40, 200 + i * 110, Math.PI + 0.5 - i * 0.13, 360, '#56bf95', '#3fa67f'); } };
const DR = (c: any, t: number) => {
  for (let i = 0; i < 7; i++) { const s = 0.05 * wave(t, 1, i / 7); leaf(c, -30, 560 + i * 90, -0.7 + i * 0.22 + s, 400 - i * 16, '#1f8a66', '#16704f'); leaf(c, W + 30, 560 + i * 90, Math.PI + 0.7 - i * 0.22 - s, 400 - i * 16, '#1f8a66', '#16704f'); }
  path(c, `M-20 860 Q500 790 960 836 Q1420 880 ${W + 20} 800 L${W + 20} 846 Q1420 928 960 882 Q500 838 -20 912Z`, '#8a5a3a'); path(c, `M-20 884 Q500 816 960 862 Q1420 906 ${W + 20} 826 L${W + 20} 846 Q1420 928 960 882 Q500 838 -20 912Z`, '#6a4028');
  for (const s of [1, -1]) { const talk = s > 0 ? [0.04, 0.12, 0.2, 0.3] : [0.54, 0.62, 0.7, 0.8], op = talk.reduce((m, q) => Math.max(m, pulse(t, q, 0.028)), 0), nod = 0.05 * wave(t, 2, s > 0 ? 0 : 0.5) - op * 0.1, X = 960 - s * 560; at(c, X, 826 + (s < 0 ? 26 : -4), 0, [s, 1], () => {
    path(c, 'M-60 -40 L-210 190 L-130 210 L-20 0Z', '#16181d'); path(c, 'M-60 -30 L-160 200 L-130 210 L-30 0Z', '#d8402f'); for (const q of [-30, 24]) path(c, `M${q} -20 l0 40 m-16 0 l32 0 m-32 0 l0 12 m16 -12 l0 14 m16 -14 l0 12`, null, '#f08a24', 9);
    path(c, 'M-96 -150 Q-120 -10 0 0 Q120 -10 124 -170 Q126 -330 30 -350 Q-70 -330 -96 -150Z', '#16181d'); path(c, 'M30 -60 Q118 -80 124 -190 Q124 -290 70 -320 Q40 -200 30 -60Z', '#fff6e2'); path(c, `M-92 -170 Q${-150 - 8 * wave(t, 2)} -60 -70 50 Q10 -60 0 -190 Q-50 -240 -92 -170Z`, '#1f9fb0'); for (let q = 0; q < 4; q++) path(c, `M${-88 + q * 12} ${-120 + q * 36} Q-50 ${-84 + q * 36} ${-6 - q * 6} ${-130 + q * 36}`, null, '#14717e', 5); circ(c, -44, -176, 13, '#f4c23f', '#14717e', 4);
    at(c, 40, -330, nod, 1, () => { circ(c, 0, -20, 92, '#16181d'); path(c, 'M10 -96 Q96 -90 96 -10 Q90 60 20 62 Q50 -10 10 -96Z', '#fff6e2'); const a = -op * 0.17; at(c, 74, -20, a, 1, () => { path(c, 'M-10 -56 Q150 -110 250 20 Q262 46 244 50 Q120 0 -6 12Z', '#f59a2a'); path(c, 'M20 -60 Q150 -96 240 6 Q140 -52 20 -34Z', '#ffc65a'); path(c, 'M214 -14 Q262 20 244 50 Q222 36 204 30Z', '#16181d'); }); at(c, 74, 0, op * 0.2, 1, () => path(c, 'M-8 0 Q120 0 222 46 Q120 66 -8 44Z', '#e2701f')); circ(c, 24, -34, 36, '#35c4cf'); circ(c, 24, -34, 23, '#ffffff'); const bl = fr(t * 2 + (s > 0 ? 0.3 : 0.7)) < 0.03; if (bl) rr(c, 2, -38, 44, 8, 4, '#16181d'); else { circ(c, 28, -34, 13, '#16181d'); circ(c, 32, -39, 4.5, '#ffffff'); } });
  }); }
  const TK = [[0.05, 1, 0], [0.13, 1, 1], [0.21, 1, 2], [0.31, 1, 3], [0.55, -1, 3], [0.63, -1, 0], [0.71, -1, 2], [0.81, -1, 1]] as any[]; TK.forEach(([p, s, k], i) => { const u = fr(t - p) / 0.52; if (u < 1) { const x = 960 - s * (330 - u * 560), y = 420 - Math.sin(u * Math.PI) * (130 + (i % 4) * 50) + (i % 2) * 40; at(c, x, y, 0.1 * Math.sin(u * 9), [s, 1], () => bub(c, k, ['#f0506a', '#f59a2a', '#1f9fb0', '#7a5ad0'][(i * 3) % 4], ss(0, 0.16, u) * ss(1, 0.84, u) * 1.15)); } });
};
export const Z0437ToucanDialogue: React.FC = () => <Scene bg={BG} draw={DR} />;
