import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Tiga burung hantu menonton letupan, mata memantul warna. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#231448', '#3a2068', '#5a3488'); c.fillRect(0, 0, W, H); const r = mulberry32(6); for (let i = 0; i < 90; i++) el(c, r() * W, r() * 560, 1 + r() * 2, 1 + r() * 2, '#ffe8c0aa'); for (let i = 0; i < 18; i++) { const x = i * 112 - 20 + r() * 40, h = 190 + r() * 200; pl(c, [[x - 80, 1080], [x, 1080 - h - 120], [x + 80, 1080]], '#2f1a5a'); pl(c, [[x - 60, 1080 - h * 0.5], [x, 1080 - h - 160], [x + 60, 1080 - h * 0.5]], '#2f1a5a'); } c.fillStyle = '#2f1a5a'; c.fillRect(0, 870, W, 210); };
const FQ = ['#ffb03a', '#ff6f9a', '#5fe0e8', '#ffe27a', '#c08aff'];
const draw = (c: C, t: number) => {
  const F: [number, number, number, number][] = [[420, 240, 200, 0], [1480, 220, 210, 0.22], [960, 180, 180, 0.44], [700, 330, 130, 0.64], [1240, 340, 140, 0.82]]; let bi = 0, bu = 9; F.forEach(([x, y, R, o], k) => { const u = fr(t * 2 - o) / 0.85; if (u > 1) return; if (u < bu) { bu = u; bi = k; } const e = 1 - (1 - u) ** 3, fd = (1 - ss(0.5, 1, u)) * ss(0, 0.04, u), q = FQ[k]; gl(c, x, y, R * 1.8, q, 0.42 * fd); for (let L = 1; L < 4; L++) for (let i = 0; i < 5 + L * 5; i++) { const a = i * TAU / (5 + L * 5) + k, d = R * e * L / 3; el(c, x + Math.cos(a) * d, y + Math.sin(a) * d + 30 * u * u, (12 - L * 2) * (1 - 0.5 * u), (12 - L * 2) * (1 - 0.5 * u), al(L % 2 ? q : '#fff2d8', fd)); } });
  P(c, 'M-40 900C300 840 700 880 1000 870S1700 820 1960 860L1960 900C1700 880 1300 910 1000 915S300 900 -40 950Z', '#4a2a2a'); P(c, 'M-40 905C300 850 700 888 1000 878S1700 832 1960 868', null, '#7a4a3a', 8); P(c, 'M1560 860Q1660 780 1780 760', null, '#4a2a2a', 20); P(c, 'M240 880Q180 800 90 790', null, '#4a2a2a', 18); [[1780, 760], [1700, 786], [90, 790], [160, 806], [1400, 880], [520, 880]].forEach(([x, y], i) => at(c, x, y, i + 0.1 * wave(t, 2, i * 0.2), 1, () => { P(c, 'M0 0C20 -40 70 -40 90 0C60 26 20 20 0 0Z', i % 2 ? '#e8803a' : '#c85a3a'); ln(c, 6, 0, 76, 0, '#7a2f24', 3); }));
  const fx = lp(F[(bi + 4) % 5][0], F[bi][0], ss(0, 0.16, bu)), bq = FQ[bi]; [[600, 1, '#b8683a', '#f0c48a', 0], [960, 1.22, '#8a5aa8', '#e8d0f0', 0.3], [1310, 0.86, '#d89a3a', '#ffe8b0', 0.6]].forEach(([x0, s0, A, B, p], i) => { const x = x0 as number, s = s0 as number, D = mix(A as string, '#1a0c30', 0.35), look = cl((fx - x) / 900, -1, 1), hop = Math.exp(-bu * 7) * ss(0, 0.05, bu) * 18 * (1 - ss(0.08, 0.2, bu)), bl0 = pulse(t * 3, p as number, 0.02), br = 1 + 0.02 * wave(t, 4, p as number); at(c, x, 872 - hop, 0, s, () => {
    [-44, 44].forEach((k) => [-14, 0, 14].forEach((d) => rr(c, k + d - 7, -14 + hop * 0.6, 14, 30, 7, '#ffb03a'))); at(c, 0, 0, 0, [1, br], () => { P(c, 'M-122 -70C-130 -190 -90 -250 0 -250S130 -190 122 -70C116 -10 60 6 0 6S-116 -10 -122 -70Z', A as string); P(c, 'M-78 -60C-78 -140 -40 -170 0 -170S78 -140 78 -60C72 -20 40 0 0 0S-72 -20 -78 -60Z', B as string); for (let r = 0; r < 4; r++) for (let k = -2; k <= 2; k++) if (Math.abs(k) + r * 0.4 < 3) P(c, `M${k * 30 - 12 + (r % 2) * 15} ${-130 + r * 30}q12 18 24 0`, null, D, 5); [-1, 1].forEach((k) => at(c, k * 112, -150, k * (0.06 + 0.05 * wave(t, 2, i * 0.3) + hop * 0.02), [k, 1], () => { P(c, 'M0 0C34 20 36 110 -6 148C-30 110 -30 30 0 0Z', D); })); });
    at(c, look * 20, -262, look * 0.14, 1, () => { P(c, 'M-130 10C-136 -60 -128 -110 -124 -142C-90 -116 -50 -108 0 -108S90 -116 124 -142C128 -110 136 -60 130 10C120 74 60 92 0 92S-120 74 -130 10Z', A as string); P(c, 'M-124 -142C-100 -110 -70 -98 -44 -94L-96 -60ZM124 -142C100 -110 70 -98 44 -94L96 -60Z', D); [-1, 1].forEach((k) => { el(c, k * 56, -14, 62, 62, B as string); el(c, k * 56, -14, 47, 47, '#fffdf4'); const px = k * 56 + look * 11, py = -22; el(c, px, py, 35, 35, '#1a0c30'); const e = 1 - (1 - Math.min(1, bu)) ** 3, fd = 1 - ss(0.1, 0.21, bu); for (let j = 0; j < 9; j++) { const a = j * TAU / 9; ln(c, px + Math.cos(a) * 6 * e, py + Math.sin(a) * 6 * e, px + Math.cos(a) * 22 * e, py + Math.sin(a) * 22 * e, al(bq, fd), 4); } el(c, px - 12, py - 13, 9, 9, '#ffffff'); if (bl0 > 0.05) { c.save(); c.beginPath(); c.arc(k * 56, -14, 49, 0, TAU); c.clip(); rr(c, k * 56 - 52, -66, 104, 104 * bl0, 0, D); c.restore(); } }); P(c, 'M-15 12H15L0 48Z', '#ffb03a'); }); }); });
};
export const C0692OwlAudience: React.FC = stage(bg, draw);
