import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kipas Sepanyol buka tutup dan kastanet mengetap, cetakan lino. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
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

const K = '#1c1012', R = '#c8202c', CR = '#f4e6cd';
const bg = (c: C) => { c.fillStyle = CR; c.fillRect(0, 0, W, H); const r = mulberry32(3); for (let i = 0; i < 320; i++) { const x = r() * W, y = r() * H, a = Math.atan2(y - 980, x - 640); c.globalAlpha = 0.1; ln(c, x, y, x + Math.cos(a) * (40 + r() * 90), y + Math.sin(a) * (40 + r() * 90), R, 2 + r() * 4); } c.globalAlpha = 1; rr(c, 30, 30, W - 60, H - 60, 0, null, K, 10); rr(c, 52, 52, W - 104, H - 104, 0, null, R, 5); nz(c, 0.16, 8, 3); };
const draw = (c: C, t: number) => {
  const o = ss(-0.75, 0.75, wave(t, 2, 0.1)), sp = lp(0.14, 1.02, o), n = 19, cx = 700, cy = 940, A = (i: number) => -PI / 2 + lp(-sp, sp, i / n) + 0.06 * wave(t, 1), pt = (a: number, r: number) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  for (let i = 0; i < n; i++) { const a = A(i), b = A(i + 1), m = (a + b) / 2, rr1 = 760; pl(c, [pt(a, 330), pt(m, 324), pt(m, rr1 + 10), pt(a, rr1 - 6)], i % 2 ? R : '#a81722', K, 3); pl(c, [pt(m, 324), pt(b, 330), pt(b, rr1 - 6), pt(m, rr1 + 10)], i % 2 ? '#dd3a3f' : R, K, 3); const s = Math.min(1, (b - a) / 0.1), q = pt(m, 690); el(c, q[0], q[1], 26 * s, 26, K, null, 0, m + PI / 2); el(c, q[0], q[1], 12 * s, 13, CR, null, 0, m + PI / 2); const p2 = pt(m, 610); star(c, p2[0], p2[1], 20 * s + 3, 8 * s, 4, m, CR); const p3 = pt(m, 520), p4 = pt(m, 400); el(c, p3[0], p3[1], 38, 14 * s + 1, K, null, 0, m); el(c, p4[0], p4[1], 30, 8 * s + 1, CR, null, 0, m); const p5 = pt(m, 756); el(c, p5[0], p5[1], 30 * s, 20, K, null, 0, m + PI / 2); el(c, p5[0], p5[1], 14 * s, 9, CR, null, 0, m + PI / 2); }
  for (let i = 0; i <= n; i++) { const a = A(i), e = i === 0 || i === n; pl(c, [pt(a - 0.012, 0), pt(a + 0.012, 0), pt(a + (e ? 0.02 : 0.011), e ? 750 : 334), pt(a - (e ? 0.02 : 0.011), e ? 750 : 334)], K); ln(c, ...(pt(a, 60) as [number, number]), ...(pt(a, e ? 720 : 320) as [number, number]), e ? R : CR, 3); } el(c, cx, cy, 26, 26, K); el(c, cx, cy, 11, 11, CR);
  const ts = 0.25 * wave(t, 2, 0.1); at(c, cx, cy + 16, ts, 1, () => { P(c, 'M0 0Q-18 26 0 50', null, K, 6); rr(c, -11, 48, 22, 16, 5, R, K, 4); for (let i = -3; i < 4; i++) ln(c, i * 3, 64, i * 5, 108, i % 2 ? R : K, 4); });
  [[1440, 640, -0.35, 0], [1720, 790, 0.3, 0.5]].forEach(([x, y, a, p]) => { const u = fr(t * 10 + p), op = 0.34 * Math.sin(PI * u) ** 0.7; at(c, x + 0, y, a + 0.06 * wave(t, 5, p), 1, () => { const half = (k: number) => at(c, 0, -120, k * op, 1, () => { P(c, `M${k * 4} 0C${k * 90} -20 ${k * 140} 60 ${k * 134} 140C${k * 128} 220 ${k * 70} 262 ${k * 4} 262C${k * 20} 180 ${k * 20} 80 ${k * 4} 0Z`, K); for (let i = 0; i < 6; i++) P(c, `M${k * (34 + i * 14)} ${40 + i * 7}Q${k * (58 + i * 13)} 130 ${k * (34 + i * 13)} ${222 - i * 6}`, null, i % 2 ? R : CR, 4); }); half(-1); half(1); P(c, `M-26 -126Q0 -176 26 -126Q0 -106 -26 -126Z`, R, K, 6); const s = 10 * wave(t, 5, p + 0.2); P(c, `M0 -150C-60 -230 ${-90 + s} -190 ${-120 + s} -250M0 -150C50 -240 ${90 + s} -190 ${110 + s} -262`, null, R, 9); if (u < 0.5) for (let i = 0; i < 7; i++) { const q = PI * 0.12 + i * PI * 0.127, r0 = 170 + u * 80; c.globalAlpha = 1 - u * 2; ln(c, Math.cos(q) * r0, 40 + Math.sin(q) * r0, Math.cos(q) * (r0 + 46), 40 + Math.sin(q) * (r0 + 46), i % 2 ? R : K, 9); c.globalAlpha = 1; } }); });
  for (let i = 0; i < 12; i++) { const u = fr(t + i * 0.618), x = ((i * 311) % 1800) + 60 + 40 * wave(t, 1, i * 0.3), y = -40 + u * 1160; if (y > 60 && y < 1020) { c.globalAlpha = ss(60, 160, y) * (1 - ss(900, 1020, y)); at(c, x, y, i + TAU * u, [1, 0.5 + 0.4 * wave(t, 3, i * 0.2)], () => P(c, 'M0 -24C24 -20 26 14 0 26C-26 14 -24 -20 0 -24Z', R, K, 4)); c.globalAlpha = 1; } }
};
export const C0634CastanetFan: React.FC = stage(bg, draw);
