import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Payung jerami, kelapa dan ombak di pantai. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 560, '#5fc8e8', '#b8ecf0', '#fff4d0'); c.fillRect(0, 0, W, 600); el(c, 380, 190, 84, 84, '#fff3b0'); el(c, 380, 190, 130, 130, '#fff3b044'); [[820, 170, 1], [1500, 120, 0.8]].forEach(([x, y, s]) => at(c, x, y, 0, s, () => { rr(c, -130, 0, 260, 44, 22, '#ffffffcc'); el(c, -40, 0, 54, 46, '#ffffffcc'); el(c, 36, 6, 44, 36, '#ffffffcc'); })); P(c, 'M0 520Q120 440 260 470T480 530V560H0Z', '#4aa88a'); P(c, 'M0 540Q100 500 220 510T400 548V570H0Z', '#3a8f78'); };
const draw = (c: C, t: number) => {
  c.fillStyle = lg(c, 0, 540, 0, 800, '#1fa8c0', '#4fd0d0', '#9aeadc'); c.fillRect(0, 540, W, 300); for (let i = 0; i < 22; i++) { const y = 560 + i * 9, x = fr(i * 0.618 + t * (i % 2 ? 1 : -1)) * 2200 - 140; rr(c, x, y, 70 + (i % 4) * 40, 4, 2, '#ffffff66'); } const wv = (o: number, y: number, a: number, q: string) => { let d = `M-20 ${y}`; for (let x = 0; x <= 2000; x += 100) d += `Q${x - 50} ${y + a * Math.sin(x * 0.006 + o) - 16} ${x} ${y + a * Math.sin(x * 0.006 + o + 0.3)}`; P(c, d + 'V1090H-20Z', q); }; const s = 22 * wave(t, 2); wv(0.5, 770 + s, 22, '#ffffffcc'); wv(0.5, 790 + s, 22, '#eecf94'); wv(0.5, 806 + Math.max(s, 6), 22, '#ffe2a8'); wv(2, 900, 16, '#f8d592');
  [[200, 980, 0], [420, 940, 1], [760, 1010, 2]].forEach(([x, y, k]) => { if (k === 1) at(c, x, y, 0.3, 1, () => { star(c, 4, 7, 46, 20, 5, 0, '#c89a5055'); star(c, 0, 0, 46, 20, 5, 0, '#ff8a5a', '#e8683a', 5); for (let i = 0; i < 5; i++) el(c, Math.cos(i * TAU / 5 - PI / 2) * 20, Math.sin(i * TAU / 5 - PI / 2) * 20, 3, 3, '#ffd0b0'); }); else at(c, x, y, k ? 0.4 : -0.3, 1, () => { P(c, 'M-36 20Q-40 -20 0 -30Q40 -20 36 20Q0 34 -36 20Z', '#ffc0b0', '#e89a8a', 4); for (let i = -2; i < 3; i++) ln(c, i * 5, 22, i * 15, -20, '#e89a8a', 4); }); });
  const X = 1330, G = 930, lean = 0.02 * wave(t, 1); el(c, X + 60, G + 24, 430, 46, '#c8964a66'); at(c, X, G, 0.05 + lean, 1, () => { rr(c, -13, -700, 26, 720, 8, lg(c, -13, 0, 13, 0, '#a8703a', '#e0a860', '#8a5628')); for (let i = 0; i < 12; i++) rr(c, -14, -640 + i * 52, 28, 7, 3, '#8a5628'); const fr2 = (y: number, w: number, h: number, q: string, l: string, o: number) => { const n = Math.floor(w / 11); for (let i = 0; i <= n; i++) { const k = (i / n) * 2 - 1, x = k * w, sw = 9 * wave(t, 2, k * 0.3 + o) + 4 * wave(t, 5, k * 0.9 + o); P(c, `M${x * 0.3} ${y - h}Q${x * 0.8} ${y - h * 0.66} ${x + sw} ${y + 34 + (i % 3) * 9}`, null, i % 2 ? q : l, 13); } }; fr2(-440, 400, 190, '#c8923f', '#e0b25a', 0); fr2(-530, 300, 150, '#d09c48', '#f0c872', 0.2); fr2(-620, 180, 100, '#d8a850', '#ffdc90', 0.4); P(c, 'M-34 -700L0 -770L34 -700Z', '#c8923f'); rr(c, -36, -706, 72, 14, 7, '#8a5628'); });
  rr(c, X - 190, G - 190, 380, 26, 13, '#b87a42'); rr(c, X - 180, G - 190, 360, 9, 4, '#e0a868'); [-130, 130].forEach((d) => ln(c, X + d, G - 170, X + d * 1.16, G + 14, '#8a5628', 14)); ln(c, X - 140, G - 80, X + 140, G - 80, '#8a5628', 9); [[-90, 1, '#ff6f8a'], [76, 0.9, '#ffb02e']].forEach(([d, s2, q], i) => at(c, X + (d as number), G - 190, 0, s2 as number, () => { P(c, 'M-58 -70C-64 -20 -40 0 0 0S64 -20 58 -70Z', '#6a4226'); for (let j = 0; j < 9; j++) ln(c, -46 + j * 11, -50, -40 + j * 10, -12, '#8a5e38', 3); el(c, 0, -70, 58, 17, '#fff8ea', '#6a4226', 7); el(c, 0, -68, 44, 10, '#e8f4f0'); ln(c, 14, -70, 46, -150, q as string, 9); ln(c, 46, -150, 74, -158, q as string, 9); ln(c, -20, -74, -38, -138, '#8a5628', 4); P(c, 'M-88 -128Q-40 -186 14 -140Q-38 -152 -88 -128Z', i ? '#3fb8c8' : '#ffd23f'); at(c, 34, -82, 0.1 * wave(t, 2, i * 0.3), 1, () => { for (let k = 0; k < 5; k++) el(c, Math.cos(k * TAU / 5) * 15, Math.sin(k * TAU / 5) * 15, 13, 13, i ? '#ff7ab0' : '#ffffff'); el(c, 0, 0, 7, 7, '#ffd23f'); }); }));
  [1, -1].forEach((k) => { for (let i = 0; i < 6; i++) at(c, 1930, -30, PI - 0.3 - i * 0.24 + 0.05 * wave(t, 2, i * 0.1), 1.25, () => { if (k > 0) P(c, 'M0 0C100 -50 270 -40 400 40C270 20 100 20 0 0Z', i % 2 ? '#2f8a5a' : '#3fa86a'); else ln(c, 20, 0, 370, 26, '#7ad090', 4); }); });
};
export const C0703TikiUmbrella: React.FC = stage(bg, draw);
