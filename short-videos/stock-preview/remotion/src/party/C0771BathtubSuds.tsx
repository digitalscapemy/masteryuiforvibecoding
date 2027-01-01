import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tab mandi cakar penuh buih dengan itik. */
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

const K = '#1f4a4a';
const bg = (c: C) => { c.fillStyle = '#a8e4d0'; c.fillRect(0, 0, W, H); for (let j = 0; j < 8; j++) for (let i = 0; i < 17; i++) rr(c, i * 120 - 40 + (j % 2) * 60, j * 104 - 20, 112, 96, 10, (i * 7 + j * 3) % 11 === 0 ? '#8ad4bc' : (i * 5 + j) % 13 === 0 ? '#c4f0e0' : '#b4e8d6'); rr(c, 0, 800, W, 30, 0, '#fff6e0'); rr(c, 0, 826, W, 8, 0, K); rr(c, 0, 834, W, 250, 0, '#f6b04a'); for (let j = 0; j < 5; j++) for (let i = -2; i < 16; i++) { const y0 = 834 + j * 50, y1 = y0 + 50, f = (x: number, y: number) => 960 + (x - 960) * (1 + (y - 834) / 500); if ((i + j) % 2) pl(c, [[f(i * 140, y0), y0], [f(i * 140 + 140, y0), y0], [f(i * 140 + 140, y1), y1], [f(i * 140, y1), y1]], '#fff6e0'); } P(c, 'M560 1000Q960 950 1360 1000L1420 1054Q960 1090 500 1054Z', '#e86a4a', K, 8); P(c, 'M600 1010Q960 966 1320 1010L1360 1042Q960 1070 560 1042Z', null, '#fff6e0', 7); };
const draw = (c: C, t: number) => {
  const X = 960; [[620, 920], [1300, 920]].forEach(([x, y], i) => at(c, x, y, 0, [i ? -1 : 1, 1], () => { P(c, 'M40 -50C-10 -50 -40 -10 -30 40C-50 44 -60 70 -40 82H24C36 70 26 50 10 46C6 10 30 -4 60 -10Z', '#f0b43a', K, 9); [-24, -4, 16].forEach((a) => ln(c, a, 66, a, 80, K, 5)); })); P(c, 'M470 560H1450C1440 760 1380 930 1200 940H720C540 930 480 760 470 560Z', '#ffffff', K, 11); c.save(); c.clip(new Path2D('M470 560H1450C1440 760 1380 930 1200 940H720C540 930 480 760 470 560Z')); P(c, 'M470 830Q960 900 1450 800V960H470Z', '#c8ece4'); P(c, 'M540 620C556 740 590 830 650 870', null, '#e4f6f2', 22); c.restore(); P(c, 'M470 560H1450C1440 760 1380 930 1200 940H720C540 930 480 760 470 560Z', null, K, 11); P(c, `M1560 720V420C1560 350 1440 350 1440 420V450`, null, K, 40); P(c, `M1560 720V420C1560 350 1440 350 1440 420V450`, null, '#f0b43a', 22); [[1560, 520], [1560, 600]].forEach(([x, y]) => { at(c, x + 34, y, TAU * t * 0 + 0.3, 1, () => { rr(c, -6, -10, 34, 20, 6, '#f0b43a', K, 6); star(c, 42, 0, 26, 14, 4, 0, '#fff6e0', K, 6); }); }); for (let i = 0; i < 2; i++) { const u = fr(t * 4 + i / 2); if (u < 0.9) P(c, `M1440 ${468 + u * u * 80}q-14 20 0 28q14 -8 0 -28Z`, '#6ac8dc', K, 4); }
  const ft = (x: number, y: number, r: number, k: number) => { const R = r * (1 + 0.05 * wave(t, 2, k)); el(c, x, y, R, R, '#ffffff', K, 7); }; const back = Array.from({length: 13}, (_, i) => [520 + i * 74, 510 - 60 * Math.sin(i / 12 * PI) - (i % 3) * 14, 62 + (i % 4) * 9, i * 0.13]); back.forEach(([x, y, r, k]) => ft(x, y, r, k)); back.forEach(([x, y, r, k]) => { const R = r * (1 + 0.05 * wave(t, 2, k)) - 4; el(c, x, y, R, R, '#ffffff'); }); const dy = 12 * wave(t, 3), da = 0.09 * wave(t, 3, 0.2), dx = 40 * wave(t, 1); at(c, 900 + dx, 360 + dy, da, 1.25, () => { P(c, 'M-120 10C-146 -50 -110 -56 -84 -36C-30 -54 40 -50 90 -20C120 20 84 84 0 84C-70 84 -106 60 -120 10Z', '#ffc83a', K, 8); P(c, 'M-56 6C-10 -20 44 -6 34 30C4 54 -46 46 -56 6Z', '#f6a82a', K, 6); el(c, 66, -74, 60, 56, '#ffc83a', K, 8); rr(c, 20, -44, 76, 26, 0, '#ffc83a'); P(c, 'M110 -84C150 -94 162 -70 150 -60C130 -50 114 -54 106 -62Z', '#f0693a', K, 7); ln(c, 112, -70, 146, -72, K, 4); el(c, 80, -88, 10, 12 * (1 - Math.max(0, wave(t, 1)) ** 60), K); el(c, 84, -92, 3.6, 3.6, '#ffffff'); P(c, 'M12 -116C14 -160 122 -160 122 -110Q66 -134 12 -116Z', '#6ac8dc', K, 7); el(c, 68, -152, 12, 12, '#fff6e0', K, 6); }); const fr1 = Array.from({length: 15}, (_, i) => [480 + i * 69, 548 + (i % 2) * 14 - (i % 5) * 9, 54 + (i * 7 % 4) * 9, i * 0.17 + 0.4]); const drip = [[560, 640, 46], [590, 712, 34], [1330, 650, 52], [1350, 730, 36], [1310, 790, 24], [820, 620, 40]].map(([x, y, r], i) => [x, y + 6 * wave(t, 1, i * 0.2), r, i * 0.21]); [...fr1, ...drip].forEach(([x, y, r, k]) => ft(x, y, r, k)); [...fr1, ...drip].forEach(([x, y, r, k]) => { const R = r * (1 + 0.05 * wave(t, 2, k)) - 4; el(c, x, y, R, R, '#ffffff'); }); [...fr1, ...back].forEach(([x, y, r], i) => { if (i % 2 === 0) { c.beginPath(); c.arc(x, y, r * 0.55, 3.5, 4.9); c.strokeStyle = '#a8dcd4'; c.lineWidth = 7; c.stroke(); } });
  for (let i = 0; i < 20; i++) { const r = mulberry32(i + 5), u = fr(t * (1 + i % 2) + r()), x = 480 + r() * 980 + 46 * Math.sin(u * 7 + i), y = 480 - u * 620, R = (13 + r() * 32) * ss(0, 0.12, u) * (1 + 0.05 * Math.sin(u * 40)); el(c, x, y, R, R, '#ffffff66', K, 5); c.beginPath(); c.arc(x, y, R * 0.62, 3.4, 4.6); c.strokeStyle = '#ffffff'; c.lineWidth = 6; c.stroke(); } at(c, 250, 560, 0, 1, () => { rr(c, -120, 190, 240, 22, 6, '#e86a4a', K, 7); [-90, 90].forEach((d) => ln(c, d, 212, d * 1.15, 420, K, 13)); rr(c, -74, 110, 148, 82, 10, '#fff6e0', K, 7); rr(c, -74, 138, 148, 22, 0, '#6ac8dc'); rr(c, -60, 62, 120, 48, 10, '#f6b04a', K, 7); }); at(c, 1740, 360, 0.03 * wave(t, 1), 1, () => { ln(c, -90, 0, 90, 0, K, 15); P(c, 'M-70 0H70V250H-70Z', '#fff6e0', K, 8); rr(c, -66, 170, 132, 22, 0, '#e86a4a'); rr(c, -66, 204, 132, 12, 0, '#f6b04a'); });
};
export const C0771BathtubSuds: React.FC = stage(bg, draw);
