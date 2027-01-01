import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Belon air pecah bergilir di hadapan pagar putih. */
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
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#f6fafc', '#e6eef4'); c.fillRect(0, 0, W, H); const r = mulberry32(3); for (let i = 0; i < 13; i++) { const x = i * 150; rr(c, x + 2, -10, 146, 1000, 3, lg(c, x, 0, x + 150, 0, '#ffffff', '#f2f6f9', '#dde6ee')); for (let k = 0; k < 12; k++) P(c, `M${x + 10 + r() * 126} -10q${r() * 12 - 6} 500 0 1000`, null, '#b8c8d433', 2 + r() * 3); [180, 800].forEach((y) => { el(c, x + 30, y, 5, 5, '#a8b8c4'); el(c, x + 118, y, 5, 5, '#a8b8c4'); }); } c.fillStyle = '#00000000'; c.fillStyle = lg(c, 0, 950, 0, H, '#8ac860', '#5fa848'); c.fillRect(0, 965, W, 120); for (let i = 0; i < 400; i++) { const x = r() * W, y = 965 + r() * 110; ln(c, x, y, x + r() * 10 - 5, y - 24, r() > 0.5 ? '#9ad870' : '#4a9438', 4); } bl(c, 20, (c) => { for (let i = 0; i < 24; i++) el(c, r() * W, r() * 700, 50 + r() * 60, 22 + r() * 24, '#8aa8a822', null, 0, r() * 2); }); };
const draw = (c: C, t: number) => {
  const B: [number, number, number, string, string][] = [[330, 560, 0, '#ff4f7a', '#ffb0c4'], [960, 480, 0.34, '#ffb01f', '#ffe6a0'], [1590, 560, 0.67, '#2f9af0', '#b0e0ff'], [640, 620, 0.5, '#3fc87a', '#c0f4d0'], [1280, 620, 0.17, '#9a5af0', '#dcc8ff']];
  B.forEach(([x, y, o, q, l], k) => { const u = fr(t + 0.5 - o), pop = 0.3; if (u < pop) { const v = u / pop, yy = lp(-180, y, 1 - (1 - v) ** 1.5 * 1.0), w = 1 + 0.09 * Math.sin(v * 22) * (0.4 + v), s = 118; sd(c, x + 46, yy + 34, 120, 130, 0.16, '#4a6a7a'); at(c, x, yy, 0.12 * Math.sin(v * 9 + k), [w, 2 - w], () => { P(c, `M0 ${-s * 1.16}C${s * 0.5} ${-s * 1.0} ${s} ${-s * 0.3} ${s} ${s * 0.2}C${s} ${s * 0.8} ${s * 0.5} ${s} 0 ${s}S${-s} ${s * 0.8} ${-s} ${s * 0.2}C${-s} ${-s * 0.3} ${-s * 0.5} ${-s * 1.0} 0 ${-s * 1.16}Z`, rg(c, -s * 0.3, -s * 0.3, s * 1.6, l, q, mix(q, '#1a1040', 0.35))); el(c, 0, s * 0.3, s * 0.72, s * 0.5, '#ffffff1c'); el(c, -s * 0.42, -s * 0.34, s * 0.16, s * 0.3, '#ffffffcc', null, 0, 0.5); P(c, `M-10 ${-s * 1.15}L-16 ${-s * 1.34}H16L10 ${-s * 1.15}Z`, mix(q, '#1a1040', 0.2)); el(c, 0, -s * 1.16, 15, 8, mix(q, '#1a1040', 0.3)); }); return; } const w = (u - pop) / 0.42; if (w > 1) return; const e = 1 - (1 - w) ** 2.6, fd = 1 - ss(0.6, 1, w);
    for (let i = 0; i < 9; i++) { const r = mulberry32(i + k * 20), a = i * TAU / 9 + r(), d = 60 + 420 * e * (0.5 + r() * 0.6); at(c, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.8 + 560 * w * w, a + w * 6, fd, () => P(c, 'M-26 -8C-8 -24 18 -18 30 0C14 12 -12 16 -26 -8Z', q)); } c.globalAlpha = fd; const n = 44, pts: number[][] = []; for (let i = 0; i < n; i++) { const r = mulberry32(i * 3 + k), a = i * TAU / n, sp = i % 2 ? 1.0 + 0.9 * r() * e : 0.72; const d = (118 + 210 * e) * sp; pts.push([x + Math.cos(a) * d, y + Math.sin(a) * d * 0.86 + 330 * w * w + 50 * e]); } blob(c, pts, rg(c, x, y + 330 * w * w, 420, al('#e8f8ff', 0.55 * (1 - w)), al('#a8dcf4', 0.7 * (1 - w * 0.7)), al('#5fb8e4', 0.85))); blob(c, pts, null, '#ffffffcc', 4); if (w < 0.6) { const in2 = pts.map(([a, b]) => [lp(x, a, 0.2 + 0.68 * e), lp(y + 330 * w * w + 50 * e, b, 0.2 + 0.68 * e)]); blob(c, in2, al('#ffffff', 0.34 * (1 - w))); } for (let i = 0; i < 64; i++) { const r = mulberry32(i + k * 90 + 5), a = r() * TAU, v = 260 + r() * 520, X = x + Math.cos(a) * v * e, Y = y + Math.sin(a) * v * e * 0.84 + 620 * w * w, s = (4 + r() * 13) * (1 - w * 0.4); if (Y > 1010) continue; el(c, X, Y, s, s * (1 + w * 0.5), rg(c, X - s * 0.3, Y - s * 0.3, s * 1.3, '#ffffff', '#a8dcf4', '#4fa8dc')); el(c, X - s * 0.3, Y - s * 0.4, s * 0.25, s * 0.25, '#ffffff'); } c.globalAlpha = 1; if (w < 0.2) gl(c, x, y, 300, '#ffffff', (1 - w / 0.2) * 0.8, false); });
  for (let i = 0; i < 26; i++) { const r = mulberry32(i + 400), x = r() * W, v = fr(t * 2 + r()), y = 120 + r() * 560 + v * 170, o = Math.sin(PI * v) * 0.6; el(c, x, y, 4, 9, al('#8accec', o)); ln(c, x, y - 60 * v, x, y - 6, al('#b0dcf0', o * 0.6), 3); }
};
export const C0712WaterBalloons: React.FC = stage(bg, draw);
