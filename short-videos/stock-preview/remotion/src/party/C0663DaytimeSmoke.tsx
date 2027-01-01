import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Bunga api asap berwarna di langit siang. */
type C = CanvasRenderingContext2D;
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#3fa0e8', '#7cc4f4', '#d4eefb'); c.fillRect(0, 0, W, H); bl(c, 18, (c) => { const r = mulberry32(6); [[260, 930], [820, 1010], [1400, 960], [1840, 880]].forEach(([x, y]) => { for (let i = 0; i < 14; i++) el(c, x + (r() - 0.5) * 420, y + (r() - 0.5) * 80, 60 + r() * 90, 34 + r() * 46, '#ffffffbb'); }); }); gl(c, 1700, 120, 500, '#fffbe0', 0.7); };
let TX: HTMLCanvasElement[] | null = null; const CO = ['#ff3f7a', '#ffb01f', '#8a4fff', '#1fc47a', '#ff6a2a', '#1f7fff'];
const puff = (q: string, s: number) => { const [e, g] = mk(256, 256), r = mulberry32(s); for (let i = 0; i < 46; i++) { const a = r() * TAU, d = Math.sqrt(r()) * 78, x = 128 + Math.cos(a) * d, y = 128 + Math.sin(a) * d, R = 20 + r() * 26, l = cl(0.5 - (y - 128) / 190 - (x - 128) / 340 + (r() - 0.5) * 0.3); g.fillStyle = rg(g, x, y, R, mix(mix2(q, -1), mix2(q, 1), l, 0.55), mix(mix2(q, -1), mix2(q, 1), l, 0.25), mix(mix2(q, -1), mix2(q, 1), l, 0)); g.fillRect(x - R, y - R, R * 2, R * 2); } return e; };
const mix2 = (q: string, s: number) => '#' + rgb(q).map((v) => Math.round(s > 0 ? v + (255 - v) * 0.62 : v * 0.72).toString(16).padStart(2, '0')).join('');
const draw = (c: C, t: number) => {
  TX = TX ?? CO.flatMap((q, i) => [puff(q, i + 1), puff(q, i + 21)]); const S: [number, number, number, number, number][] = [[420, 330, 250, 0, 0], [1060, 260, 290, 0.17, 1], [1560, 400, 240, 0.34, 2], [740, 520, 200, 0.5, 3], [1330, 590, 190, 0.67, 4], [240, 560, 180, 0.83, 5]];
  S.map((s, i) => [s, fr(t - s[3]), i] as [typeof s, number, number]).sort((a, b) => b[1] - a[1]).forEach(([[x, y, R, , q], u, k]) => { const up = 0.1; if (u < up) { const v = u / up, yy = lp(1100, y, 1 - (1 - v) ** 2); for (let j = 0; j < 12; j++) { c.globalAlpha = (1 - j / 12) * 0.85 * (1 - ss(0.9, 1, v) * 0.5); const s = 26 + j * 5; c.drawImage(TX![q * 2], x - s, yy + j * 24 - s, s * 2, s * 2); } c.globalAlpha = 1; return; } const w = (u - up) / 0.86; if (w > 1) return; const e = 1 - Math.exp(-5 * w), fd = (1 - ss(0.45, 1, w)) * ss(0, 0.03, w), n = 30; for (let i = 0; i < n; i++) { const r = mulberry32(i + k * 60), z = 1 - 2 * (i + 0.5) / n, a = i * 2.39996, qd = Math.sqrt(1 - z * z); for (let j = 3; j >= 0; j--) { const d = R * (0.45 + 0.55 * r()) * e * (1 - j * 0.17), X = x + Math.cos(a) * qd * d + 70 * w * w + 12 * Math.sin(w * 5 + i), Y = y + z * d + 50 * w * w, s = (34 + r() * 26) * (0.5 + 1.25 * e) * (1 - j * 0.16) * (1 + w * 0.6); c.globalAlpha = fd * (0.62 - j * 0.1); at(c, X, Y, a + w * 0.8, 1, () => c.drawImage(TX![((q + (i % 3 === 0 ? 1 : 0)) % 6) * 2 + (i % 2)], -s, -s, s * 2, s * 2)); } } c.globalAlpha = 1; });
};
export const C0663DaytimeSmoke: React.FC = stage(bg, draw);
