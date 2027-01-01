import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Buaian topi acorn dengan biji hazel tidur. */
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#e4f0c4', '#b8d898', '#7cb070'); c.fillRect(0, 0, W, H); bl(c, 34, (c) => { const r = mulberry32(4); for (let i = 0; i < 46; i++) el(c, r() * W, r() * H, 40 + r() * 120, 40 + r() * 120, mix('#6fae60', '#f4f8d0', r())); el(c, 420, 160, 300, 220, '#fffbe0cc'); }); for (let i = 0; i < 16; i++) { const r = mulberry32(i + 50); el(c, r() * W, r() * H, 30 + r() * 50, 30 + r() * 50, '#ffffff1e', '#ffffff2c', 3); } };
const draw = (c: C, t: number) => {
  c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 5; i++) pl(c, [[200 + i * 190, -20], [290 + i * 190, -20], [900 + i * 260, H], [660 + i * 260, H]], lg(c, 0, 0, 0, H, al('#fff8c8', 0.13 + 0.05 * wave(t, 1, i * 0.27)), al('#fff8c8', 0))); c.restore(); const BR = 'M-40 330C260 300 520 400 860 380S1480 290 1960 350V404C1500 340 1180 430 860 436S300 360 -40 396Z'; c.save(); c.translate(0, 9); P(c, BR, '#3a2210'); c.restore(); P(c, BR, lg(c, 0, 320, 0, 430, '#b08a5c', '#7c5632', '#4a2e18')); for (let i = 0; i < 26; i++) P(c, `M${i * 78 - 20} ${374 + (i % 3) * 9 - 10 * Math.sin(i * 0.3)}q40 -10 84 2`, null, i % 2 ? '#3a221066' : '#d8b48866', 4); P(c, 'M1480 350C1560 270 1600 200 1720 150M360 370C300 280 300 220 220 170', null, '#6a4828', 20);
  const leaf = (x: number, y: number, a: number, s: number, q: string, k: number) => at(c, x, y, a + 0.06 * wave(t, 2, k), s, () => { const d = 'M0 0C10 -22 26 -14 34 -34C50 -50 62 -28 78 -44C98 -56 104 -30 124 -36C146 -36 142 -12 160 0C142 12 146 36 124 36C104 30 98 56 78 44C62 28 50 50 34 34C26 14 10 22 0 0Z'; c.save(); c.translate(5, 10); P(c, d, '#1a2a0a44'); c.restore(); P(c, d, lg(c, 0, -40, 0, 44, mix(q, '#ffffff', 0.34), q, mix(q, '#1a3a10', 0.3))); P(c, 'M-14 0H148M40 0L54 -24M40 0L54 24M82 0L98 -28M82 0L98 28', null, '#f4f8c866', 4); }); [[120, 330, -0.5, 1.1, '#5a9a3e'], [230, 380, 0.7, 1, '#7cb84c'], [620, 380, -1.0, 1, '#5a9a3e'], [700, 400, 0.5, 0.9, '#c8a43a'], [1120, 400, -0.8, 1.1, '#7cb84c'], [1200, 410, 2.5, 0.9, '#5a9a3e'], [1560, 350, 0.4, 1, '#7cb84c'], [1680, 330, -0.7, 1.2, '#5a9a3e'], [1820, 360, 0.7, 1, '#c8a43a'], [1700, 160, -0.3, 1.1, '#7cb84c'], [1640, 190, 2.9, 0.9, '#5a9a3e'], [240, 190, 3.4, 1.1, '#5a9a3e'], [200, 170, -0.9, 0.9, '#7cb84c']].forEach(([x, y, a, s, q], i) => leaf(x as number, y as number, a as number, s as number, q as string, i * 0.13));
  [[430, 300, 1, 0, '#f4b0b8'], [950, 380, 1.3, 0.3, '#fff4dc'], [1470, 320, 1.06, 0.62, '#a8d0e8']].forEach(([x, L, s, p, q], i) => { const a = 0.13 * wave(t, 2, p as number), x0 = x as number, l = L as number, S = s as number, y0 = 384 - (i === 2 ? 30 : 0); at(c, x0, y0, a, 1, () => { [-1, 1].forEach((d) => { ln(c, d * 6, 0, d * 118 * S, l, '#6a4a24', 7); ln(c, d * 6 - 1, 0, d * 118 * S - 1, l, '#c8a468', 3); }); [-1, 1].forEach((d) => { P(c, `M0 0C${d * 16} -30 ${d * 60} -30 ${d * 54} 0C${d * 44} 20 ${d * 16} 16 0 0Z`, q as string, al('#4a2a1a', 0.3), 2); }); el(c, 0, 0, 11, 11, mix(q as string, '#4a2a1a', 0.2)); at(c, 0, l, -a * 0.35, S, () => { el(c, 0, 0, 128, 28, '#5a3818'); const b = 1 + 0.025 * wave(t, 3, p as number); at(c, -26, -14, -0.3, [b, b], () => { P(c, 'M-60 30C-76 -26 -46 -74 0 -92C46 -74 76 -26 60 30C40 64 -40 64 -60 30Z', rg(c, -22, -40, 120, '#ffe4b8', '#dca468', '#a86c34')); for (let k = 0; k < 5; k++) P(c, `M${-34 + k * 17} ${-44 - 20 * Math.sin((k + 0.5) / 5 * PI)}Q${-44 + k * 22} -10 ${-38 + k * 19} 20`, null, '#8a521f2e', 4); [-22, 20].forEach((e) => P(c, `M${e - 11} -14q11 13 22 0`, null, '#4a2810', 5)); P(c, 'M-8 6q8 7 16 0', null, '#4a2810', 4); [-38, 36].forEach((e) => el(c, e, 1, 10, 7, '#f0847066')); el(c, -24, -52, 9, 15, '#ffffff77', null, 0, 0.5); }); P(c, `M-64 16C-50 -34 60 -40 124 0C110 22 -40 40 -64 16Z`, lg(c, 0, -36, 0, 30, mix(q as string, '#ffffff', 0.4), q as string, mix(q as string, '#4a2a1a', 0.25))); P(c, 'M-60 10C-40 -28 56 -36 118 -4', null, '#ffffffaa', 7); for (let k = 0; k < 6; k++) el(c, -20 + k * 22, -6 - Math.sin(k) * 5, 4.5, 4.5, al('#ffffff', 0.9)); const CP = 'M-132 -2A132 30 0 0 0 132 -2C132 70 66 116 0 118C-66 116 -132 70 -132 -2Z'; P(c, CP, rg(c, -40, 20, 190, '#c8965a', '#8a5c2c', '#4a2e14')); c.save(); c.clip(new Path2D(CP)); for (let j = 0; j < 6; j++) for (let k = -6; k < 7; k++) { const yy = 22 + j * 19, w = Math.sqrt(Math.max(0, 1 - ((yy - 10) / 116) ** 2)), xx = (k + (j % 2) * 0.5) * 22 * w; el(c, xx, yy + 14 * (1 - (xx / 134) ** 2), 12 * w + 2, 10, lg(c, 0, yy, 0, yy + 22, '#d8a868', '#7c5026')); } c.restore(); P(c, 'M-132 -2A132 30 0 0 0 132 -2', null, '#e0b478', 9); rr(c, -9, 112, 18, 34, 6, '#5a3a1a'); }); }); });
  for (let i = 0; i < 9; i++) { const k = i % 3, u = fr(t + i / 9 + k * 0.1), x = [360, 880, 1400][k] + 50 * u + 16 * Math.sin(u * 9), y = [600, 680, 590][k] - 130 * u; el(c, x, y, 7 + 9 * u, 7 + 9 * u, al('#ffffff', 0.34 * Math.sin(PI * u)), al('#ffffff', 0.8 * Math.sin(PI * u)), 2.5); } for (let i = 0; i < 40; i++) { const r = mulberry32(i + 90), k = Math.max(0, wave(t, 2, r())); gl(c, r() * W + 40 * wave(t, 1, r()), r() * H, 7 + r() * 12, '#fffbc8', k * 0.9); } { const u = t, x = 2050 - u * 2250, y = 860 + 50 * Math.sin(u * TAU * 2); at(c, x, y, 0.15 * Math.sin(u * TAU * 3), 1, () => { el(c, 0, 0, 34, 27, rg(c, -10, -10, 44, '#ff8a6a', '#e0402a', '#8a1a10')); el(c, -30, 4, 16, 16, '#2a1a14'); [[-4, -10], [14, 4], [0, 12]].forEach(([a, b]) => el(c, a, b, 5, 5, '#2a1a14')); [-1, 1].forEach((d) => at(c, 6, -18, d * 0.4 + 0.5 * wave(t, 40), 1, () => el(c, 20, -16, 30, 12, '#ffffffaa', null, 0, -0.5))); }); }
};
export const C0785AcornCradles: React.FC = stage(bg, draw);
