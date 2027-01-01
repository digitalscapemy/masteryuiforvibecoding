import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sepasang maracas bergoncang dengan hiasan seni rakyat. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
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

const T = '#18a79a', Y = '#ffc233', R = '#e8413c', K = '#3a1420', PK = '#f2679a';
const fl = (c: C, x: number, y: number, s: number, a: number, A: string, B: string) => at(c, x, y, a, s, () => { for (let i = 0; i < 8; i++) at(c, 0, 0, i * PI / 4, 1, () => { P(c, 'M0 -10C-22 -30 -18 -58 0 -66C18 -58 22 -30 0 -10Z', A); ln(c, 0, -22, 0, -46, B, 4); }); el(c, 0, 0, 17, 17, B); el(c, 0, 0, 7, 7, K); });
const bg = (c: C) => { c.fillStyle = '#d9633c'; c.fillRect(0, 0, W, H); nz(c, 0.08); for (let i = 0; i < 24; i++) { const x = i * 80 + 40; pl(c, [[x - 40, 0], [x + 40, 0], [x, 56]], i % 2 ? T : Y); el(c, x, 20, 8, 8, K); pl(c, [[x - 40, H], [x + 40, H], [x, H - 56]], i % 2 ? PK : Y); el(c, x, H - 20, 8, 8, K); } [[200, 300, 1.9, R], [1720, 300, 1.9, PK], [150, 760, 1.5, Y], [1770, 760, 1.5, T]].forEach(([x, y, s, k]) => { const X = x as number, d = X < 960 ? 1 : -1; c.save(); P(c, `M${X} ${y}C${X + d * 130} ${(y as number) + 40} ${X + d * 200} ${(y as number) + 160} ${X + d * 130} ${(y as number) + 250}`, null, K, 9); for (let j = 0; j < 4; j++) at(c, X + d * (70 + j * 32), (y as number) + 28 + j * 54, d * (0.6 + j * 0.35), 1, () => P(c, 'M0 0C12 -34 52 -38 72 -20C56 8 24 14 0 0Z', j % 2 ? T : '#f6e7c8')); c.restore(); fl(c, X, y as number, s as number, 0.2, k as string, '#f6e7c8'); }); };
const mar = (c: C, A: string, B: string, t: number, p: number) => { P(c, 'M-15 150L-20 470Q0 492 20 470L15 150Z', '#8a3a1c'); for (let i = 0; i < 6; i++) rr(c, -19, 190 + i * 46, 38, 15, 6, i % 2 ? Y : B); el(c, 0, 478, 30, 20, B); P(c, 'M0 -200C120 -200 158 -90 150 10C142 100 70 170 0 170S-142 100 -150 10C-158 -90 -120 -200 0 -200Z', A, K, 7); c.save(); c.clip(new Path2D('M0 -200C120 -200 158 -90 150 10C142 100 70 170 0 170S-142 100 -150 10C-158 -90 -120 -200 0 -200Z')); rr(c, -170, -130, 340, 26, 0, '#f6e7c8'); for (let i = -6; i < 7; i++) el(c, i * 26, -117, 8, 8, B); rr(c, -170, 70, 340, 50, 0, K); for (let i = -5; i < 6; i++) pl(c, [[i * 34 - 17, 116], [i * 34 + 17, 116], [i * 34, 76]], i % 2 ? Y : '#f6e7c8'); fl(c, 0, -18, 1.05, TAU / 8 * 2 * t + p, '#f6e7c8', B); [-110, 110].forEach((x) => fl(c, x, -20, 0.5, 0, Y, K)); P(c, 'M-118 -100C-90 -170 -50 -186 -20 -188', null, '#ffffff66', 14); c.restore(); };
const draw = (c: C, t: number) => {
  const a = (o: number) => wave(t, 10, o) * (0.62 + 0.38 * wave(t, 2, o)), L = a(0), Q = a(0.25);
  [[650, L, 0], [1270, Q, 0.5]].forEach(([x, k, p]) => { for (let i = 0; i < 3; i++) { const u = fr(t * 10 + i / 3 + p * 0.5); [-1, 1].forEach((s) => { c.globalAlpha = (1 - u) * 0.8; c.beginPath(); c.arc(x, 400, 215 + u * 90, s > 0 ? -0.5 : PI - 0.5, s > 0 ? 0.5 : PI + 0.5); c.strokeStyle = '#ffe3a8'; c.lineWidth = 9; c.stroke(); }); } c.globalAlpha = 1; });
  at(c, 650 + 26 * L, 470 - 20 * Math.abs(L), -0.42 + 0.15 * L, 1.02, () => mar(c, R, T, t, 0)); at(c, 1270 + 26 * Q, 470 - 20 * Math.abs(Q), 0.42 + 0.15 * Q, 1.02, () => mar(c, T, PK, t, 0.3));
  for (let i = 0; i < 36; i++) { const u = fr(t * 5 + i * 0.618), s = i % 2 ? 1 : -1, x = 960 + s * 310 + Math.sin(i * 2.4) * (110 + u * 200), y = 260 - 190 * (1 - (2 * u - 0.9) ** 2) + u * 120 + Math.cos(i * 1.7) * 40; c.globalAlpha = Math.sin(PI * u); at(c, x, y, i + u * 6, 1, () => P(c, 'M0 -13C10 -4 8 11 0 13C-8 11 -10 -4 0 -13Z', i % 3 ? '#f6e7c8' : Y)); } c.globalAlpha = 1;
  fl(c, 960, 400 + 14 * wave(t, 5), 1.5 + 0.08 * wave(t, 10), -TAU / 8 * t, PK, Y);
};
export const C0613MaracasFolk: React.FC = stage(bg, draw);
