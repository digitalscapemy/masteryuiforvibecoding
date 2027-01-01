import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Landak dengan duri memancut percik. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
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
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#06222e', '#0c3a44', '#0f4a4a'); c.fillRect(0, 0, W, H); const r = mulberry32(9); bl(c, 10, (c) => { for (let i = 0; i < 16; i++) { const x = i * 130 + r() * 50; rr(c, x, 0, 26 + r() * 34, 860, 8, '#0a2f3a'); } for (let i = 0; i < 40; i++) el(c, r() * W, r() * 700, 9 + r() * 12, 9 + r() * 12, '#ffd88a14'); }); P(c, 'M0 850Q500 800 1000 850T1920 830V1080H0Z', '#0a3034'); for (let i = 0; i < 80; i++) { const x = r() * W, h = 30 + r() * 90; P(c, `M${x - 6} 1085Q${x} ${1000 - h * 0.3} ${x + r() * 40 - 20} ${980 - h}Q${x + 6} ${1000 - h * 0.3} ${x + 8} 1085Z`, i % 2 ? '#0f4440' : '#145048'); } [[1560, 900, 1.1, '#d8503f'], [1680, 930, 0.75, '#e8804a'], [330, 920, 0.9, '#d8503f']].forEach(([x, y, s, q]) => at(c, x as number, y as number, 0, s as number, () => { P(c, 'M-20 0Q-14 -90 -18 -130H18Q14 -90 22 0Z', '#f0e0c0'); P(c, 'M-100 -120Q-90 -220 0 -224T100 -120Q0 -96 -100 -120Z', q as string); [[-50, -160, 14], [6, -190, 17], [54, -150, 12]].forEach(([a, b, d]) => el(c, a, b, d, d * 0.8, '#fff3dc')); })); };
const draw = (c: C, t: number) => {
  const X = 900, Y = 860, h = 5 * Math.abs(wave(t, 4)); gl(c, X - 40, Y - 230, 760, '#ffb84a', 0.34 + 0.05 * wave(t, 7)); P(c, `M${X - 560} ${Y + 20}C${X - 300} ${Y - 60} ${X + 300} ${Y - 50} ${X + 560} ${Y + 40}C${X + 300} ${Y + 150} ${X - 300} ${Y + 140} ${X - 560} ${Y + 20}Z`, '#3f7a3a'); P(c, `M${X - 540} ${Y + 20}Q${X} ${Y + 50} ${X + 540} ${Y + 40}`, null, '#6aa84a', 8); for (let i = 0; i < 8; i++) P(c, `M${X - 380 + i * 105} ${Y + 32}q40 -30 70 -52M${X - 380 + i * 105} ${Y + 32}q40 34 76 54`, null, '#5a964488', 4); sd(c, X, Y + 20, 330, 30, 0.5);
  c.globalCompositeOperation = 'lighter'; const Q: number[][] = []; for (let L = 0; L < 3; L++) for (let i = 0; i < 20; i++) { const a = PI * 1.02 + (i / 19) * PI * 0.86 + L * 0.04, R1 = [300, 262, 220][L], bx = X - 50 + Math.cos(a) * 200, by = Y - 130 - h + Math.sin(a) * 170; Q.push([bx, by, a, R1 - 150, L * 20 + i]); } Q.forEach(([x, y, a, l, id]) => { const k = fr(t * 2 + id * 0.618), on = Math.exp(-(((k - 0.3) / 0.2) ** 2)), ex = x + Math.cos(a) * l, ey = y + Math.sin(a) * l; gl(c, ex, ey, 50, '#ffc04a', 0.35 + 0.65 * on); for (let j = 0; j < 9; j++) { const r = mulberry32(id * 20 + j), u = fr(t * (9 + (j % 4) * 3) + r()), b = a + (r() - 0.5) * 2.6, d = u * (40 + 90 * r()) * (0.35 + 0.65 * on); const px = ex + Math.cos(b) * d, py = ey + Math.sin(b) * d + 34 * u * u; ln(c, px, py, px - Math.cos(b) * 13, py - Math.sin(b) * 13, al(j % 3 ? '#ffc85a' : '#fff6dc', (1 - u) * (0.3 + 0.7 * on)), 2.4); } }); c.globalCompositeOperation = 'source-over';
  const B = `M${X - 268} ${Y + 4}C${X - 290} ${Y - 190} ${X - 160} ${Y - 300} ${X - 20} ${Y - 300}C${X + 110} ${Y - 296} ${X + 180} ${Y - 200} ${X + 170} ${Y - 60}L${X + 120} ${Y + 6}Z`; c.save(); c.translate(0, -h); Q.forEach(([x, y, a, l]) => { const yy = y + h, n = [-Math.sin(a) * 15, Math.cos(a) * 15]; pl(c, [[x + n[0], yy + n[1]], [x + Math.cos(a) * l, yy + Math.sin(a) * l], [x - n[0], yy - n[1]]], lg(c, x, yy, x + Math.cos(a) * l, yy + Math.sin(a) * l, '#5a3a2a', '#a86a34', '#ffe08a')); }); P(c, B, lg(c, 0, Y - 300, 0, Y, '#8a5a3a', '#4a2e22')); for (let i = 0; i < 44; i++) { const r = mulberry32(i + 2), a = PI + r() * PI * 0.9, d = 40 + r() * 190, x = X - 50 + Math.cos(a) * d, y = Y - 70 + Math.sin(a) * d; pl(c, [[x - 9, y + 5], [x + Math.cos(a) * 46, y + Math.sin(a) * 46], [x + 9, y - 5]], i % 2 ? '#a87044' : '#6a4230'); }
  P(c, `M${X + 60} ${Y - 220}C${X + 170} ${Y - 240} ${X + 230} ${Y - 170} ${X + 330} ${Y - 110}C${X + 350} ${Y - 90} ${X + 340} ${Y - 70} ${X + 316} ${Y - 64}C${X + 250} ${Y - 20} ${X + 180} ${Y + 6} ${X + 60} ${Y + 6}C${X - 20} ${Y - 40} ${X - 10} ${Y - 190} ${X + 60} ${Y - 220}Z`, '#f2d0a0'); el(c, X + 336, Y - 98, 21, 18, '#2a1a1a'); el(c, X + 330, Y - 104, 6, 5, '#ffffff'); const bk = pulse(t * 2, 0.4, 0.02); if (bk > 0.4) P(c, `M${X + 182} ${Y - 136}q16 12 32 0`, null, '#2a1a1a', 7); else { el(c, X + 198, Y - 140, 17, 20, '#2a1a1a'); el(c, X + 204, Y - 147, 6, 6, '#ffffff'); } el(c, X + 176, Y - 92, 27, 17, '#f0907a88'); P(c, `M${X + 250} ${Y - 62}Q${X + 276} ${Y - 40} ${X + 300} ${Y - 62}`, null, '#2a1a1a', 7); el(c, X + 84, Y - 210, 36, 40, '#d8a070', '#8a5a3a', 6, 0.3); [-190, -90, 40, 120].forEach((d, i) => el(c, X + d, Y + 8 - (i % 2 ? 1 : 0) * Math.max(0, wave(t, 4)) * 12, 34, 17, '#e0b080')); c.restore();
  for (let i = 0; i < 24; i++) { const u = fr(t + i * 0.618); gl(c, 120 + ((i * 271) % 1700), 900 - u * 760, 14, '#ffe08a', 0.5 * Math.sin(PI * u)); } vg(c, 0.4);
};
export const C0693HedgehogSparks: React.FC = stage(bg, draw);
