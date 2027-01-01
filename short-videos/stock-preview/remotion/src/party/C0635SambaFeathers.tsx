import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Mahkota bulu samba: bulu beralun bergilir dengan kilauan sequin. */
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

const bg = (c: C) => { c.fillStyle = rg(c, 960, 760, 1200, '#4a1060', '#240838', '#0c0418'); c.fillRect(0, 0, W, H); bl(c, 30, (c) => { const r = mulberry32(5); for (let i = 0; i < 40; i++) el(c, r() * W, r() * 700, 20 + r() * 40, 20 + r() * 40, ['#ff3fa444', '#ffb52e44', '#2fe6c844'][i % 3]); }); };
const plume = (c: C, L: number, w: number, a: string, b: string, t: number, p: number) => { const sp = (u: number) => [Math.sin(u * 2.2 + p) * 10 + (18 * wave(t, 2, p) + 10 * wave(t, 3, p * 2)) * u * u * (L / 420), -u * L]; const n = 30; [-1, 1].forEach((s) => { const A: number[][] = []; for (let i = 0; i <= n; i++) { const u = i / n, q = sp(u); A.push([q[0] + s * w * Math.sin(PI * Math.min(1, u * 0.9 + 0.1)) ** 0.8 * (1 + 0.12 * (i % 2)), q[1] - 20 * (i % 2)]); } const M = Array.from({length: n + 1}, (_, i) => sp(1 - i / n)); pl(c, [...A, ...M], lg(c, 0, 0, 0, -L, b, a, mix(a, '#ffffff', 0.35))); for (let i = 3; i < n; i += 2) { const q = sp(i / n - 0.07), e = A[i]; ln(c, q[0], q[1], e[0], e[1], '#ffffff2a', 2); } }); cv(c, Array.from({length: 12}, (_, i) => sp(i / 11)), '#fff3d0cc', 3.5); const e = sp(1); gl(c, e[0], e[1], 46, a, 0.5); };
const draw = (c: C, t: number) => {
  const cx = 960, cy = 860; gl(c, cx, cy - 200, 760, '#ff3fa4', 0.22 + 0.05 * wave(t, 2));
  ([[13, 1.42, 740, 62, '#12b5b0', '#0a4a6a', 0], [12, 1.3, 590, 58, '#ff2f9a', '#7a0f5a', 0.3], [11, 1.16, 450, 50, '#ffb52e', '#b4501a', 0.6]] as [number, number, number, number, string, string, number][]).forEach(([n, sp, L, w, a, b, o]) => { const id = Array.from({length: n}, (_, i) => i).sort((p, q) => Math.abs(q - (n - 1) / 2) - Math.abs(p - (n - 1) / 2)); id.forEach((i) => { const k = (i / (n - 1)) * 2 - 1, an = k * sp + 0.05 * wave(t, 2, Math.abs(k) * 0.4 + o) * Math.sign(k || 1) + 0.025 * wave(t, 1, k * 0.5); at(c, cx + k * 70, cy - 40, an, 1, () => plume(c, L * (1 - 0.1 * Math.abs(k)), w, a, b, t, Math.abs(k) * 0.5 + o)); }); });
  const G = lg(c, cx - 250, 0, cx + 250, 0, '#8a4f10', '#ffe08a', '#d99a2b', '#fff3c0', '#d99a2b', '#ffe08a', '#8a4f10'); P(c, `M${cx - 250} ${cy + 60}C${cx - 230} ${cy - 60} ${cx - 150} ${cy - 100} ${cx - 110} ${cy - 50}C${cx - 80} ${cy - 150} ${cx - 30} ${cy - 190} ${cx} ${cy - 260}C${cx + 30} ${cy - 190} ${cx + 80} ${cy - 150} ${cx + 110} ${cy - 50}C${cx + 150} ${cy - 100} ${cx + 230} ${cy - 60} ${cx + 250} ${cy + 60}C${cx + 150} ${cy + 10} ${cx - 150} ${cy + 10} ${cx - 250} ${cy + 60}Z`, G, '#6a3a0a', 4);
  const gem = (x: number, y: number, r: number, a: string, p: number) => { el(c, x, y, r * 1.25, r * 1.25, '#fff0b8', '#8a4f10', 3); el(c, x, y, r, r, rg(c, x - r * 0.3, y - r * 0.3, r * 1.3, '#ffffff', a, mix(a, '#100018', 0.6))); star(c, x, y, r * 0.8, r * 0.5, 4, 0.4, '#ffffff22'); const k = pulse(t * 2, p, 0.08); gl(c, x, y, r * 3.4, '#ffffff', k * 0.9); ln(c, x - r * 2.4 * k, y, x + r * 2.4 * k, y, al('#ffffff', k), 3); ln(c, x, y - r * 2.4 * k, x, y + r * 2.4 * k, al('#ffffff', k), 3); };
  gem(cx, cy - 110, 44, '#ff2f6a', 0); [-1, 1].forEach((s) => { gem(cx + s * 78, cy - 34, 24, '#12b5b0', 0.2); gem(cx + s * 140, cy - 20, 20, '#a43fff', 0.4); gem(cx + s * 196, cy + 4, 16, '#ff8a1f', 0.6); }); gem(cx, cy - 26, 20, '#2f7bff', 0.8);
  for (let i = -9; i <= 9; i++) { const x = cx + i * 26, y = cy + 34 + Math.abs(i) ** 1.6 * 0.9, d = 60 + 22 * Math.cos(i * 0.6), s = 0.14 * wave(t, 3, i * 0.06); at(c, x, y, s, 1, () => { ln(c, 0, 0, 0, d, '#ffe9a8', 3); for (let j = 0; j < 4; j++) el(c, 0, 14 + j * d / 4, 5, 6, j % 2 ? '#ff6fb0' : '#ffe9a8'); el(c, 0, d + 8, 8, 12, i % 2 ? '#12d5cc' : '#ff3fa4'); }); }
  for (let i = 0; i < 120; i++) { const a = i * 2.39996, r = 120 + 690 * Math.sqrt(fr(i * 0.618)), x = cx + Math.cos(a) * r, y = cy - Math.abs(Math.sin(a)) * r, k = Math.pow(0.5 + 0.5 * wave(t, 3 + (i % 3), i * 0.37), 8); gl(c, x, y, 16 + (i % 3) * 8, '#fff3c0', k); } for (let i = 0; i < 60; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618), x = ((i * 331) % W) + 50 * wave(t, 1, i * 0.21); at(c, x, u * 1160 - 40, i + u * 9, [1, Math.cos(TAU * (3 * u + i * 0.3))], () => rr(c, -9, -6, 18, 12, 2, ['#ffd23a', '#ff3fa4', '#2fe6c8'][i % 3])); } vg(c, 0.45);
};
export const C0635SambaFeathers: React.FC = stage(bg, draw);
