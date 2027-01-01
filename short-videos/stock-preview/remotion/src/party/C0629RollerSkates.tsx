import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kasut roda 70-an meluncur dengan jejak jalur pelangi. */
type C = CanvasRenderingContext2D;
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

const ST = ['#7a2e1d', '#c8442a', '#ee7a2c', '#f6b23e', '#2f8f86'], BR = '#4a1f17';
const bg = (c: C) => { c.fillStyle = '#f7e7c6'; c.fillRect(0, 0, W, H); P(c, 'M0 900H1920V1080H0Z', '#e7c48c'); nz(c, 0.1, 3, 3); };
const sk = (c: C, t: number, p: number) => {
  P(c, 'M-150 -420C-100 -440 20 -440 60 -424C70 -360 60 -290 84 -230C120 -190 220 -180 270 -130C296 -100 290 -70 280 -56H-170C-184 -110 -150 -200 -146 -280C-144 -330 -156 -380 -150 -420Z', '#fff6e0', BR, 11); P(c, 'M-150 -420C-100 -440 20 -440 60 -424C64 -396 62 -366 62 -350C0 -336 -90 -336 -148 -350C-150 -376 -154 -400 -150 -420Z', '#c8442a', BR, 9); ['#f6b23e', '#ee7a2c', '#c8442a'].forEach((q, i) => P(c, `M${-150 + i * 0} ${-210 + i * 34}C-60 ${-240 + i * 34} 20 ${-190 + i * 34} 110 ${-150 + i * 30}`, null, q, 24)); P(c, 'M170 -184C230 -170 290 -130 284 -56H190C196 -100 190 -150 170 -184Z', '#c8442a', BR, 8);
  for (let i = 0; i < 6; i++) { const y = -330 + i * 30, x = 52 + i * 7 + (i > 3 ? (i - 3) * 20 : 0); ln(c, x - 46, y + 6, x + 10, y - 8, '#ee7a2c', 11); el(c, x - 46, y + 6, 6, 6, BR); } const s = 10 * wave(t, 4, p); P(c, `M56 -346C100 ${-400 + s} 150 ${-380 + s} 120 -340C96 -320 70 -336 56 -346C30 ${-420 + s} -20 ${-420 - s} -6 -370C6 -344 40 -340 56 -346`, null, '#ee7a2c', 10); P(c, `M56 -346Q${110 + s} -300 ${96 + s * 1.5} -262M56 -346Q${40 + s} -300 ${30 + s} -270`, null, '#ee7a2c', 10);
  rr(c, -186, -60, 480, 30, 12, BR); P(c, 'M-150 -30H-40L-62 24H-128ZM150 -30H260L238 24H172Z', '#8d949c', BR, 7); P(c, 'M270 -30L330 -6L322 26L270 6Z', '#ee7a2c', BR, 7); [-96, 206].forEach((x) => { [[34, '#a8331f'], [0, '#c8442a']].forEach(([d, q]) => el(c, x + (d as number) * 0.6, 46 - (d as number) * 0.12, 62, 62, q as string, BR, 9)); at(c, x, 46, TAU * 12 * t, 1, () => { el(c, 0, 0, 38, 38, '#f6b23e', BR, 6); for (let i = 0; i < 5; i++) at(c, 0, 0, i * TAU / 5, 1, () => ln(c, 0, -14, 0, -32, BR, 7)); el(c, 0, 0, 12, 12, '#fff6e0', BR, 5); }); });
};
const draw = (c: C, t: number) => {
  const X1 = 1130 + 40 * wave(t, 2), Y1 = 820 + 10 * wave(t, 4), X2 = 560 + 40 * wave(t, 2, 0.5), Y2 = 860 + 10 * wave(t, 4, 0.5);
  const band = (x: number, y: number, o: number) => { ST.forEach((q, i) => { const p: number[][] = []; for (let j = 0; j <= 50; j++) { const u = j / 50, X = lp(-80, x, u); p.push([X, y - 44 * i + Math.sin((1 - u) * 9 + TAU * 3 * t + o) * 46 * (1 - u) * 1.6 - (1 - u) * 90]); } cv(c, p, q, 46); }); };
  el(c, 1500, 420, 250, 250, '#f6b23e'); el(c, 1500, 420, 190, 190, '#ee7a2c'); el(c, 1500, 420, 128, 128, '#c8442a'); for (let i = 0; i < 24; i++) { const a = i * TAU / 24 + TAU / 24 * t * 2; pl(c, [[1500 + Math.cos(a) * 275, 420 + Math.sin(a) * 275], [1500 + Math.cos(a + 0.09) * 330, 420 + Math.sin(a + 0.09) * 330], [1500 + Math.cos(a + 0.18) * 275, 420 + Math.sin(a + 0.18) * 275]], i % 2 ? '#ee7a2c' : '#7a2e1d'); }
  for (let i = 0; i < 14; i++) { const x = ((i * 160 - t * 160 * 6) % 2240 + 2240) % 2240 - 160; rr(c, x, 1010, 90, 16, 8, '#c99a5a'); }
  band(X1 - 90, Y1 - 20, 0); el(c, X1 + 60, Y1 + 112, 330, 20, '#a8743a66'); at(c, X1, Y1, 0.05 * wave(t, 2, 0.1), 1, () => sk(c, t, 0)); band(X2 - 130, Y2 + 30, 2); el(c, X2 + 60, Y2 + 112, 330, 20, '#a8743a88'); at(c, X2, Y2, -0.05 + 0.05 * wave(t, 2, 0.6), 1, () => sk(c, t, 0.4));
  [[240, 200, 40], [700, 150, 30], [960, 260, 22], [1780, 720, 34]].forEach(([x, y, r], i) => { const a = TAU / 6 * 2 * t + i; for (let k = 0; k < 6; k++) el(c, x + Math.cos(a + k * TAU / 6) * r, y + Math.sin(a + k * TAU / 6) * r, r * 0.62, r * 0.62, i % 2 ? '#ee7a2c' : '#2f8f86'); el(c, x, y, r * 0.6, r * 0.6, '#f6b23e'); });
};
export const C0629RollerSkates: React.FC = stage(bg, draw);
