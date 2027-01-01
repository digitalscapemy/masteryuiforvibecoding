import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bilik karaoke: lampu bintang berputar di dinding, skrin gelombang. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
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
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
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

const bg = (c: C) => {
  c.fillStyle = '#1d1447'; c.fillRect(0, 0, W, H); pl(c, [[0, 0], [400, 130], [400, 770], [0, 1000]], '#2a1a63'); pl(c, [[W, 0], [1520, 130], [1520, 770], [W, 1000]], '#24175a'); rr(c, 400, 130, 1120, 640, 0, '#352078'); pl(c, [[0, 0], [W, 0], [1520, 130], [400, 130]], '#150e38'); pl(c, [[0, 1000], [400, 770], [1520, 770], [W, 1000], [W, H], [0, H]], '#4a1f6e'); for (let i = 0; i < 9; i++) ln(c, 400 + i * 140, 770, -500 + i * 365, H, '#5d2a86', 4); ln(c, 400, 770, 1520, 770, '#ff4fb0', 6); ln(c, 400, 770, 0, 1000, '#ff4fb0', 8); ln(c, 1520, 770, W, 1000, '#ff4fb0', 8); for (let i = 0; i < 11; i++) { rr(c, 412 + i * 100, 590, 92, 176, 10, '#2b1966'); }
  rr(c, 560, 200, 800, 420, 22, '#0d0a26'); rr(c, 548, 188, 824, 444, 30, null, '#3fd8ff', 5); [[440, 300], [1410, 300]].forEach(([x, y]) => { rr(c, x, y, 72, 190, 12, '#120c30', '#5a3fb0', 4); el(c, x + 36, y + 56, 22, 22, '#5a3fb0'); el(c, x + 36, y + 128, 30, 30, '#5a3fb0'); el(c, x + 36, y + 128, 14, 14, '#120c30'); el(c, x + 36, y + 56, 9, 9, '#120c30'); });
};
const sofa = (c: C) => { P(c, 'M-40 1080V760Q-40 700 30 700H190Q260 700 260 770V860Q270 930 420 930H1500Q1650 930 1660 860V770Q1660 700 1730 700H1890Q1960 700 1960 760V1080Z', '#b01f74'); P(c, 'M-40 1080V880Q60 850 130 880Q190 900 200 960Q210 1010 300 1010H1620Q1710 1010 1720 960Q1730 900 1790 880Q1860 850 1960 880V1080Z', '#e0348f'); for (let i = 0; i < 8; i++) { rr(c, 280 + i * 172, 1000, 164, 120, 26, '#f04fa4'); rr(c, 292 + i * 172, 1008, 140, 16, 8, '#ff86c4'); } for (let i = 0; i < 13; i++) el(c, 320 + i * 107, 966, 7, 7, '#8a1258'); [[150, 850, 0.2, '#3fd8ff'], [1780, 850, -0.25, '#ffd23f']].forEach(([x, y, a, f]) => at(c, x as number, y as number, a as number, 1, () => { rr(c, -70, -70, 140, 140, 30, f as string); rr(c, -56, -56, 112, 112, 22, null, '#ffffff66', 5); })); };
const draw = (c: C, t: number) => {
  const LC = ['#ff6fc0', '#ffd23f', '#6fe8ff', '#b48aff']; for (let i = 0; i < 64; i++) { const r = mulberry32(i + 2), a = r() * TAU + TAU * t, rr0 = 130 + r() * 900, x = 960 + Math.cos(a) * rr0 * 1.15, y = 330 + Math.sin(a) * rr0 * 0.72; if (y > 1000 || y < -20) continue; const s = 9 + r() * 16, k = 0.55 + 0.35 * wave(t, 4, r()); if (x > 540 && x < 1380 && y > 180 && y < 640) continue; star(c, x, y, s, s * 0.45, 5, a * 2, al(LC[i % 4], k)); gl(c, x, y, s * 3, LC[i % 4], k * 0.35); }
  c.save(); c.beginPath(); c.roundRect(560, 200, 800, 420, 22); c.clip(); c.fillStyle = lg(c, 560, 200, 1360, 620, mix('#3a1f9c', '#9c1f7a', 0.5 + 0.5 * wave(t, 1)), mix('#1f6fb8', '#4a1f9c', 0.5 + 0.5 * wave(t, 1))); c.fillRect(560, 200, 800, 420); for (let j = 0; j < 3; j++) { const p: number[][] = []; for (let i = 0; i <= 60; i++) { const u = i / 60; p.push([550 + u * 820, 520 + j * 18 + Math.sin(u * 9 - TAU * 2 * t + j) * (26 + 12 * wave(t, 5, j * 0.3)) * Math.sin(PI * u)]); } cv(c, p, al(['#ffffff', '#ff8ad0', '#6fe8ff'][j], 0.85), 7 - j * 1.5); } const pr = fr(t * 2); rr(c, 660, 582, 600, 12, 6, '#ffffff33'); rr(c, 660, 582, 600 * pr, 12, 6, al('#ffd23f', 1 - ss(0.94, 1, pr))); el(c, 660 + 600 * pr, 588, 13, 13, al('#ffffff', 1 - ss(0.94, 1, pr))); c.restore(); gl(c, 960, 400, 720, '#8a4fff', 0.22 + 0.05 * wave(t, 5));
  ln(c, 960, 0, 960, 60, '#6a5ad0', 6); el(c, 960, 100, 46, 46, '#8a7af0'); for (let i = 0; i < 7; i++) for (let j = 0; j < 8; j++) { const la = -1.25 + i * 0.41, lo = fr(j / 8 + t * 2 / 8 * 4) * PI, x = Math.cos(la) * Math.cos(lo) * 44, y = Math.sin(la) * 44; rr(c, 960 + x - 5 * Math.sin(lo), 100 + y - 5, 10 * Math.sin(lo), 10, 1, (i + j + Math.floor(0)) % 3 ? '#c4baff' : '#ffffff'); }
  sofa(c); P(c, 'M640 1080L700 900H1220L1280 1080Z', '#2a1763'); rr(c, 660, 872, 600, 36, 18, '#5a3fc0'); rr(c, 680, 876, 560, 8, 4, '#9a86f0');
  [[790, '#ffb03f', 0], [1130, '#5fe0b0', 0.4]].forEach(([x, f, p]) => { const X = x as number; P(c, `M${X - 46} 770H${X + 46}L${X + 6} 830V862H${X + 32}V874H${X - 32}V862H${X - 6}V830Z`, '#ffffff33', '#ffffffaa', 4); const y = 786 + 2 * wave(t, 2, p as number); P(c, `M${X - 34} ${y}Q${X} ${y + 5 * wave(t, 2, p as number)} ${X + 34} ${y}L${X + 3} 826H${X - 3}Z`, f as string); ln(c, X + 10, 800, X + 40, 730, '#ff5fb0', 5); el(c, X - 40, 768, 13, 13, '#ff4f6a'); for (let i = 0; i < 4; i++) { const u = fr(t * 2 + i / 4); el(c, X - 10 + i * 7, 820 - u * 30, 3, 3, al('#ffffff', 1 - u)); } });
  at(c, 960, 836, -0.14 + 0.1 * wave(t, 2), 1, () => { P(c, 'M-14 -30L-22 60H22L14 -30Z', '#14102e'); rr(c, -26, -46, 52, 20, 9, '#ffd23f'); el(c, 0, -74, 36, 38, '#c4baff'); for (let i = -2; i < 3; i++) { ln(c, i * 13, -106 + Math.abs(i) * 6, i * 13, -44 - Math.abs(i) * 5, '#7a6ad0', 3); ln(c, -34, -74 + i * 13, 34, -74 + i * 13, '#7a6ad0', 3); } }); el(c, 960, 894, 60, 8, '#1a0f4066');
  for (let i = 0; i < 8; i++) { const u = fr(t + i / 8), x = 960 + Math.sin(i * 2.4) * 200 * u, y = 760 - u * 520, k = Math.sin(PI * u); if (y < 640 && y > 180) c.globalAlpha = k * 0.9; else c.globalAlpha = k; at(c, x, y, 0.2 * wave(t, 2, i * 0.3), 1, () => { el(c, 0, 0, 17, 12, LC[i % 4], null, 0, -0.4); ln(c, 14, -5, 14, -62, LC[i % 4], 5); P(c, 'M14 -62Q40 -50 34 -22', null, LC[i % 4], 5); }); c.globalAlpha = 1; } vg(c, 0.3, '#08041c');
};
export const C0648KaraokeLounge: React.FC = stage(bg, draw);
