import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tamborin bergoyang dengan reben beralun di padang bunga cat air. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
/** Gumpalan organik tertutup licin. */
const blob = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3) => { const n = pts.length; c.beginPath(); for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; if (!i) { const o = pts[n - 1]; c.moveTo((o[0] + p[0]) / 2, (o[1] + p[1]) / 2); } c.quadraticCurveTo(p[0], p[1], m[0], m[1]); } c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

const wash = (c: C, x: number, y: number, r: number, col: string, seed: number, o = 0.12) => { for (let k = 0; k < 5; k++) { const q = mulberry32(seed * 9 + k); blob(c, Array.from({length: 11}, (_, i) => { const a = (i / 11) * TAU, R = r * (0.72 + q() * 0.45); return [x + Math.cos(a) * R, y + Math.sin(a) * R * 0.8]; }), al(col, o)); } };
const bg = (c: C) => { c.fillStyle = '#fbf8ef'; c.fillRect(0, 0, W, H); wash(c, 500, 300, 420, '#bfe0dc', 1); wash(c, 1400, 260, 360, '#d7e9e4', 2); wash(c, 900, 900, 500, '#c9dcae', 3); wash(c, 300, 960, 420, '#a9c98e', 4); wash(c, 1600, 980, 440, '#b9d29c', 5); wash(c, 1350, 560, 300, '#fbe3d2', 6); nz(c, 0.1, 4, 3); };
const RB = ['#f0785f', '#f4a98a', '#7fa886', '#f2c66d', '#e88fa0', '#9cc3b2'];
const draw = (c: C, t: number) => {
  const r = mulberry32(12); for (let i = 0; i < 64; i++) { const x = r() * W, d = r(), y = 1100, h = 130 + d * 190, s = (wave(t, 1, -x / 1900) + 0.4 * wave(t, 3, x / 900)) * 24, col = ['#8fb27a', '#a8c58d', '#759c6c'][i % 3]; c.globalAlpha = 0.75; P(c, `M${x} ${y}Q${x + s * 0.3} ${y - h * 0.6} ${x + s} ${y - h}`, null, col, 5); if (i % 3 === 0) { const q = RB[i % 6]; for (let k = 0; k < 6; k++) { const a = k * TAU / 6 + i; el(c, x + s + Math.cos(a) * 15, y - h + Math.sin(a) * 13, 14, 9, al(q, 0.55), null, 0, a); } el(c, x + s, y - h, 7, 7, '#e9b04c'); } else if (i % 3 === 1) for (let k = 0; k < 5; k++) el(c, x + s * (1 - k * 0.12) + (k % 2 ? 9 : -9), y - h + k * 17, 12, 6, al(col, 0.8), null, 0, k % 2 ? -0.6 : 0.6); } c.globalAlpha = 1;
  const sw = 0.2 * wave(t, 4) + 0.05 * wave(t, 8), cx = 620 + 24 * wave(t, 2), cy = 440 + 14 * wave(t, 4, 0.1);
  for (let i = 0; i < 6; i++) { const a = PI * 0.3 + i * 0.16 + sw, x0 = cx + Math.cos(a) * 300, y0 = cy + Math.sin(a) * 290, p: number[][] = []; for (let k = 0; k <= 26; k++) { const u = k / 26; p.push([x0 + u * (260 + i * 90) + Math.sin(u * 7 - TAU * 3 * t + i * 0.8) * 50 * u - sw * 200 * u, y0 + u * (330 - i * 46) + Math.cos(u * 6 - TAU * 3 * t + i) * 34 * u]); } cv(c, p, al(RB[i], 0.5), 30); cv(c, p.map(([x, y]) => [x + 3, y + 4]), al(RB[i], 0.55), 17); cv(c, p.map(([x, y]) => [x - 6, y - 7]), '#ffffff77', 4); }
  at(c, cx, cy, sw, 1, () => { el(c, 0, 0, 300, 290, '#f6ead2'); for (let k = 0; k < 3; k++) el(c, 30 * k - 30, 20 * k - 10, 270 - k * 40, 250 - k * 40, '#eed6ae30'); el(c, 0, 0, 300, 290, null, '#c98d55', 42); el(c, -4, -4, 308, 298, null, '#e3b27a', 12); el(c, 6, 6, 284, 274, null, '#9a643a66', 6);
    for (let k = 0; k < 8; k++) at(c, 0, 0, k * PI / 4, 1, () => P(c, 'M0 -60C-26 -90 -22 -130 0 -150C22 -130 26 -90 0 -60Z', al(k % 2 ? '#f0785f' : '#7fa886', 0.55))); el(c, 0, 0, 36, 36, '#f2c66dcc'); for (let k = 0; k < 16; k++) { const a = k * TAU / 16; el(c, Math.cos(a) * 200, Math.sin(a) * 192, 9, 9, '#e88fa0aa'); }
    for (let k = 0; k < 10; k++) { const a = k * TAU / 10 + 0.3, j = 7 * wave(t, 20, k * 0.37) * Math.abs(wave(t, 2, 0.125)); at(c, Math.cos(a) * 302, Math.sin(a) * 292, a + PI / 2, 1, () => { rr(c, -44, -20, 88, 40, 12, '#8a5630'); el(c, 0, -8 - j, 36, 11, '#f3d27a', '#b88a35', 3); el(c, 0, 8 + j, 36, 11, '#e6bb56', '#b88a35', 3); el(c, 0, 0, 5, 14, '#fff3c8'); }); } });
  for (let i = 0; i < 16; i++) { const u = fr(t + i * 0.618), x = 300 + ((i * 313) % 1500) + 60 * wave(t, 1, i * 0.21), y = -40 + u * 1160; c.globalAlpha = Math.sin(PI * u) * 0.7; el(c, x, y, 15, 8, RB[i % 6], null, 0, i + TAU * u); } c.globalAlpha = 1;
};
export const C0615TambourineRibbon: React.FC = stage(bg, draw);
