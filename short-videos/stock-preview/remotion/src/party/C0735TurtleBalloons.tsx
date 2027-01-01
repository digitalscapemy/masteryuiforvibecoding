import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Penyu berbelon berjalan berbaris di pantai subuh. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 620, '#ffc8a8', '#ffdcb8', '#fff0d0'); c.fillRect(0, 0, W, H); el(c, 1430, 520, 150, 150, '#fff8e0'); el(c, 1430, 520, 220, 220, '#fff8e055'); [[340, 230], [900, 160], [1660, 260]].forEach(([x, y]) => { rr(c, x - 150, y, 300, 26, 13, '#ffffff88'); rr(c, x - 90, y - 24, 190, 26, 13, '#ffffff88'); }); };
const draw = (c: C, t: number) => {
  c.fillStyle = lg(c, 0, 560, 0, 800, '#7ac8c0', '#4fb0b0'); c.fillRect(0, 560, W, 260); for (let i = 0; i < 18; i++) { const y = 574 + i * 9; rr(c, 1430 - 90 + 30 * wave(t, 2, i * 0.2) + (i % 3) * 14, y, 180 - i * 5, 5, 3, '#fff8e099'); rr(c, fr(i * 0.618 + t * (i % 2 ? 1 : -1)) * 2200 - 140, y + 4, 90, 4, 2, '#ffffff55'); } const s = 12 * wave(t, 2); P(c, `M-20 ${760 + s}Q480 ${724 + s} 960 ${756 + s}T1940 ${748 + s}V1100H-20Z`, '#ffffff'); P(c, `M-20 ${780 + s}Q480 ${744 + s} 960 ${776 + s}T1940 ${768 + s}V1100H-20Z`, '#e8c08a'); P(c, 'M-20 806Q480 766 960 800T1940 792V1100H-20Z', '#f8d8a4');
  const P0 = 470, n = 5, q = ['#ff7a8a', '#ffc24a', '#7ac8f0', '#b08ae8', '#8ad08a'], pr = t * n; for (let k = -1; k < 5; k++) { const id = (((k - Math.floor(pr)) % n) + n) % n, x = k * P0 + fr(pr) * P0 - 60, ph = t * 20 + id * 0.4, st = Math.sin(TAU * ph), y = 930 + 3 * Math.abs(st); const big = [1, 0.8, 1.1, 0.74, 0.92][id]; for (let i = 0; i < 6; i++) { el(c, x - 150 * big - i * 46, 952 + (i % 2) * 20, 13, 7, '#d8ac7055'); } el(c, x, 962, 190 * big, 18, '#c8965a55'); at(c, x, y, 0.02 * st, big, () => {
    const f = (X: number, p: number, d: number) => at(c, X, -14, 0.5 * Math.sin(TAU * ph + p) * d, 1, () => P(c, 'M-24 -12C-30 20 -52 46 -30 52C0 54 22 30 24 -8Z', p > 2 ? '#5a9a78' : '#6fb48c')); f(80, 3.1, 1); f(-80, 3.1 + 1.5, 1); P(c, 'M-150 -30L-196 -8L-146 -6Z', '#6fb48c'); const ny = 5 * Math.sin(TAU * ph * 0.5 * 2); P(c, `M110 -50C160 ${-50 + ny} 170 ${-110 + ny} 214 ${-112 + ny}C256 ${-110 + ny} 262 ${-58 + ny} 226 ${-46 + ny}C190 ${-36 + ny} 170 -14 110 -12Z`, '#8acaa0'); el(c, 222, -86 + ny, 8, 9, '#2a3a3a'); el(c, 225, -89 + ny, 3, 3, '#fff'); el(c, 204, -66 + ny, 12, 7, '#ffa8a088'); P(c, `M232 ${-62 + ny}q10 -2 16 -10`, null, '#2a3a3a', 4); P(c, 'M-158 -20C-160 -120 -80 -170 0 -170S160 -120 158 -20Q0 12 -158 -20Z', '#5a8a5a'); P(c, 'M-158 -20C-160 -120 -80 -170 0 -170S160 -120 158 -20Q0 -2 -158 -20Z', '#78aa68'); [[0, -106, 46], [-88, -78, 34], [88, -78, 34], [-44, -52, 26], [44, -52, 26]].forEach(([a, b, R]) => pl(c, Array.from({length: 6}, (_, i) => [a + Math.cos(i * TAU / 6) * R, b + Math.sin(i * TAU / 6) * R * 0.72]), '#94c47c', '#5a8a5a', 5)); P(c, 'M-160 -24Q0 14 160 -24L156 -4Q0 32 -156 -4Z', '#c8d8a0'); f(104, 0, 1); f(-104, 1.5, 1); const sw = 18 * wave(t, 2, id * 0.2); [[-34, -330, 0], [30, -370, 1], [88, -316, 2]].forEach(([bx, by, i]) => { const X = bx + sw - 16, Yb = by + 6 * wave(t, 3, i * 0.3), col = q[(id + i) % 5]; P(c, `M0 -166Q${X * 0.3} ${(by - 166) / 2} ${X} ${Yb + 58}`, null, '#8a7a6a', 3); P(c, `M${X} ${Yb - 60}C${X + 50} ${Yb - 60} ${X + 54} ${Yb - 4} ${X} ${Yb + 54}C${X - 54} ${Yb - 4} ${X - 50} ${Yb - 60} ${X} ${Yb - 60}Z`, col); el(c, X - 18, Yb - 30, 8, 14, '#ffffff88', null, 0, 0.4); pl(c, [[X - 8, Yb + 62], [X + 8, Yb + 62], [X, Yb + 50]], col); }); el(c, 0, -168, 11, 8, '#ffffff'); }); }
};
export const C0735TurtleBalloons: React.FC = stage(bg, draw);
