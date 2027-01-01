import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gitar elektrik memancarkan kilat pada setiap petikan, gaya komik. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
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

const K = '#14121f', BD = 'M-150 60C-210 30 -250 90 -230 150C-210 210 -250 250 -236 320C-216 400 -90 410 10 400C110 410 226 396 240 316C252 250 196 210 206 140C214 70 190 10 150 20C120 30 120 74 84 84L40 60H-60L-90 90C-130 96 -128 72 -150 60Z';
const bg = (c: C) => { c.fillStyle = '#ffd21f'; c.fillRect(0, 0, W, H); for (let i = 0; i < 28; i++) { const a = i * TAU / 28; pl(c, [[1180, 600], [1180 + Math.cos(a) * 2200, 600 + Math.sin(a) * 2200], [1180 + Math.cos(a + 0.11) * 2200, 600 + Math.sin(a + 0.11) * 2200]], '#ffe568'); } for (let y = 0; y < 62; y++) for (let x = 0; x < 108; x++) { const X = x * 18 + (y % 2) * 9, Y = y * 18, d = Math.hypot(X - 1180, (Y - 600) * 1.1), r = 9 * cl((d - 640) / 700); if (r > 0.8) el(c, X, Y, r, r, '#ff8a1f'); } };
const draw = (c: C, t: number) => {
  const n = 8, f = t * n, u = f - Math.floor(f), k = Math.exp(-4 * u) * ss(0, 0.1, u) * 1.4, i0 = Math.floor(f) % n;
  for (let b = 0; b < 9; b++) { const r = mulberry32(i0 * 31 + b), a = b * TAU / 9 + r() * 0.4 - 0.2, L = 300 + r() * 330, o = 1 - ss(0.35, 0.8, u), g = ss(0, 0.18, u); if (o <= 0 || g <= 0.02) continue; const pt: number[][] = [], qt: number[][] = []; for (let j = 0; j <= 5; j++) { const d = 260 + (j / 5) * L * g, w = (1 - j / 5) * 34 + (j < 5 ? 0 : 0), z = (j % 2 ? 1 : -1) * 36 * (j ? 1 : 0), cs = Math.cos(a), sn = Math.sin(a); pt.push([1180 + cs * d - sn * (z + w), 600 + sn * d + cs * (z + w)]); qt.push([1180 + cs * d - sn * (z - w), 600 + sn * d + cs * (z - w)]); } const poly = [...pt, ...qt.reverse()]; c.globalAlpha = o; pl(c, poly.map(([x, y]) => [x + 10, y + 10]), K); pl(c, poly, b % 2 ? '#ffffff' : '#26b8ff', K, 9); c.globalAlpha = 1; }
  star(c, 1180, 610, 410 + 60 * k, 280 + 30 * k, 15, 0.1, K); star(c, 1172, 600, 402 + 60 * k, 272 + 30 * k, 15, 0.1, '#ff3b3b', K, 8); star(c, 1172, 600, 330 + 40 * k, 236 + 22 * k, 15, 0.3, '#ffffff');
  at(c, 1180 + 5 * k * Math.sin(u * 40), 560 + 12 * wave(t, 4), 0.56 + 0.05 * wave(t, 4) + 0.03 * k, 1.05, () => {
    c.save(); c.translate(16, 16); P(c, BD, K, K, 12); rr(c, -34, -560, 68, 640, 6, K); c.restore(); P(c, 'M-30 -552L-62 -600C-80 -660 -40 -720 10 -716L54 -700L34 -660L44 -600L30 -552Z', '#1f6bff', K, 9); rr(c, -32, -560, 64, 650, 6, '#f2a65a', K, 8); for (let i = 0; i < 15; i++) { const y = -546 + 580 * (1 - Math.pow(0.9, i)) * 1.18; if (y < 60) ln(c, -30, y, 30, y, K, 4); if (i % 2 && i < 12) el(c, 0, y + 24, 8, 8, '#fff'); } for (let i = 0; i < 6; i++) { const y = -590 - i * 20, x = -66 + Math.abs(i - 3) * 3; el(c, x - 14, y, 14, 9, '#fff', K, 5); }
    P(c, BD, '#1f6bff', K, 12); c.save(); c.clip(new Path2D(BD)); for (let y = 0; y < 26; y++) for (let x = 0; x < 32; x++) { const X = -250 + x * 17 + (y % 2) * 8, Y = 20 + y * 16, r = 7 * cl((X + Y - 120) / 400); if (r > 0.7) el(c, X, Y, r, r, '#0b2fa0'); } P(c, 'M-216 110C-206 84 -190 76 -170 84', null, '#ffffff', 16); P(c, 'M-214 300C-206 350 -150 370 -100 376', null, '#8fc4ff', 12); c.restore();
    P(c, 'M-90 130C-20 100 60 110 130 120C170 190 150 300 110 350C40 340 -30 300 -80 250Z', '#ffffff', K, 7); rr(c, -62, 90, 124, 36, 10, K); rr(c, -62, 190, 124, 36, 10, K); for (let i = 0; i < 6; i++) { el(c, -45 + i * 18, 108, 5, 5, '#fff'); el(c, -45 + i * 18, 208, 5, 5, '#fff'); } rr(c, -66, 296, 132, 34, 8, '#d9dde6', K, 6); [[130, 260], [150, 310], [120, 346]].forEach(([x, y]) => { el(c, x, y, 17, 17, '#ffd21f', K, 6); ln(c, x, y, x + 8, y - 9, K, 4); });
    for (let i = 0; i < 6; i++) { const x = -25 + i * 10, p: number[][] = []; for (let j = 0; j <= 16; j++) { const v = j / 16; p.push([x * (0.9 + 0.25 * v) + Math.sin(PI * v) * 9 * k * Math.sin(u * 60 + i * 2), -552 + v * 852]); } cv(c, p, K, 3.4); cv(c, p, '#ffffff', 1.4); }
    const sy = 160 + 0, sx = lp(-60, 70, ss(0, 0.25, u)) - 130 * ss(0.5, 1, u); at(c, sx, sy, 0.4, 1, () => P(c, 'M-26 -24Q0 -36 26 -24Q22 14 0 34Q-22 14 -26 -24Z', '#ff3b3b', K, 6));
  });
};
export const C0628GuitarBolts: React.FC = stage(bg, draw);
