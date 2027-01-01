import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pohon bunga telur kerajang emas berputar. */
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
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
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

const bg = (c: C) => { c.fillStyle = rg(c, 1260, 460, 1300, '#1f7a5c', '#0f4a38', '#062a20'); c.fillRect(0, 0, W, H); for (let i = 0; i < 20; i++) { const x = i * 104; c.fillStyle = lg(c, x, 0, x + 104, 0, '#00000030', '#ffffff10', '#00000030'); c.fillRect(x, 0, 104, 860); } bl(c, 10, (c) => { const r = mulberry32(5); for (let i = 0; i < 40; i++) el(c, r() * W, r() * 760, 9 + r() * 22, 9 + r() * 22, al('#ffd86a', 0.1 + r() * 0.2)); }); P(c, 'M0 850H1920V1080H0Z', lg(c, 0, 850, 0, H, '#e8c878', '#b8903f', '#8a6424')); for (let i = 0; i < 31; i++) { const x = i * 64; P(c, `M${x} 850q32 52 64 0Z`, '#fff0c0'); el(c, x + 32, 888, 5, 5, '#0f5a42'); } rr(c, 0, 838, W, 16, 0, '#fff0c0'); bl(c, 16, (c) => el(c, 1270, 868, 240, 22, '#3a240899')); };
const draw = (c: C, t: number) => {
  const X = 1260, G = (a: number) => lg(c, -a, 0, a, 0, '#8a5c14', '#ffe89a', '#d8a02e', '#fff6cc', '#a87420'); at(c, X, 0, 0, 1, () => { P(c, 'M-150 856C-140 810 -90 790 -80 760C-130 740 -150 700 -140 660H140C150 700 130 740 80 760C90 790 140 810 150 856Z', G(150)); el(c, 0, 660, 140, 26, '#6a4410'); el(c, 0, 654, 140, 26, G(140)); el(c, 0, 654, 118, 19, '#0f5a42'); for (let i = 0; i < 9; i++) { const a = fr(i / 9 + t / 9 * 1) * PI, x = -Math.cos(a) * 126; P(c, `M${x} 690q${12 * Math.sin(a)} 18 0 36q${-12 * Math.sin(a)} -18 0 -36Z`, '#0f6a4c'); } rr(c, -11, 150, 22, 510, 8, G(11)); });
  const IT: [number, number, number, number][] = []; [[600, 250, 9], [470, 220, 8], [350, 180, 7], [240, 130, 6], [150, 62, 4]].forEach(([y, R, n], L) => { for (let i = 0; i < n; i++) IT.push([y, R, i * TAU / n + L * 0.4, L * 10 + i]); }); const D = IT.map(([y, R, a, k]) => { const A = a + TAU * t; return {x: X + Math.sin(A) * R, z: Math.cos(A), y: y + Math.cos(A) * R * 0.17, y0: y, k, A}; }).sort((a, b) => a.z - b.z); let tr = false; D.forEach(({x, z, y, y0, k, A}) => { if (!tr && z > 0) { tr = true; rr(c, X - 9, 150, 18, 500, 8, '#d8a83a'); } const s = 0.84 + 0.2 * z, sh = 0.5 - 0.5 * z, dk = (q: string) => mix(q, '#04241a', sh * 0.6); P(c, `M${X} ${y0 + 74}Q${lp(X, x, 0.6)} ${y0 + 66} ${x} ${y + 26}`, null, dk('#d8a83a'), 7); at(c, x, y, 0.06 * wave(t, 2, k * 0.13), s, () => { for (let i = 0; i < 4; i++) at(c, 0, 18, -2.6 + i * 0.7 + (i > 1 ? 0.35 : 0), 1, () => { P(c, 'M0 0C18 -18 48 -16 70 0C48 14 18 14 0 0Z', dk(i % 2 ? '#1f9a6c' : '#2fb884')); ln(c, 6, 0, 60, 0, dk('#ffe89a'), 2.5); }); for (let i = 0; i < 8; i++) at(c, 0, -14, i * TAU / 8 + A * 0.5, 1, () => P(c, 'M0 0C-17 -18 -15 -42 0 -54C15 -42 17 -18 0 0Z', dk(i % 2 ? '#ffe28a' : '#f0bc42'), dk('#b47c1e'), 2)); el(c, 0, -14, 17, 17, dk('#fff6cc')); for (let i = 0; i < 6; i++) el(c, Math.cos(i * TAU / 6) * 9, -14 + Math.sin(i * TAU / 6) * 9, 3.4, 3.4, dk('#d8a02e')); ln(c, 0, 20, 0, 42, dk('#ffe89a'), 4); P(c, 'M-25 68C-30 46 -14 34 0 34C14 34 30 46 25 68C22 92 10 100 0 100C-10 100 -22 92 -25 68Z', rg(c, -9, 54, 54, dk('#ffffff'), dk(k % 3 ? '#fff0d4' : '#c8f0dc'), dk(k % 3 ? '#d8ac74' : '#4aa884'))); P(c, 'M-27 62Q0 76 27 62L26 74Q0 88 -26 74Z', dk('#e8b43a')); el(c, -9, 50, 5, 8, al('#ffffff', 0.85 - sh * 0.6)); }); const g = Math.max(0, Math.cos(A * 3 + k)) ** 14 * (z > 0 ? 1 : 0); if (g > 0.02) { gl(c, x + 8, y - 30, 70 * g, '#fff6cc', g); star(c, x + 8, y - 30, 34 * g, 4 * g, 4, 0, '#ffffff'); } });
  at(c, X, 92, 0.04 * wave(t, 2), 1, () => { gl(c, 0, 0, 150, '#ffe08a', 0.5 + 0.2 * wave(t, 2)); for (let i = 0; i < 10; i++) at(c, 0, 0, i * TAU / 10, 1, () => P(c, 'M0 0C-18 -22 -14 -58 0 -76C14 -58 18 -22 0 0Z', i % 2 ? '#fff0b0' : '#e8b43a', '#a87420', 2.5)); el(c, 0, 0, 22, 22, '#2fb884', '#fff6cc', 5); }); [[930, 838], [1610, 838], [1740, 846]].forEach(([x, y], i) => at(c, x, y, 0, 0.95, () => { el(c, 6, 4, 46, 9, '#4a300c66'); P(c, 'M-30 0L-40 -44H40L30 0Z', lg(c, -40, 0, 40, 0, '#a87420', '#fff0b0', '#c8942a')); P(c, 'M-34 -44C-40 -84 -18 -106 0 -106C18 -106 40 -84 34 -44Z', rg(c, -12, -82, 70, '#ffffff', i % 2 ? '#c8f0dc' : '#fff0d4', i % 2 ? '#4aa884' : '#d8ac74')); el(c, 0, -44, 41, 8, '#fff0b0'); })); for (let i = 0; i < 34; i++) { const r = mulberry32(i + 90), u = fr(t * (1 + i % 2) + r()), k = Math.sin(PI * u) * Math.abs(wave(t, 6, r())); gl(c, r() * W, 820 - u * 760, 9 + r() * 12, '#ffe08a', k); } vg(c, 0.5);
};
export const C0760BungaTelur: React.FC = stage(bg, draw);
