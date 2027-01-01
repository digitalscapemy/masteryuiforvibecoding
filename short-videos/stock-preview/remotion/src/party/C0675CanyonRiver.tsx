import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Letupan di celah ngarai dengan pantulan sungai. */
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
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
/** Gumpalan organik tertutup licin. */
const blob = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3) => { const n = pts.length; c.beginPath(); for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; if (!i) { const o = pts[n - 1]; c.moveTo((o[0] + p[0]) / 2, (o[1] + p[1]) / 2); } c.quadraticCurveTo(p[0], p[1], m[0], m[1]); } c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
/** Pantulan air: salin jalur atas garis y0 ke bawah dengan riak. */
const refl = (c: C, y0: number, h: number, t: number, amp: number, o: number, st = 6, sq = 1) => { const src = c.canvas as HTMLCanvasElement; for (let y = 0; y < h; y += st) { const k = y / h, dx = Math.sin(y * 0.11 - TAU * 3 * t) * amp * (0.3 + k) + Math.sin(y * 0.041 + TAU * 2 * t) * amp * 0.8 * k, sy = y0 - (y * sq) - st; if (sy < 0) break; c.globalAlpha = o * (1 - k * 0.55); c.drawImage(src, 0, sy * 2, W * 2, st * 2, dx - 10, y0 + y, W + 20, st + 0.6); } c.globalAlpha = 1; };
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

const Y0 = 800; const wall = (s: number, seed: number, off: number) => { const r = mulberry32(seed), p: number[][] = []; for (let i = 0; i <= 16; i++) p.push([960 + s * (off + (r() - 0.5) * 70 + 120 * Math.sin(i * 0.5 + seed) - i * off * 0.03), -20 + i * (Y0 + 20) / 16]); return p; };
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, Y0, '#0c2a4a', '#155a72', '#4aa0a0'); c.fillRect(0, 0, W, Y0); const r = mulberry32(2); for (let i = 0; i < 60; i++) el(c, 600 + r() * 720, r() * 420, 1.4 + r() * 1.6, 1.4 + r() * 1.6, '#f4f0dcbb'); ([[1, 5, 250, '#7a3a44', '#9a4a4a'], [-1, 8, 260, '#7a3a44', '#9a4a4a'], [-1, 3, 420, '#a8492f', '#d0683a'], [1, 11, 440, '#a8492f', '#d0683a'], [-1, 14, 680, '#7a2c22', '#a8432a'], [1, 21, 700, '#7a2c22', '#a8432a']] as [number, number, number, string, string][]).forEach(([s, sd1, off, a, b]) => { const p = wall(s, sd1, off), ed = s > 0 ? W + 40 : -40; const d = `M${ed} -20L${p.map((q) => q.join(' ')).join('L')}L${ed} ${Y0}Z`; P(c, d, a); c.save(); c.clip(new Path2D(d)); for (let i = 0; i < 46; i++) { const y = i * 19 + r() * 12; c.globalAlpha = 0.5; P(c, `M${ed} ${y}Q${960 + s * (off + 200)} ${y + 26 * Math.sin(i)} ${960 + s * (off - 130)} ${y + 20 * Math.sin(i * 1.7)}`, null, r() > 0.5 ? b : mix(a, '#2a1020', 0.35), 5 + r() * 12); } c.globalAlpha = 1; cv(c, p.map((q) => [q[0] + s * 10, q[1]]), mix(b, '#ffd0a0', 0.3), 16); cv(c, p.map((q) => [q[0] + s * 46, q[1]]), mix(b, '#ffd0a0', 0.12), 22); c.restore(); }); nz(c, 0.14, 4, 3); };
const draw = (c: C, t: number) => {
  let gw = 0; const F: [number, number, number, number, string[]][] = [[960, 300, 230, 0, ['#ffd27a', '#fff2cc', '#ff9a4a']], [880, 470, 150, 0.35, ['#7ae8e0', '#e4fffa', '#3fb0c0']], [1060, 420, 160, 0.62, ['#ff8aa0', '#ffe0e0', '#e85a7a']]]; F.forEach(([x, y, R, o, q], k) => { const u = fr(t * 2 - o) / 0.9; if (u > 1) return; const e = 1 - (1 - u) ** 3, fd = (1 - ss(0.5, 1, u)) * ss(0, 0.05, u); gw += fd; gl(c, x, y, R * 2.4, q[0], fd * 0.4); gl(c, 430, y + 60, 420, q[0], fd * 0.3); gl(c, 1490, y + 60, 420, q[0], fd * 0.3); for (let L = 0; L < 4; L++) { const n = 8 + L * 6; for (let i = 0; i < n; i++) { const r = mulberry32(i + L * 50 + k), a = i * TAU / n + L * 0.3, d = R * e * (0.2 + 0.27 * L), l = (30 - L * 3) * (1 - 0.5 * u); at(c, x + Math.cos(a) * d, y + Math.sin(a) * d + 50 * u * u, a + (r() - 0.5) * 0.25, 1, () => P(c, `M${-l} 0Q0 ${-6 - r() * 5} ${l} 1Q0 ${7 + r() * 4} ${-l} 0Z`, al(q[(i + L) % 3], fd))); } } });
  c.fillStyle = '#124a60'; c.fillRect(0, Y0, W, H - Y0); refl(c, Y0, 280, t, 12, 0.8, 6, 2); c.fillStyle = lg(c, 0, Y0, 0, H, '#124a6033', '#0a2a40aa'); c.fillRect(0, Y0, W, 280); for (let i = 0; i < 60; i++) { const r = mulberry32(i + 9), y = Y0 + 10 + r() * 260, u = fr(r() + t * 1), x = 300 + u * 1320, w = 50 + r() * 120; P(c, `M${x} ${y}q${w / 2} ${7 * wave(t, 2, r())} ${w} 0`, null, al(i % 3 ? '#a8e8e0' : '#ffd8a0', Math.sin(PI * u) * (0.25 + 0.2 * gw)), 4); } blob(c, [[-40, 1090], [-40, 980], [160, 940], [330, 1000], [420, 1090]], '#4a1c1c'); blob(c, [[1960, 1090], [1960, 960], [1780, 950], [1620, 1010], [1520, 1090]], '#4a1c1c');
};
export const C0675CanyonRiver: React.FC = stage(bg, draw);
