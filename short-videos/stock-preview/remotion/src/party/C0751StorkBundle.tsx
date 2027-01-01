import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bangau membawa bungkusan bayi merentas awan. */
type C = CanvasRenderingContext2D;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#8ec4e8', '#bfe0f4', '#eaf6fc', '#fdf4ec'); c.fillRect(0, 0, W, H); el(c, 1640, 250, 150, 150, '#fff8e0'); el(c, 1640, 250, 230, 230, '#fff8e055'); nz(c, 0.09, 4, 4); };
const cloud = (c: C, x: number, y: number, s: number, q: string, d: string) => at(c, x, y, 0, s, () => { const p = 'M-240 60C-300 60 -300 -10 -230 -14C-230 -80 -130 -96 -100 -50C-70 -130 70 -130 90 -46C140 -84 220 -50 206 4C270 6 270 60 220 60Z'; P(c, p, q); P(c, 'M-240 60C-280 58 -286 30 -268 14C-240 44 -120 40 -60 24C0 50 140 44 236 14C256 34 250 60 220 60Z', d); P(c, 'M-90 -40C-60 -100 20 -110 56 -70', null, '#ffffff', 9); });
const draw = (c: C, t: number) => {
  const row = (n: number, gap: number, k: number, y: (i: number) => number, s: number, q: string, d: string) => { const T = n * gap; for (let i = 0; i < n; i++) cloud(c, ((i * gap - t * T * k) % T + T) % T - 320, y(i) + 6 * wave(t, 1, i * 0.3), s, q, d); }; row(6, 440, 1, (i) => 560 + (i * 97) % 160, 0.55, '#f2f9fd', '#d8ebf6'); row(5, 560, 2, (i) => 830 + (i * 61) % 90, 0.95, '#ffffff', '#cfe4f2');
  const f = wave(t, 8), f2 = wave(t, 8, -0.12), Y = 430 - 20 * wave(t, 8, 0.25) + 14 * wave(t, 1), K = '#2f3f5a', WH = '#ffffff', SH = '#dce8f2', OR = '#f08a4a'; const wing = (far: boolean) => at(c, far ? 1250 : 1215, Y - 36, 0, [-1, 1], () => { const a = -0.62 - 0.6 * f, a2 = -0.25 - 0.6 * f2; at(c, 0, 0, far ? a + 0.25 : a, far ? 0.9 : 1, () => { P(c, 'M-70 20C-40 -80 120 -130 250 -110L250 30C120 60 20 60 -70 20Z', far ? SH : WH); for (let i = 0; i < 4; i++) P(c, `M${20 + i * 54} 46Q${50 + i * 54} 10 ${40 + i * 54} -60`, null, SH, 5); at(c, 240, -50, a2 - a * 0.5, 1, () => { for (let i = 5; i >= 0; i--) at(c, 0, 20 - i * 8, 0.62 - i * 0.16, 1, () => P(c, 'M-20 -18C80 -34 200 -26 262 0C200 24 80 24 -20 18Z', i % 2 ? K : '#3f5070')); P(c, 'M-40 -60C40 -70 110 -40 120 -6C90 50 20 76 -40 80Z', far ? SH : WH); }); }); }); wing(true);
  for (let i = 0; i < 2; i++) P(c, `M1100 ${Y + 20 + i * 12}Q960 ${Y + 60 + i * 12 + 8 * f} 850 ${Y + 46 + i * 20 + 12 * f2}l-36 -6m36 6l-34 12`, null, OR, 9); P(c, `M1050 ${Y + 10}C980 ${Y - 10} 930 ${Y + 6} 900 ${Y + 26}C950 ${Y + 46} 1010 ${Y + 46} 1070 ${Y + 40}Z`, K); P(c, `M1040 ${Y + 20}C1060 ${Y - 60} 1200 ${Y - 80} 1290 ${Y - 40}C1340 ${Y - 20} 1390 ${Y - 60} 1420 ${Y - 90}C1450 ${Y - 120} 1510 ${Y - 110} 1510 ${Y - 66}C1510 ${Y - 30} 1470 ${Y - 26} 1440 ${Y - 20}C1380 ${Y + 20} 1340 ${Y + 70} 1230 ${Y + 74}C1140 ${Y + 80} 1060 ${Y + 60} 1040 ${Y + 20}Z`, WH); P(c, `M1060 ${Y + 36}C1140 ${Y + 60} 1260 ${Y + 56} 1340 ${Y + 20}C1310 ${Y + 64} 1260 ${Y + 74} 1230 ${Y + 74}C1140 ${Y + 80} 1080 ${Y + 64} 1060 ${Y + 36}Z`, SH); P(c, `M1496 ${Y - 92}L1650 ${Y - 52}L1494 ${Y - 56}Z`, OR); P(c, `M1494 ${Y - 58}L1640 ${Y - 50}L1490 ${Y - 42}Z`, '#d8703a'); P(c, `M1462 ${Y - 84}Q1474 ${Y - 72} 1486 ${Y - 84}`, null, K, 5); el(c, 1462, Y - 58, 13, 8, '#f8b8b0'); wing(false);
  at(c, 1606, Y - 56, 0.1 * wave(t, 2, 0.1), 1, () => { ln(c, 0, 0, 0, 60, '#9ac4e0', 11); P(c, 'M0 20C-26 -10 -56 0 -40 20C-24 30 -6 28 0 20C6 28 24 30 40 20C56 0 26 -10 0 20Z', '#b8daf0'); P(c, 'M0 34C-60 90 -140 120 -130 200C-120 280 -60 300 0 300C60 300 120 280 130 200C140 120 60 90 0 34Z', lg(c, -130, 0, 130, 0, '#a8d0ec', '#d8eefa', '#9ac4e4')); P(c, 'M0 50C-20 130 -70 170 -110 190M0 50C20 130 70 170 110 190M0 60Q4 120 0 170', null, '#8ab8dc', 5); for (let i = 0; i < 12; i++) star(c, -84 + (i % 4) * 56 + (i > 3 && i < 8 ? 20 : 0), 190 + Math.floor(i / 4) * 36, 9, 4, 5, 0, '#ffffff'); });
  row(4, 700, 3, (i) => 1040 + (i * 53) % 50, 1.5, '#ffffff', '#dcecf6'); for (let i = 0; i < 16; i++) { const k = Math.max(0, wave(t, 2, i * 0.37)); star(c, 80 + (i * 433) % 1780, 60 + (i * 127) % 420, 13 * k, 3.4 * k, 4, 0, '#ffffff'); }
};
export const C0751StorkBundle: React.FC = stage(bg, draw);
