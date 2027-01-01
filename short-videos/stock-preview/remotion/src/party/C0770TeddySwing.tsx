import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Patung beruang berbulu atas buaian. */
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

const fur = (c: C, x: number, y: number, rx: number, ry: number, q: string, seed: number, L = 20, n = 1) => { const r = mulberry32(seed), N = Math.round((rx * ry) / 13 * n); el(c, x, y, rx, ry, mix(q, '#4a2410', 0.28)); for (let i = 0; i < N; i++) { const a = r() * TAU, d = Math.sqrt(r()), px = x + Math.cos(a) * rx * d, py = y + Math.sin(a) * ry * d, b = Math.atan2(Math.sin(a) * rx, Math.cos(a) * ry) + (r() - 0.5) * 1.1, l = cl(0.56 - Math.cos(a + 0.9) * 0 - (Math.cos(a) * 0.3 + Math.sin(a) * 0.5) * d + (r() - 0.5) * 0.3); ln(c, px, py, px + Math.cos(b) * L * d * 0.9 + 2, py + Math.sin(b) * L * d * 0.9 + 4, mix(mix(q, '#4a2410', 0.42), mix(q, '#fff0d8', 0.55), l), 2.6); } };
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#a8d8f0', '#d4eef8', '#f4f8ec'); c.fillRect(0, 0, W, H); bl(c, 26, (c) => { const r = mulberry32(3); el(c, 260, 180, 200, 200, '#fff8d4aa'); for (let i = 0; i < 22; i++) el(c, r() * W, 860 + r() * 200, 130, 90, mix('#a8d890', '#7cc078', r())); for (let i = 0; i < 14; i++) el(c, r() * W, r() * 800, 20 + r() * 40, 20 + r() * 40, '#ffffff55'); }); P(c, 'M1960 -20V150C1700 60 1480 120 1240 90C1060 70 900 110 740 76C900 60 1060 40 1240 30C1400 20 1500 -10 1560 -40Z', '#8a5a3c'); for (let i = 0; i < 12; i++) P(c, `M${900 + i * 90} ${62 + (i % 3) * 10}q50 -10 110 4`, null, '#5a3620aa', 5); };
const TD = (() => { let M: HTMLCanvasElement | null = null; return () => { if (M) return M; const [e, c] = mk(1100, 1300); M = e; c.scale(1.6, 1.6); c.translate(344, 430); c.lineCap = 'round'; const Q = '#b87a48', LQ = '#e8bc88'; [-1, 1].forEach((d) => { fur(c, d * 92, -262, 44, 44, Q, 3 + d); fur(c, d * 92, -256, 23, 23, LQ, 13 + d, 9); }); fur(c, 0, 20, 118, 132, Q, 21); fur(c, 0, 42, 70, 88, LQ, 22, 12); fur(c, 0, -176, 126, 112, Q, 23); fur(c, 0, -138, 54, 42, LQ, 24, 11); [-1, 1].forEach((d) => { fur(c, d * 116, 2, 36, 82, Q, 31 + d, 17); fur(c, d * 126, -70, 34, 42, Q, 35 + d, 15); }); [-1, 1].forEach((d) => { el(c, d * 46, -190, 14, 16, '#2a1408'); el(c, d * 46 - 5, -196, 5, 5, '#ffffff'); el(c, d * 78, -150, 19, 12, '#f08a7a55'); }); P(c, 'M-17 -158C-17 -170 17 -170 17 -158C14 -144 -14 -144 -17 -158Z', '#3a1c0c'); el(c, -5, -161, 5, 3, '#ffffff99'); P(c, 'M0 -148V-132Q-12 -116 -24 -126M0 -132Q12 -116 24 -126', null, '#3a1c0c', 4.5); [-1, 1].forEach((d) => { P(c, `M0 -74C${d * 20} -114 ${d * 92} -112 ${d * 84} -66C${d * 74} -34 ${d * 20} -44 0 -74Z`, lg(c, 0, -110, 0, -40, '#a8dcf8', '#5aa8dc')); P(c, `M${d * 18} -80Q${d * 50} -98 ${d * 68} -78`, null, '#ffffff99', 5); }); el(c, 0, -73, 16, 15, '#8accf0'); return M; }; })();
const LG = (() => { const M: HTMLCanvasElement[] = []; return (k: number) => { if (M[k]) return M[k]; const [m, c] = mk(420, 480); c.scale(1.6, 1.6); c.translate(130, 40); c.lineCap = 'round'; fur(c, 0, 66, 48, 80, '#b87a48', 50 + k); fur(c, 0, 160, 58, 54, '#b87a48', 60 + k); fur(c, 0, 166, 34, 33, '#e8bc88', 70 + k, 8); return (M[k] = m); }; })();
const draw = (c: C, t: number) => {
  const a = 0.26 * wave(t, 2), PX = 1270, PY = 60, L = 660; el(c, PX - Math.sin(a) * L, 1010, 210, 18, '#4a8a4a44'); at(c, PX, PY, a, 1, () => { [-1, 1].forEach((d) => { ln(c, d * 176, 0, d * 176, L + 10, '#a8804a', 13); for (let i = 0; i < 46; i++) ln(c, d * 176 - 6, i * 15, d * 176 + 6, i * 15 + 9, '#e8cc94', 4); }); rr(c, -220, L + 16, 440, 22, 8, '#7a4c28'); rr(c, -220, L, 440, 26, 8, lg(c, 0, L, 0, L + 26, '#d8a064', '#b87a44')); const im = TD(); at(c, 0, L - 126, -0.1 * wave(t, 2, -0.06), 1, () => c.drawImage(im, -344, -430, 1100 / 1.6, 1300 / 1.6)); [-1, 1].forEach((d, k) => at(c, d * 66, L - 14, -a * 0.5 + d * -0.1 + 0.2 * wave(t, 2, 0.2 + k * 0.06), 1, () => c.drawImage(LG(k), -130, -40, 420 / 1.6, 480 / 1.6))); });
  const lf = (x: number, y: number, r: number, s: number, q: string) => at(c, x, y, r, s, () => { P(c, 'M0 0C18 -30 62 -34 92 0C62 30 18 28 0 0Z', q); P(c, 'M6 0H82M30 0L44 -16M30 0L44 15M54 0L66 -12M54 0L66 11', null, '#ffffff44', 3); }); for (let i = 0; i < 90; i++) { const r = mulberry32(i + 5), x = 820 + r() * 1140, y = -10 + r() * 110 + (x > 1500 ? 30 : 0); lf(x, y, 0.3 + r() * 2.5 + 0.09 * wave(t, 2, r()), 0.8 + r() * 0.5, ['#6ab868', '#8ad07a', '#4a9c58', '#a8dc84'][i % 4]); } for (let i = 0; i < 14; i++) { const u = fr(t + i * 0.618), x = 500 + fr(i * 0.377) * 1300 - 260 * u + 60 * Math.sin(u * 9 + i), y = 60 + u * 1060; lf(x, y, i + 2 * Math.sin(u * 7 + i), 0.55 * Math.min(1, u * 12), ['#8ad07a', '#a8dc84', '#e8d46a'][i % 3]); } for (let i = 0; i < 20; i++) { const r = mulberry32(i + 200), u = fr(t + r()); gl(c, r() * W, r() * 900 - 90 * u, 12 + r() * 15, '#fffbe0', 0.5 * Math.sin(PI * u), false); }
};
export const C0770TeddySwing: React.FC = stage(bg, draw);
