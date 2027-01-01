import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kerusi santai atas bumbung menghadap bunga api jauh. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 760, '#141a4a', '#2a2a72', '#5a3a8a', '#b85a8a'); c.fillRect(0, 0, W, H); const r = mulberry32(6); for (let i = 0; i < 80; i++) el(c, r() * W, r() * 420, 1 + r() * 1.6, 1 + r() * 1.6, al('#ffffff', 0.3 + r() * 0.5)); for (let L = 0; L < 3; L++) for (let i = 0; i < 22; i++) { const w = 70 + r() * 50, h = [110, 190, 120][L] + r() * [150, 130, 90][L], x = i * 92 - 30 + r() * 20; rr(c, x, 800 - h, w, h + 20, 2, ['#4a3a86', '#2f2a68', '#1f1d50'][L]); if (r() > 0.6) ln(c, x + w / 2, 800 - h, x + w / 2, 760 - h, ['#4a3a86', '#2f2a68', '#1f1d50'][L], 5); for (let a = 0; a < 4; a++) for (let b = 0; b < 9; b++) if (b * 24 < h - 20 && r() > 0.55) rr(c, x + 9 + a * (w - 16) / 4, 812 - h + b * 24, 9, 12, 1, ['#8a6ab8', '#e8a86a', '#ffd27a'][L]); } rr(c, 0, 790, W, 300, 0, '#15133a'); rr(c, 0, 774, W, 22, 0, '#2a2660'); for (let i = 0; i < 24; i++) rr(c, i * 84 + 20, 796, 8, 70, 0, '#2a2660'); rr(c, 0, 866, W, 14, 0, '#2a2660'); for (let i = 0; i < 10; i++) ln(c, 0, 900 + i * 20, W, 900 + i * 20, '#1d1a4a', 4); };
const chair = (c: C, x: number, f: number, q: string) => at(c, x, 1010, 0, [f, 1], () => { ln(c, -150, 0, -110, -110, '#0a0924', 11); ln(c, 120, 0, 90, -70, '#0a0924', 11); ln(c, -60, 0, -90, -90, '#0a0924', 11); P(c, 'M-206 -270L-170 -286L-88 -112L150 -84L176 -96L180 -62L150 -52L-110 -82Z', q); P(c, 'M-198 -270L-172 -282L-92 -114L-112 -92Z', mix(q, '#ffffff', 0.25)); for (let i = 1; i < 5; i++) ln(c, lp(-196, -108, i / 5), lp(-262, -92, i / 5), lp(-170, -88, i / 5), lp(-280, -112, i / 5), mix(q, '#0a0924', 0.25), 4); ln(c, -130, -120, 30, -130, '#0a0924', 12); at(c, -176, -236, 0.96 + PI, 1, () => rr(c, -42, -16, 76, 26, 8, '#ffe9c8', '#0a092433', 3)); });
const draw = (c: C, t: number) => {
  c.save(); c.beginPath(); c.rect(0, 0, W, 640); c.clip(); const F: [number, number, number, number, string[]][] = [[960, 420, 210, 0, ['#ffd25a', '#fff0c0']], [520, 480, 150, 0.27, ['#ff7aa8', '#ffd0e0']], [1420, 460, 170, 0.5, ['#6fe0e8', '#e0ffff']], [1120, 560, 110, 0.72, ['#c89aff', '#f0e0ff']], [760, 570, 110, 0.85, ['#ffa05a', '#ffe0c0']]];
  F.forEach(([x, y, R, o, q], k) => { const u = fr(t * 2 - o) / 0.84; if (u > 1) return; const e = 1 - (1 - u) ** 3, fd = (1 - ss(0.5, 1, u)) * ss(0, 0.04, u); gl(c, x, y, R * 1.9, q[0], 0.45 * fd); for (let L = 1; L <= 3; L++) for (let i = 0; i < 6 + L * 6; i++) { const a = i * TAU / (6 + L * 6) + k, d = R * e * L / 3, s = (11 - L * 2) * (1 - u * 0.4); el(c, x + Math.cos(a) * d, y + Math.sin(a) * d + 40 * u * u, s, s, al(q[L % 2], fd)); } }); c.restore();
  const sag = (i: number, u: number) => { const x0 = -60 + i * 700, x1 = x0 + 700; return [lp(x0, x1, u), 130 + 130 * 4 * u * (1 - u) + 6 * wave(t, 2, i * 0.3 + u)]; }; for (let i = 0; i < 3; i++) { cv(c, Array.from({length: 21}, (_, j) => sag(i, j / 20)), '#0a0924', 5); for (let j = 1; j < 10; j++) { const [x, y] = sag(i, j / 10), k = 0.75 + 0.25 * wave(t, 3, i * 0.3 + j * 0.37); gl(c, x, y + 20, 64, '#ffb84a', 0.6 * k); rr(c, x - 6, y, 12, 12, 3, '#0a0924'); el(c, x, y + 24, 11, 14, mix('#c87a2a', '#fff0c0', k)); } } [640, 1340].forEach((x) => rr(c, x - 6, 120, 12, 690, 3, '#0a0924'));
  chair(c, 760, 1, '#e85a7a'); chair(c, 1180, -1, '#3fb0b8'); rr(c, 908, 920, 130, 12, 5, '#0a0924'); ln(c, 973, 930, 973, 1010, '#0a0924', 12); rr(c, 930, 1004, 86, 10, 5, '#0a0924'); [[940, '#ffb04a'], [1004, '#ff7aa8']].forEach(([x, q]) => { const X = x as number; P(c, `M${X - 17} 866H${X + 17}L${X + 12} 920H${X - 12}Z`, '#ffffff44'); P(c, `M${X - 15} 880H${X + 15}L${X + 11} 918H${X - 11}Z`, q as string); ln(c, X + 2, 905, X + 14, 846, '#ffffff', 4); }); [[150, 1], [1780, 1.2]].forEach(([x, s], k) => at(c, x, 1030, 0, s, () => { for (let i = 0; i < 9; i++) at(c, 0, -80, (i - 4) * 0.34 + 0.05 * wave(t, 2, i * 0.1 + k), 1, () => P(c, 'M0 0C-26 -70 -18 -160 0 -200C18 -160 26 -70 0 0Z', i % 2 ? '#1f6a5a' : '#2a8a6a')); P(c, 'M-52 -90H52L38 20H-38Z', '#c8603f'); rr(c, -58, -100, 116, 22, 5, '#e0784f'); }));
};
export const C0674RooftopChairs: React.FC = stage(bg, draw);
