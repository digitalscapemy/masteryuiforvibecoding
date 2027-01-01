import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bunga api kertas membuka seperti kipas lipat. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
/** Bayang jatuh kertas. */
const dsh = (c: C, dx: number, dy: number, b: number, col: string, f: () => void) => { c.save(); c.shadowColor = col; c.shadowBlur = b * 2; c.shadowOffsetX = dx * 2; c.shadowOffsetY = dy * 2; f(); c.restore(); };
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

const bg = (c: C) => { c.fillStyle = '#152246'; c.fillRect(0, 0, W, H); nz(c, 0.12, 3, 3); const r = mulberry32(2); for (let i = 0; i < 30; i++) dsh(c, 2, 3, 4, '#00000077', () => star(c, r() * W, r() * 720, 6 + r() * 8, 3, 4, r(), '#e8c67a')); [['#1d2f5e', 840, 60], ['#24396e', 910, 50], ['#2c457f', 985, 40]].forEach(([f, y, a], i) => dsh(c, 0, -8, 14, '#00000066', () => P(c, `M-20 ${y}Q${300 + i * 90} ${+y - +a * 1.6} 720 ${y}T1400 ${+y - 10}T1960 ${y}V1120H-20Z`, f as string))); nz(c, 0.06, 7, 2); };
const fan = (c: C, R: number, n: number, k: number, A: string, B: string, r0: number) => { const sp = TAU * k; if (k < 0.02) return; for (let i = 0; i < n * 2; i++) { const a = -PI / 2 + (i / (n * 2)) * sp - sp / 2 * 0, b = -PI / 2 + ((i + 1) / (n * 2)) * sp, e = i % 2; pl(c, [[Math.cos(a) * r0, Math.sin(a) * r0], [Math.cos(a) * (e ? R : R * 0.88), Math.sin(a) * (e ? R : R * 0.88)], [Math.cos(b) * (e ? R * 0.88 : R), Math.sin(b) * (e ? R * 0.88 : R)], [Math.cos(b) * r0, Math.sin(b) * r0]], e ? A : B, null); } };
const draw = (c: C, t: number) => {
  const F: [number, number, number, string, string, string, string, number, number][] = [[520, 380, 250, '#ff7a66', '#e8594a', '#ffd890', '#e8b860', 0, 16], [1240, 320, 290, '#f3c565', '#dba43c', '#fff3dc', '#e8d8b8', 0.25, 18], [900, 560, 170, '#f6efe2', '#dcd2c0', '#ff7a66', '#e8594a', 0.5, 14], [1640, 500, 200, '#ff9a86', '#f07a68', '#24396e', '#1d2f5e', 0.7, 14], [180, 640, 150, '#f3c565', '#dba43c', '#ff7a66', '#e8594a', 0.4, 12]];
  F.forEach(([x, y, R, a, b, d, e, p, n]) => { const g = 0.5 - 0.5 * Math.cos(TAU * (t * 2 - p)), k = ss(0.05, 0.75, g), s = 0.12 + 0.88 * k, rot = k * 1.2 + 0.3 * wave(t, 1, p); ln(c, x + 4, y + 8, x + 4, 1000, '#00000033', 5); ln(c, x, y, x, 1000, '#e8c67a55', 4);
    at(c, x + 9, y + 15, rot, s, () => { c.globalAlpha = 0.35; fan(c, R, n, k, '#050a1c', '#050a1c', 0); c.globalAlpha = 1; }); at(c, x, y, rot, s, () => fan(c, R, n, k, a, b, 0)); at(c, x + 5, y + 8, -rot, s, () => { c.globalAlpha = 0.3; fan(c, R * 0.62, n - 3, k, '#050a1c', '#050a1c', 0); c.globalAlpha = 1; }); at(c, x, y, -rot, s, () => fan(c, R * 0.62, n - 3, k, d, e, 0)); at(c, x + 3, y + 5, rot, s, () => { c.globalAlpha = 0.3; el(c, 0, 0, R * 0.24, R * 0.24, '#050a1c'); c.globalAlpha = 1; }); at(c, x, y, rot, s, () => { el(c, 0, 0, R * 0.24, R * 0.24, a); star(c, 0, 0, R * 0.17, R * 0.08, 5, 0, '#fff3dc'); });
    for (let i = 0; i < 12; i++) { const q = i * TAU / 12 + rot * 0.5, dd = R * (0.95 + 0.42 * ss(0.55, 1, g)), z = ss(0.6, 0.95, g); if (z < 0.05) continue; const X = x + Math.cos(q) * dd, Y = y + Math.sin(q) * dd; at(c, X + 3, Y + 5, q, z, () => rr(c, -15, -5, 30, 10, 5, '#050a1c66')); at(c, X, Y, q, z, () => (i % 2 ? rr(c, -15, -5, 30, 10, 5, d) : el(c, 0, 0, 9, 9, a))); } });
};
export const C0658PapercutBursts: React.FC = stage(bg, draw);
