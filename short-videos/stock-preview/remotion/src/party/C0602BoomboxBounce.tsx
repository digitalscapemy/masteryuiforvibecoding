import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Boombox retro melantun ikut rentak di kaki lima pastel. */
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

const bg = (c: C) => {
  c.fillStyle = '#ffd9b8'; c.fillRect(0, 0, W, H); el(c, 1480, 420, 300, 300, '#ffc48f'); el(c, 1480, 420, 210, 210, '#ffb37e');
  for (let i = 0; i < 7; i++) { const h = 230 + ((i * 97) % 190); rr(c, -40 + i * 300, 820 - h, 250, h, [14, 14, 0, 0], i % 2 ? '#f7b5a3' : '#f9c3a6'); for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) if (80 + b * 78 < h) rr(c, -10 + i * 300 + a * 52, 850 - h + b * 78, 32, 44, 4, (a * 3 + b * 5 + i) % 4 ? '#fbd2b4' : '#fff0c9'); }
  P(c, 'M0 820H1920V1080H0Z', '#3aa6a0'); P(c, 'M0 820H1920V844H0Z', '#7fd0c4'); for (let i = -2; i < 12; i++) ln(c, 960 + (i - 5) * 190, 844, 960 + (i - 5) * 420, 1080, '#2c8b88', 6); ln(c, 0, 935, W, 935, '#2c8b88', 6);
};
const hop = (t: number, n: number) => Math.abs(Math.sin(PI * n * t));
const draw = (c: C, t: number) => {
  const h = hop(t, 20), sq = 1 - 0.07 * Math.pow(1 - h, 4), y = 850 - h * 46, tilt = 0.035 * wave(t, 5);
  for (let i = 0; i < 3; i++) { const u = fr(t * 10 + i / 3); [-1, 1].forEach((s) => { c.globalAlpha = (1 - u) * 0.55; c.beginPath(); c.arc(690 + s * 430, 600, 60 + u * 170, s > 0 ? -0.8 : PI - 0.8, s > 0 ? 0.8 : PI + 0.8); c.strokeStyle = '#ff6f61'; c.lineWidth = 16 * (1 - u) + 3; c.stroke(); }); } c.globalAlpha = 1;
  el(c, 690, 872, 440 - h * 60, 26 - h * 6, '#1f6f70');
  at(c, 690, y, tilt, [2 - sq, sq], () => {
    const an = 0.5 + 0.1 * wave(t, 10); at(c, 300, -470, an, 1, () => { ln(c, 0, 0, 0, -170, '#5b6b7b', 9); ln(c, 0, -170, 0, -270, '#8ea0ae', 6); el(c, 0, -276, 11, 11, '#ff6f61'); });
    P(c, 'M-300 -470V-560Q-300 -600 -260 -600H260Q300 -600 300 -560V-470H250V-550H-250V-470Z', '#22566e');
    rr(c, -450, -480, 900, 470, 44, '#1d4f66'); rr(c, -450, -496, 900, 470, 44, '#ff7f6b'); rr(c, -450, -496, 900, 130, [44, 44, 0, 0], '#ffe08a'); rr(c, -430, -350, 860, 306, 30, '#f2604f');
    rr(c, -230, -460, 460, 64, 12, '#22566e'); const nx = 200 * wave(t, 1); for (let i = 0; i < 23; i++) ln(c, -209 + i * 19, -446, -209 + i * 19, i % 4 ? -430 : -418, '#8fe0d2', 3); ln(c, nx, -452, nx, -404, '#ff6f61', 6);
    [-400, -330, 290, 360].forEach((x, i) => at(c, x + 20, -430, wave(t, 2, i * 0.25) * 1.6, 1, () => { el(c, 0, 0, 28, 28, '#22566e'); ln(c, 0, -6, 0, -22, '#fff3d6', 6); }));
    [-270, 270].forEach((x) => { const p = 1 + 0.07 * Math.pow(1 - h, 2), r = 140; el(c, x, -198, r, r, '#1d4f66'); el(c, x, -198, r - 14, r - 14, '#ffe08a'); el(c, x, -198, (r - 30) * p, (r - 30) * p, '#22566e'); el(c, x, -198, (r - 62) * p, (r - 62) * p, '#2f7391'); el(c, x, -198, 40 * p, 40 * p, '#ffe08a'); el(c, x - 10, -208, 14, 14, '#fff6d8'); for (let i = 0; i < 8; i++) el(c, x + Math.cos(i * PI / 4) * 133, -198 + Math.sin(i * PI / 4) * 133, 5, 5, '#22566e'); });
    rr(c, -108, -330, 216, 138, 14, '#22566e'); rr(c, -92, -316, 184, 110, 8, '#fff3d6'); rr(c, -76, -300, 152, 42, 6, '#3aa6a0'); rr(c, -58, -250, 116, 36, 18, '#22566e'); [-36, 36].forEach((x) => at(c, x, -232, -TAU * 6 * t, 1, () => { el(c, 0, 0, 14, 14, '#fff3d6'); for (let i = 0; i < 3; i++) at(c, 0, 0, i * TAU / 3, 1, () => ln(c, 0, 0, 0, -13, '#22566e', 4)); }));
    for (let i = 0; i < 6; i++) { const d = pulse(t, (i * 7 % 6) / 6 + 0.05, 0.025) * 8; rr(c, -108 + i * 37, -172 + d, 30, 40 - d, 6, i === 1 ? '#ffe08a' : '#fff3d6'); } for (let i = 0; i < 10; i++) { const v = 0.3 + 0.7 * Math.abs(wave(t, 5 + (i % 4), i * 0.17)); rr(c, -106 + i * 22, -66 - 50 * v, 15, 50 * v, 4, i > 6 ? '#ffe08a' : '#8fe0d2'); }
    rr(c, -380, -28, 120, 20, 8, '#1d4f66'); rr(c, 260, -28, 120, 20, 8, '#1d4f66');
  });
  for (let i = 0; i < 9; i++) { const u = fr(t * 2 + i / 9), a = i * 2.4, k = Math.sin(PI * u); at(c, 690 + Math.cos(a) * (480 + u * 60), 480 + Math.sin(a) * 250 - u * 120, a + u * 3, k, () => (i % 3 ? i % 3 === 1 ? pl(c, [[-16, 14], [16, 14], [0, -16]], '#3aa6a0') : rr(c, -20, -6, 40, 12, 6, '#ff6f61') : el(c, 0, 0, 14, 14, null, '#22566e', 7))); }
};
export const C0602BoomboxBounce: React.FC = stage(bg, draw);
