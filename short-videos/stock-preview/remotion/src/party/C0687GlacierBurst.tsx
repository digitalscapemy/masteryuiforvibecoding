import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bunga api atas glasier berlian dalam fjord. */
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

const Y0 = 760;
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, Y0, '#7a8fd0', '#b0a8e0', '#f4c0d8', '#ffe0e0'); c.fillRect(0, 0, W, Y0); c.fillStyle = lg(c, 0, Y0, 0, H, '#8fc4e0', '#4a8ab8'); c.fillRect(0, Y0, W, H); const r = mulberry32(11); const berg = (x: number, w: number, h: number, d: number) => { const n = 7, top: number[][] = []; for (let i = 0; i <= n; i++) top.push([x + (i / n) * w, Y0 - h * (0.45 + 0.55 * Math.sin(PI * (0.14 + 0.72 * i / n))) * (0.72 + r() * 0.42) * (i % n ? 1 : 0.28)]); const mid: number[][] = []; for (let i = 0; i <= n; i++) mid.push([x + (i / n) * w + (r() - 0.5) * 34, Y0 - h * (0.3 + r() * 0.16)]); const bot: number[][] = []; for (let i = 0; i <= n; i++) bot.push([x + (i / n) * w, Y0 + 3]); const col = () => mix(d ? '#a8c8ec' : '#d8ecfa', d ? '#7fa4d8' : '#8fbce4', r()); for (let i = 0; i < n; i++) { const A = col(), B = col(), D = mix('#ffffff', '#e8f4fc', r()), E = col(); pl(c, [top[i], top[i + 1], mid[i]], D, D, 1); pl(c, [top[i + 1], mid[i + 1], mid[i]], A, A, 1); pl(c, [mid[i], mid[i + 1], bot[i]], B, B, 1); pl(c, [mid[i + 1], bot[i + 1], bot[i]], E, E, 1); } }; berg(-80, 760, 380, 1); berg(1240, 800, 430, 1); berg(560, 520, 210, 1); berg(960, 420, 160, 1); berg(-60, 480, 280, 0); berg(1460, 560, 300, 0); };
const draw = (c: C, t: number) => {
  const F: [number, number, number, number, string, string][] = [[960, 330, 240, 0, '#ff5a9a', '#ffffff'], [560, 260, 180, 0.3, '#ffffff', '#ff9ac0'], [1380, 240, 200, 0.55, '#8a5af0', '#ffd0e8'], [760, 480, 130, 0.78, '#ff7ab0', '#fff0c0']];
  F.forEach(([x, y, R, o, a, b], k) => { const u = fr(t * 2 - o) / 0.86; if (u > 1) return; const e = 1 - (1 - u) ** 3, fd = (1 - ss(0.5, 1, u)) * ss(0, 0.04, u); gl(c, x, y, R * 1.7, a, 0.35 * fd, false); gl(c, x < 960 ? 300 : 1640, 560, 420, a, 0.22 * fd, false); for (let L = 0; L < 3; L++) { const n = 9 + L * 5; for (let i = 0; i < n; i++) { const an = i * TAU / n + L * 0.3 + k, d = R * e * (0.34 + 0.33 * L), s = (20 - L * 3) * (1 - 0.5 * u), X = x + Math.cos(an) * d, Y = y + Math.sin(an) * d + 44 * u * u; c.globalAlpha = fd; at(c, X, Y, an, 1, () => { pl(c, [[s * 1.9, 0], [0, -s * 0.7], [-s * 1.3, 0]], (L + i) % 2 ? a : b); pl(c, [[s * 1.9, 0], [0, s * 0.7], [-s * 1.3, 0]], mix((L + i) % 2 ? a : b, '#5a4aa0', 0.22)); }); c.globalAlpha = 1; } } });
  refl(c, Y0, 320, t, 7, 0.75, 6, 1.6); c.fillStyle = lg(c, 0, Y0, 0, H, '#8fc4e033', '#4a8ab899'); c.fillRect(0, Y0, W, 320); [[420, 850, 90], [820, 930, 130], [1300, 880, 110], [1640, 970, 160], [180, 1000, 140]].forEach(([x, y, w], i) => { const b = 5 * wave(t, 2, i * 0.2), X = x + 20 * wave(t, 1, i * 0.3); pl(c, [[X - w, y + b], [X - w * 0.4, y - w * 0.34 + b], [X + w * 0.2, y - w * 0.2 + b], [X, y + w * 0.1 + b]], '#ffffff'); pl(c, [[X + w * 0.2, y - w * 0.2 + b], [X + w, y + b], [X, y + w * 0.1 + b]], '#c8e0f4'); pl(c, [[X - w, y + b], [X, y + w * 0.1 + b], [X + w, y + b], [X + w * 0.5, y + w * 0.24 + b], [X - w * 0.6, y + w * 0.22 + b]], '#6aa8d088'); }); for (let i = 0; i < 60; i++) { const u = fr(t + i * 0.618); el(c, fr(i * 0.377) * W + 40 * wave(t, 1, i * 0.1), u * 1100 - 10, 2 + (i % 4), 2 + (i % 4), '#ffffffcc'); }
};
export const C0687GlacierBurst: React.FC = stage(bg, draw);
