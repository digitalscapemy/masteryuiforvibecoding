import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tongkang melancarkan bunga api berderet, cetakan lino. */
type C = CanvasRenderingContext2D;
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

const B = '#12357a', CR = '#f4efe2', R = '#d8322f';
const bg = (c: C) => { c.fillStyle = CR; c.fillRect(0, 0, W, H); const r = mulberry32(6); for (let i = 0; i < 24; i++) { const h = 90 + r() * 190, x = i * 84 - 20; rr(c, x, 720 - h, 78, h, 0, B); if (i % 4 === 1) pl(c, [[x, 720 - h], [x + 39, 680 - h - 40], [x + 78, 720 - h]], B); if (i % 6 === 3) { rr(c, x + 30, 620 - h, 16, 110, 0, B); } for (let a = 0; a < 3; a++) for (let b = 0; b < 8; b++) if (b * 32 < h - 30 && r() > 0.35) rr(c, x + 12 + a * 22, 738 - h + b * 32, 10, 16, 0, r() > 0.85 ? R : CR); } c.fillStyle = B; c.fillRect(0, 716, W, 370); };
const draw = (c: C, t: number) => {
  const F: [number, number, number, string][] = [[480, 260, 0, R], [960, 200, 0.25, B], [1440, 260, 0.5, R], [720, 380, 0.7, B], [1200, 380, 0.86, R]]; F.forEach(([x, y, o, q], k) => { const u0 = fr(t * 2 - o), lf = 0.16; if (u0 < lf) { const v = u0 / lf, yy = lp(600, y, 1 - (1 - v) ** 2); for (let j = 0; j < 5; j++) ln(c, x + (j % 2 ? 6 : -6), yy + j * 24, x + (j % 2 ? -6 : 6), yy + j * 24 + 17, q, 9 - j); return; } const u = (u0 - lf) / 0.78; if (u > 1) return; const e = 1 - (1 - u) ** 3, ou = ss(0.45, 1, u), R0 = 200 - (k > 2 ? 60 : 0); for (let i = 0; i < 24; i++) { const a = i * TAU / 24, L = R0 * (i % 2 ? 1 : 0.74), r1 = L * e, r0 = L * Math.max(0.16, ou * 0.96); if (r1 <= r0) continue; const w = 7 * (1 - ou * 0.5), n = [-Math.sin(a), Math.cos(a)], p = (d: number, s: number) => [x + Math.cos(a) * d + n[0] * s, y + Math.sin(a) * d + n[1] * s + 30 * u * (d / R0) ** 2]; pl(c, [p(r0, 0), p(lp(r0, r1, 0.7), w), p(r1, 0), p(lp(r0, r1, 0.7), -w)], q); if (i % 2) { const E = p(r1 + 16, 0); el(c, E[0], E[1], 7 * (1 - ou), 7 * (1 - ou), q === R ? B : R); } } star(c, x, y, 32 * (1 - ou), 13 * (1 - ou), 8, 0, q); });
  const by = 800 + 5 * wave(t, 2), ba = 0.006 * wave(t, 2, 0.2); for (let i = 0; i < 16; i++) { const y = 760 + i * 21, off = fr(t * (i % 2 ? 2 : -2)) * 120; let d = ''; for (let x = -240; x < W + 240; x += 120) d += `M${x + off} ${y}q30 ${-9 - i * 0.5} 60 0t60 0`; P(c, d, null, i % 5 === 3 ? R : CR, 3 + i * 0.28); }
  at(c, 960, by, ba, 1, () => { for (let i = 0; i < 9; i++) { const x = -560 + i * 140, hh = 150 + 60 * wave(t, 4, i * 0.13) + 30 * wave(t, 9, i * 0.3); for (let k = 0; k < 9; k++) { const a = (k - 4) * 0.13, v = fr(t * 8 + k * 0.37 + i * 0.2), L = hh * (1 - Math.abs(k - 4) * 0.1); P(c, `M${x} -66Q${x + Math.sin(a) * L * 0.6} ${-66 - L * 1.1} ${x + Math.sin(a) * L * 1.7} ${-66 - L * 0.5}`, null, k % 2 ? R : B, 4); el(c, x + Math.sin(a) * L * (0.5 + 1.2 * v), -66 - L * (1 - (1.5 * v - 0.9) ** 2) * 0.85, 5, 5, k % 2 ? B : R); } rr(c, x - 17, -66, 34, 40, 0, CR, B, 7); rr(c, x - 17, -52, 34, 9, 0, R); } P(c, 'M-760 -30H760L700 50H-700Z', CR, B, 11); rr(c, -740, -14, 1480, 15, 0, R); for (let i = 0; i < 23; i++) ln(c, -660 + i * 60, 10, -668 + i * 60, 40, B, 5); rr(c, -724, -104, 130, 76, 0, CR, B, 9); rr(c, -704, -88, 36, 34, 0, B); rr(c, -654, -88, 36, 34, 0, B); rr(c, -734, -116, 150, 16, 0, R, B, 6); ln(c, 700, -30, 700, -190, B, 9); pl(c, [[704, -190], [790 + 9 * wave(t, 4), -166 + 8 * wave(t, 4, 0.3)], [704, -136]], R, B, 5); }); rr(c, 0, 0, W, H, 0, null, CR, 60); rr(c, 32, 32, W - 64, H - 64, 0, null, B, 8); nz(c, 0, 1, 2);
};
export const C0689RiverBarge: React.FC = stage(bg, draw);
