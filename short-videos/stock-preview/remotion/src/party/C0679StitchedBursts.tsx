import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jahitan bunga api memanjang satu demi satu atas denim. */
type C = CanvasRenderingContext2D;
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#3f6596', '#2f5080', '#263f6a'); c.fillRect(0, 0, W, H); const [e, g] = mk(24, 24); g.fillStyle = '#00000000'; for (let i = -2; i < 6; i++) { g.strokeStyle = i % 2 ? '#ffffff30' : '#10204a40'; g.lineWidth = 3; g.beginPath(); g.moveTo(i * 6, 24); g.lineTo(i * 6 + 24, 0); g.stroke(); } c.save(); c.scale(0.5, 0.5); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(0, 0, W * 2, H * 2); c.restore(); nz(c, 0.18, 3, 3); bl(c, 50, (c) => { for (let i = 0; i < 6; i++) P(c, `M${i * 380} -50Q${i * 380 + 140} 500 ${i * 340 - 60} 1130`, null, i % 2 ? '#ffffff12' : '#0000002a', 70); }); [[1700, 6], [1726, 6]].forEach(([x]) => { c.save(); c.setLineDash([26, 13]); ln(c, x + 2, -10, x + 2, H, '#00000055', 7); ln(c, x, -10, x, H, '#e8a04a', 6); c.restore(); }); ln(c, 1760, 0, 1760, H, '#1a2c4c', 9); };
const stc = (c: C, x0: number, y0: number, x1: number, y1: number, q: string, w: number) => { ln(c, x0 + 3, y0 + 5, x1 + 3, y1 + 5, '#0a163288', w); ln(c, x0, y0, x1, y1, mix(q, '#000000', 0.25), w); ln(c, x0, y0, x1, y1, q, w * 0.74); const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L; for (let i = 0; i < L / 6; i++) { const u = (i * 6) / L; ln(c, x0 + dx * u + nx * w * 0.3, y0 + dy * u + ny * w * 0.3, x0 + dx * Math.min(1, u + 5 / L) - nx * w * 0.3, y0 + dy * Math.min(1, u + 5 / L) - ny * w * 0.3, '#ffffff40', 1.5); } };
const draw = (c: C, t: number) => {
  const g = (0.5 - 0.5 * Math.cos(TAU * (t + 0.36))) * 1.12, B: [number, number, number, number, string[]][] = [[520, 430, 300, 0, ['#ffd84a', '#ff7a4a', '#fff4d8']], [1120, 300, 210, 0.16, ['#ff6fa0', '#ffc0d0', '#ffffff']], [1180, 790, 230, 0.3, ['#5fe0c0', '#c8fff0', '#ffd84a']], [250, 860, 150, 0.4, ['#ff8a4a', '#ffe08a', '#ffffff']]]; let hd: number[] | null = null; let best = 9;
  B.forEach(([x, y, R, o, q], k) => { const n = 20, tot = n * 3; for (let L = 0; L < 3; L++) for (let i = 0; i < n; i++) { const id = L * n + i, v = cl((g - o) / 0.62 * tot - id), a = i * TAU / n + L * 0.157 + k, r0 = R * (0.14 + L * 0.3), r1 = R * (0.36 + L * 0.3); if (v <= 0) { continue; } const X0 = x + Math.cos(a) * r0, Y0 = y + Math.sin(a) * r0, X1 = x + Math.cos(a) * lp(r0, r1, v), Y1 = y + Math.sin(a) * lp(r0, r1, v); stc(c, X0, Y0, X1, Y1, q[L], 11); if (v < 1) { if (v < best) { best = v; hd = [X1, Y1, a]; } } if (L === 2 && v >= 1) { const kx = x + Math.cos(a) * (r1 + 26), ky = y + Math.sin(a) * (r1 + 26); el(c, kx + 2, ky + 4, 11, 11, '#0a163288'); el(c, kx, ky, 10, 10, q[(i % 2) + 0], mix(q[0], '#000000', 0.3), 2); ln(c, kx - 5, ky, kx + 5, ky, '#ffffff66', 2); } } if (g > o) { el(c, x + 3, y + 5, 30, 30, '#0a163288'); for (let j = 0; j < 7; j++) { const yy = -21 + j * 7, w = Math.sqrt(Math.max(0, 27 * 27 - yy * yy)); stc(c, x - w, y + yy, x + w, y + yy, q[1], 8); } } });
  const h = (hd ?? [900, 560, 0]) as number[], nx = h[0] + 30 + 10 * wave(t, 20), ny = h[1] - 40 + 14 * wave(t, 20, 0.25); P(c, `M${h[0]} ${h[1]}Q${nx + 60} ${ny - 20} ${nx + 96} ${ny - 110}C${nx + 190} ${ny - 200} ${nx + 330} ${ny - 60} ${nx + 460} ${ny - 260 + 20 * wave(t, 2)}`, null, '#00000000'); void nx; void ny;
};
export const C0679StitchedBursts: React.FC = stage(bg, draw);
