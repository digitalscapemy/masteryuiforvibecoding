import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Horn Perancis kolaj kertas: injap berputar, konfeti keluar dari corong. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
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

const PA = (c: C, f: (c: C) => void, d = 8) => dsh(c, d * 0.7, d, d * 1.3, '#0a102a88', () => f(c));
const ring = (c: C, x: number, y: number, r: number, w: number, col: string, a0 = 0, a1 = TAU) => { c.beginPath(); c.arc(x, y, r, a0, a1); c.lineCap = 'butt'; c.strokeStyle = col; c.lineWidth = w; c.stroke(); c.lineCap = 'round'; };
const bg = (c: C) => { c.fillStyle = '#18264f'; c.fillRect(0, 0, W, H); for (let i = 0; i < 18; i++) { const a = i * TAU / 18; pl(c, [[1160, 560], [1160 + Math.cos(a) * 1700, 560 + Math.sin(a) * 1700], [1160 + Math.cos(a + TAU / 36) * 1700, 560 + Math.sin(a + TAU / 36) * 1700]], '#1f3163'); } PA(c, (c) => el(c, 1160, 560, 470, 470, '#e7dcc2'), 14); PA(c, (c) => el(c, 1160, 560, 420, 420, '#d8553c'), 8); PA(c, (c) => P(c, 'M0 1080V930Q220 880 420 960T880 950T1400 980T1920 930V1080Z', '#101b3c'), 12); nz(c, 0.13, 4, 3);
  const G = ['#e0a22f', '#f0bd4f', '#c88620'], x = 1160, y = 560;
  PA(c, (c) => ring(c, x, y, 290, 52, G[0])); PA(c, (c) => ring(c, x, y, 226, 34, G[1]), 6); PA(c, (c) => ring(c, x - 20, y + 10, 168, 28, G[2]), 6); PA(c, (c) => ring(c, x - 34, y + 20, 118, 24, G[1]), 5);
  PA(c, (c) => P(c, `M${x - 250} ${y - 176}C${x - 320} ${y - 250} ${x - 380} ${y - 290} ${x - 450} ${y - 330}L${x - 462} ${y - 312}C${x - 400} ${y - 266} ${x - 330} ${y - 210} ${x - 280} ${y - 140}Z`, G[1])); PA(c, (c) => pl(c, [[x - 448, y - 346], [x - 512, y - 384], [x - 530, y - 352], [x - 466, y - 302]], '#f7ead0'), 5);
  PA(c, (c) => P(c, `M${x + 120} ${y + 262}C${x + 230} ${y + 220} ${x + 300} ${y + 120} ${x + 330} ${y + 10}C${x + 350} ${y - 90} ${x + 380} ${y - 200} ${x + 330} ${y - 330}L${x + 640} ${y - 130}C${x + 520} ${y - 60} ${x + 460} ${y + 20} ${x + 420} ${y + 110}C${x + 370} ${y + 230} ${x + 280} ${y + 320} ${x + 150} ${y + 318}Z`, G[0]), 10);
  P(c, `M${x + 350} ${y + 60}C${x + 380} ${y - 60} ${x + 420} ${y - 130} ${x + 470} ${y - 210}`, null, '#f7d27c', 16); nz(c, 0.07, 9, 2); };
const draw = (c: C, t: number) => {
  const x = 1160, y = 560, bx = 1646, by = 330; at(c, bx, by, 0.57, 1, () => { el(c, 6, 10, 196, 66, '#0a102a66'); el(c, 0, 0, 192, 62, '#f7d27c'); el(c, 0, 4, 166, 48, '#7a4a12'); el(c, 0, 14, 130, 32, '#4a2a0a'); });
  for (let i = 0; i < 3; i++) { const X = x - 110 + i * 62, Y = y - 60 + i * 64, a = (PI / 2) * (ss(0, 0.16, fr(t * 4 - i * 0.17)) + Math.floor(t * 4 - i * 0.17 + 4)); el(c, X + 5, Y + 8, 42, 42, '#0a102a66'); el(c, X, Y, 42, 42, '#f7ead0'); at(c, X, Y, a, 1, () => { rr(c, -34, -9, 68, 18, 9, '#18264f'); rr(c, -9, -34, 18, 68, 9, '#18264f'); el(c, 0, 0, 11, 11, '#d8553c'); }); const k = pulse(t * 4, i * 0.17 + 0.08, 0.1); at(c, X - 96, Y + 96 - k * 12, 0.78, 1, () => { rr(c, -36, -12, 78, 26, 13, '#0a102a55'); rr(c, -40, -17, 78, 26, 13, '#f0bd4f'); }); ln(c, X - 74, Y + 74 - k * 9, X - 24, Y + 26, '#c88620', 10); }
  const COL = ['#f7ead0', '#d8553c', '#f0bd4f', '#4f8fa8', '#e88f6a', '#8fb8a8'];
  for (let i = 0; i < 74; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618), r1 = ((i * 97) % 100) / 100, r2 = ((i * 53) % 100) / 100, a = -0.95 + (r1 - 0.5) * 1.5, v = 1 - Math.exp(-3.2 * u), R = 330 + r2 * 560, X = bx + Math.cos(a) * R * v * (a < -1.2 ? 1.5 : 0.8) - v * v * 260 * r1, Y = by + Math.sin(a) * R * v + u * u * 980, s = ss(0, 0.08, u) * (1 - ss(0.9, 1, u)) * (0.8 + r2 * 0.7); if (s < 0.01) continue; const fl = Math.cos(TAU * (3 * u + r1)); at(c, X, Y, i + u * 7, [s, s * (0.35 + 0.65 * Math.abs(fl))], () => { const q = COL[i % 6]; const sh = (d: number, f: string) => { if (i % 4 === 0) el(c, d, d, 17, 17, f); else if (i % 4 === 1) rr(c, -22 + d, -9 + d, 44, 18, 2, f); else if (i % 4 === 2) pl(c, [[-16 + d, 14 + d], [16 + d, 14 + d], [d, -18 + d]], f); else star(c, d, d, 20, 9, 5, 0, f); }; sh(5, '#0a102a55'); sh(0, q); }); }
  for (let i = 0; i < 3; i++) { const u = fr(t * 5 + i / 3); c.globalAlpha = (1 - u) * 0.8; c.beginPath(); c.ellipse(bx + 60 + u * 80, by - 92 - u * 120, 90 + u * 130, 34 + u * 40, 0.57, PI * 1.1, PI * 1.9); c.strokeStyle = '#f7ead0'; c.lineWidth = 12 * (1 - u) + 2; c.stroke(); } c.globalAlpha = 1;
};
export const C0624FrenchHornCoil: React.FC = stage(bg, draw);
